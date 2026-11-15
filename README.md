# Embossed Text Animation Gallery

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/embossed-text-animation-gallery/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the uploaded screen recording using HTML, CSS and vanilla JavaScript.

## Five effects
1. **EMBOSS** — deep embossed text with a soft scale pulse.
2. **SHINE** — cyan/white highlight sweeps across clipped gradient text.
3. **RISE** — embossed text rises and tilts in 3D.
4. **CLICK** — neumorphic button with raised and pressed shadow states.
5. **WAVE!** — individual characters bounce vertically with staggered delays.

## Features
- Dark navy interface with orange outline, matching the screen recording
- Live preview for the selected effect
- Five numbered selectors and previous/next navigation
- CSS source panel updates for each animation
- Copy CSS button copies the currently selected effect
- Responsive mobile and desktop layout
- Reduced-motion preference support
- No external libraries or build step

## Run locally
```bash
python -m http.server 8000
```
Open http://localhost:8000

## Files
- `index.html` — gallery layout, preview, code panel and navigation
- `style.css` — full UI and five animation effects
- `script.js` — effect switching, code display and copy interaction

## Extraction note
The video shows portions of the original CSS and the rendered effects. This project reconstructs the visible UI and animations as a complete runnable implementation; it is not a verbatim copy of source code that was not visible in the recording.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
