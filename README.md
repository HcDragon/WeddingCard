# दीक्षा संग वैभव: wedding invitation

React + GSAP website, with a small Node/Express server to host it anywhere. Needs Node 22.13 or newer.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. To see it on your phone, join the same Wi-Fi and open the "Network" address it prints.

## Put it online

**Vercel:** choose **Add New > Project**, import this GitHub repo and deploy. Keep the root directory as the repo root; `vercel.json` has the settings. Every push to `main` then updates the site by itself.

**Any other Node host:** `npm install && npm run build`, then `npm start`.

## Change things

| What | Where |
|---|---|
| Names, dates, venues, phone numbers, WhatsApp message | `client/src/content.js` |
| Animations | `client/src/animations.js` |
| Colours and layout | `client/src/styles.css` |
| Ceremony cards and their icons | `client/src/components/Events.jsx` |
| Paintings | `client/public/assets/` |
| Music | add `client/public/assets/music.mp3`; a music button then appears |

`npm test` checks the server.
