# crt-page

A CRT / phosphor-styled Chrome new-tab replacement extension.

Built with React + Vite (Manifest V3). Organize your daily sites into
draggable folders, each with its own accent color and icon. Includes a
rotating ASCII banner, an animated phosphor background, and an "Everyday
Things" to-do widget.

## Features
- Drag/resize folder grid, persisted to `localStorage`
- Per-folder accent color (preset palette) + icon (auto-favicon / emoji / custom upload)
- Live clock, Google search bar, rotating ASCII art
- CRT styling: scanlines, vignette, glow

## Build
```
npm install
npm run build
```

## Load in Chrome
1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `dist/` folder.
3. Open a new tab.

All data lives in `localStorage` — there is no backend.
