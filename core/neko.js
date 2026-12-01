import { defaultOptions } from "./options.js";
import { clamp, moveToward, randomTarget } from "./movement.js";
import { isIdle } from "../behaviors/idle.js";
import { setAnimation } from "./animation.js";

const SVG = '<svg viewBox="0 0 96 96" role="img" aria-label="Neko cat" xmlns="http://www.w3.org/2000/svg"><g class="body" stroke="#252535" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 37 18 12 39 25 Q48 21 57 25 L78 12 74 39 Q83 49 79 65 Q75 83 49 83 Q22 83 17 65 Q13 48 22 37Z" fill="#f8f7f2"/><path d="M22 36 20 19 35 29Z M74 36 76 19 61 29Z" fill="#e99aa9" stroke="none"/><path d="M27 52 Q32 47 37 52 M59 52 Q64 47 69 52" fill="none"/><path d="M45 59 Q48 63 51 59" fill="#e58b9a"/><path d="M48 62 Q44 69 39 65 M48 62 Q52 69 57 65" fill="none" stroke-width="2"/><path d="M28 60 9 57 M28 66 8 69 M68 60 87 57 M68 66 88 69" fill="none" stroke-width="2"/><path d="M30 77 Q23 88 13 82 M66 77 Q73 88 83 82" fill="none" stroke-width="5"/></g><text class="zzz" x="72" y="19">Z</text></svg>';

export function createNeko(options = {}) {
  const config = { ...defaultOptions, ...options };
  let root, cat, style, frame = 0, lastTime = 0, lastActivity = Date.now();
  let x = 0, y = 0, target = null, pointer = null, dragging = false, mounted = false, resizeObserver;

  function dimensions() { return { width: window.innerWidth, height: window.innerHeight }; }
  function place(nx, ny) {
    const { width, height } = dimensions();
    x = clamp(nx, config.edgePadding, Math.max(config.edgePadding, width - config.size - config.edgePadding));
    y = clamp(ny, config.edgePadding, Math.max(config.edgePadding, height - config.size - config.edgePadding));
    if (root) root.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  }
  function activity() { lastActivity = Date.now(); }
  function onPointerMove(event) {
    pointer = { x: event.clientX, y: event.clientY };
    if (dragging) { place(event.clientX - config.size / 2, event.clientY - config.size / 2); activity(); }
  }
  function onPointerDown(event) {
    if (!config.draggable) return;
    dragging = true; cat.dataset.nekoState = "drag";
    if (cat.setPointerCapture) cat.setPointerCapture(event.pointerId);
    activity();
  }
  function onPointerUp() { if (dragging) { dragging = false; target = null; activity(); } }
  function onClick(event) {
    if (typeof config.onClick === "function") config.onClick(event);
    if (cat.animate) cat.animate([{transform:"scale(1)"},{transform:"scale(1.13) rotate(-7deg)"},{transform:"scale(1)"}],{duration:300});
    activity();
  }
  function tick(time) {
    if (!mounted) return;
    const delta = lastTime ? Math.min((time - lastTime) / 16.67, 2.5) : 1;
    lastTime = time;
    if (!dragging) {
      const center = { x: x + config.size / 2, y: y + config.size / 2 };
      if (config.followCursor && pointer && Math.hypot(pointer.x-center.x,pointer.y-center.y)>config.followDistance) {
        target = { x: pointer.x-config.size/2, y: pointer.y-config.size/2 };
      } else if (config.wander && (!target || Math.hypot(target.x-x,target.y-y)<7) && Math.random()<.012*delta) {
        target = randomTarget(innerWidth, innerHeight, config.edgePadding, config.size);
      }
      if (target) {
        const next = moveToward({x,y},target,config.speed*delta);
        place(next.x,next.y);
        if (!next.moving) target = null;
        setAnimation(cat,"walk");
      } else if (isIdle(Date.now(),lastActivity,config.idleAfter)) setAnimation(cat,"sleep");
      else setAnimation(cat,"idle");
    }
    frame = requestAnimationFrame(tick);
  }

  function mount(parent = document.body) {
    if (mounted) return api;
    if (!parent) throw new Error("Neko needs a DOM parent to mount into.");
    style = document.createElement("style");
    const cssUrl = new URL("../styles/neko.css", import.meta.url);
    fetch(cssUrl).then(response => { if (!response.ok) throw new Error("CSS load failed"); return response.text(); })
      .then(css => { if (mounted && style) style.textContent = css; })
      .catch(() => { if (style) style.textContent = ".neko-web-root{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none}.neko-web-cat{pointer-events:auto;width:100%;height:100%}"; });
    root = document.createElement("div"); root.className = "neko-web-root";
    if (config.className) root.classList.add(...config.className.split(/\\s+/).filter(Boolean));
    root.style.setProperty("--neko-size",config.size+"px"); root.style.setProperty("--neko-z",String(config.zIndex));
    root.style.width = config.size+"px"; root.style.height = config.size+"px";
    cat = document.createElement("div"); cat.className = "neko-web-cat"; cat.innerHTML = SVG;
    cat.setAttribute("aria-label","Neko desktop pet"); cat.setAttribute("role","button"); cat.tabIndex = 0;
    root.append(style,cat); parent.append(root);
    const {width,height}=dimensions();
    if(config.startPosition==="bottom-right") place(width-config.size-18,height-config.size-18);
    else if(config.startPosition==="bottom-left") place(18,height-config.size-18);
    else if(typeof config.startPosition==="object") place(config.startPosition.x,config.startPosition.y);
    else place(width/2,height-config.size-18);
    window.addEventListener("pointermove",onPointerMove,{passive:true});
    cat.addEventListener("pointerdown",onPointerDown); cat.addEventListener("pointerup",onPointerUp);
    cat.addEventListener("pointercancel",onPointerUp); cat.addEventListener("click",onClick);
    cat.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" ")onClick(event);});
    window.addEventListener("blur",onPointerUp);
    resizeObserver = typeof ResizeObserver!=="undefined" ? new ResizeObserver(()=>place(x,y)) : null;
    if(resizeObserver) resizeObserver.observe(document.documentElement);
    mounted=true; frame=requestAnimationFrame(tick); return api;
  }
  function destroy() {
    if(!mounted) return api;
    mounted=false; cancelAnimationFrame(frame);
    window.removeEventListener("pointermove",onPointerMove); window.removeEventListener("blur",onPointerUp);
    if(resizeObserver) resizeObserver.disconnect();
    if(root) root.remove();
    root=cat=style=null; return api;
  }
  function setOptions(next={}) {
    Object.assign(config,next);
    if(root) { root.style.width=config.size+"px"; root.style.height=config.size+"px"; root.style.setProperty("--neko-size",config.size+"px"); root.style.setProperty("--neko-z",String(config.zIndex)); place(x,y); }
    activity(); return api;
  }
  const api={mount,destroy,setOptions,get mounted(){return mounted;},get position(){return{x,y};}};
  return api;
}
