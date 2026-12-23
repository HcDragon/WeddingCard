# दीक्षा संग वैभव: wedding invitation

React + GSAP website with a Node/Express backend that saves RSVPs. Needs Node 22.13 or newer.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. To see it on your phone, join the same Wi-Fi and open the "Network" address it prints.

## Put it online

It needs a host that runs Node (Render, Railway, a VPS). Netlify Drop and GitHub Pages cannot run the backend, so the RSVP form would not work there.

1. Set the values in `.env.example` on the host, or copy the file to `.env`.
2. Run `npm install && npm run build`, then `npm start`.
3. Point `DB_FILE` at a persistent disk. Many hosts wipe normal files at each deploy, and the RSVPs would be lost.

## See who is coming

Set `ADMIN_PASSWORD`, then open `/api/guests.csv` on the site. Type any user name and your password; the list downloads and opens in Excel.

## Change things

| What | Where |
|---|---|
| Names, dates, venues, phone numbers | `client/src/content.js` |
| Animations | `client/src/animations.js` |
| Colours and layout | `client/src/styles.css` |
| Ceremony cards and their icons | `client/src/components/Events.jsx` |
| Paintings | `client/public/assets/` |
| Music | add `client/public/assets/music.mp3`; a music button then appears |
| RSVP rules, guest list | `server/app.js` |

`npm test` checks the backend.
