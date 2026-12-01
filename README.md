# Neko Web

A tiny, dependency-free, browser-native desktop pet. This is a web implementation inspired by classic cursor-following Neko pets, not the original native Go/Ebitengine application.

## Demo

Enable GitHub Pages in Settings → Pages → Deploy from a branch → main → / (root), then visit:
https://xk234.github.io/neko/demo/

## Install on any static website

Add this module script to your HTML:

    <script type="module">
      import { createNeko } from "https://xk234.github.io/neko/index.js";
      const neko = createNeko({ followCursor: true, wander: true, draggable: true });
      neko.mount();
    </script>

For Vite, import createNeko from the same URL in your app entry point. You can also copy/self-host the repository files. CSS is resolved relative to the library module URL, so GitHub Pages project paths and nested pages work.

## Options

- size: 76 — cat size in pixels
- speed: 2.4 — movement speed per frame
- followCursor: true — follow the pointer
- followDistance: 115 — distance before following
- wander: true — random wandering
- draggable: true — allow dragging
- zIndex: 2147483000 — overlay stacking order
- startPosition: "bottom-right", "bottom-left", or {x,y}
- idleAfter: 4500 — milliseconds before sleep animation
- onClick: callback invoked when clicked

## API

- neko.mount(parent?) — mount into document.body by default
- neko.destroy() — stop and remove the pet
- neko.setOptions(options) — update settings
- neko.position — current {x, y}
- neko.mounted — mount status

The overlay does not block page interaction outside the cat. Reduced-motion preferences are respected. No external images or third-party runtime dependencies are used.
