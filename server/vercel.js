// Entry point of the "server" service on Vercel (see vercel.json). On your own computer, index.js is used.
import { createApp } from './app.js'
import { openPostgres } from './db.js'

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL

// Vercel has no permanent disk, so never fall back to a file here: RSVPs would vanish.
const missing = async () => {
  throw new Error('DATABASE_URL is not set. Connect a Postgres database to this Vercel project, then redeploy.')
}

export default createApp({
  db: url ? openPostgres(url) : { add: missing, all: missing, ping: missing },
  adminPassword: process.env.ADMIN_PASSWORD,
  trustProxy: 1,
})
