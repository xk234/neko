# Neko — standalone browser library

This repository packages the **actual Neko implementation from the active [xk234/YukiOS](https://github.com/xk234/YukiOS) source**, not a recreation.

The standalone build is a single script: `neko.js`. It embeds the original sprite sheet and sound files, so there are no runtime asset requests, bundler requirements, or dependencies on YukiOS services.

## Use on any static site

Add this before the closing `</body>` tag:

```html
<script src="https://cdn.jsdelivr.net/gh/xk234/neko@main/neko.js"></script>
<script>
  const neko = new Neko();
  neko.start();
</script>
```

Works with ordinary HTML pages and can be loaded from Vite, GitHub Pages, Cloudflare Pages, or other static hosting. For Vite, put `neko.js` in `public/` and use `<script src="/neko.js"></script>` (adjust the base path for project pages).

## API

```js
const neko = new Neko();
neko.start();   // show Neko
neko.stop();    // remove Neko and clean up listeners/animation
neko.destroy(); // alias for stop
```

Click Neko to pause/resume. Right-click for pause/resume, mute, and close controls.

## Provenance

Core animation, movement, state transitions, sprite coordinates, and interaction behavior are derived from:

- [xk234/YukiOS — neko.js](https://github.com/xk234/YukiOS/blob/main/webos-desktop/src/apps/neko.js)
- [YukiOS Neko assets](https://github.com/xk234/YukiOS/tree/main/webos-desktop/src/assets/neko)

The YukiOS app's OS-only integration points (BaseApp, global context-menu service, and audio mixer) are replaced by small standalone browser equivalents. The Neko movement/animation/state-machine implementation is retained. Sprite and audio licensing is included in [THIRD-PARTY-LICENSES.txt](./THIRD-PARTY-LICENSES.txt).
