# दीक्षा संग वैभव: wedding invitation website

A single-page, mobile-first Hindi invitation built with **React + Vite** on Node.js. It has no backend: the build is a static site.

## Requirements

- Node.js 18 or newer

## Commands

```
npm install      # first time only
npm run dev      # local dev server with hot reload, at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the built dist/ locally
```

## Project layout

| Path | What it holds |
|---|---|
| `index.html` | Head: meta tags, Open Graph (WhatsApp preview), fonts |
| `src/content.js` | **All text, dates, links and image paths.** Edit here. |
| `src/App.jsx` | Page assembly, gate sequence, music and petals |
| `src/components/` | One component per section: `Gate`, `Hero`, `Shloka`, `Nimantran`, `Countdown` (+ `ScratchCard`), `Events`, `Venues`, `Family`, `BalManuhar`, `Contact`, `Closing`, plus `Petals`, `MuteButton`, `Names`, and `SvgSprite` (all line art) |
| `src/lib/reveal.jsx` | Scroll reveal (`<Reveal>` component, one shared IntersectionObserver) |
| `src/lib/useMusic.js` | Optional background music; starts only on the gate tap |
| `src/lib/motion.js` | `prefers-reduced-motion` detection |
| `src/styles.css` | All styling and animation |
| `public/assets/img/*.webp` | Optimised images that the page uses |
| `public/assets/og.jpg` | The 1200×630 WhatsApp link preview |
| `assets/*.jpg` | Source photos and card references. The site doesn't use them, and they are not deployed |

## Common edits

- **Text or dates:** edit `src/content.js`.
- **Exact map pins:** replace the two `map:` URLs in `src/content.js` (`venues.items`).
- **Music:** add a soft shehnai track as `public/assets/music.mp3`. It loops at low volume and starts only when the guest taps "निमंत्रण खोलें". Without the file, the mute button stays hidden.
- **Sharper images:** replace the files in `public/assets/img/`.

## Deploy

Before you deploy, edit `index.html` and replace both `SITE_URL` placeholders (`og:image` and `og:url`) with the final address, for example `https://diksha-vaibhav.netlify.app`. WhatsApp needs an absolute image URL to show the preview.

The build uses relative paths (`base: "./"` in `vite.config.js`), so it works at a domain root or in a sub-folder.

### Netlify
- **Drag and drop:** run `npm run build`, go to https://app.netlify.com/drop and drag the `dist/` folder onto the page.
- **From Git:** connect the repository and set the build command to `npm run build` and the publish directory to `dist`.

### Vercel
Import the repository, or run `npx vercel` in this folder. Vercel detects Vite on its own (build command `npm run build`, output folder `dist`).

### GitHub Pages
1. Run `npm run build`.
2. Publish the contents of `dist/` to a `gh-pages` branch, for example with `npx gh-pages -d dist`.
3. Go to **Settings → Pages**, choose the `gh-pages` branch and `/ (root)`.

### After you deploy
- Paste the link into a WhatsApp chat to check the preview. WhatsApp caches previews, so if you change `og.jpg` later, add `?v=2` to the image URL.
- The page has `noindex` set, because it contains family names and phone numbers.
