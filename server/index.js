import { fileURLToPath } from 'node:url'
import { createApp } from './app.js'
import { openDb } from './db.js'

const here = path => fileURLToPath(new URL(path, import.meta.url))
const { PORT = 3001, DATABASE_URL, DB_FILE = here('./data/rsvps.db'), ADMIN_PASSWORD, TRUST_PROXY } = process.env

const app = createApp({
  db: await openDb({ url: DATABASE_URL, file: DB_FILE }),
  adminPassword: ADMIN_PASSWORD,
  clientDir: here('../client/dist'),
  trustProxy: Number(TRUST_PROXY) || 0,
})

app.listen(PORT, err => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
