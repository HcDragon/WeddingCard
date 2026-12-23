# दीक्षा संग वैभव: wedding invitation

React + GSAP website with a Node/Express backend that saves RSVPs. Needs Node 22.13 or newer.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. To see it on your phone, join the same Wi-Fi and open the "Network" address it prints.

## Put it on Vercel

1. On vercel.com choose **Add New > Project** and import this GitHub repo. Keep the root directory as the repo root; `vercel.json` sets up the two services, `client` (the website) and `server` (everything under `/api/`).
2. Under **Environment Variables** add `ADMIN_PASSWORD` (your own long password), then deploy.
3. In the project open **Storage**, create a **Neon** Postgres database in the **Singapore** region and connect it to the project. This adds `DATABASE_URL`.
4. **Deployments > Redeploy**, so the site picks up the database.
5. Open `/api/health` on the site. `{"ok":true}` means RSVPs can be saved. Send a test RSVP too.

Every push to `main` then updates the site by itself.

Any other Node host works as well: `npm install && npm run build`, then `npm start`. Set `DATABASE_URL`, or point `DB_FILE` at a persistent disk.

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
