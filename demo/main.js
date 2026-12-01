import { createNeko } from "../index.js";
const neko=createNeko({followCursor:true,wander:true,draggable:true,size:82});
neko.mount();
let active=true,wandering=true,large=false;
document.querySelector("#toggle").addEventListener("click",event=>{active=!active;if(active)neko.mount();else neko.destroy();event.currentTarget.textContent=active?"Pause Neko":"Resume Neko";});
document.querySelector("#wander").addEventListener("click",()=>{wandering=!wandering;neko.setOptions({wander:wandering});});
document.querySelector("#size").addEventListener("click",()=>{large=!large;neko.setOptions({size:large?112:82});});
