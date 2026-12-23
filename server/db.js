import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

// Both stores have the same methods: add, all, ping, close.
const fields = ['name', 'phone', 'guests', 'wedding', 'reception', 'message']
const values = r => [r.name, r.phone, r.guests, +r.wedding, +r.reception, r.message]
const columns = `
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  guests INTEGER NOT NULL,
  wedding INTEGER NOT NULL,
  reception INTEGER NOT NULL,
  message TEXT NOT NULL`

export const openDb = ({ url, file }) => (url ? openPostgres(url) : openSqlite(file))

// A file on this computer. Needs no setup.
export async function openSqlite(file) {
  const { DatabaseSync } = await import('node:sqlite')
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(`CREATE TABLE IF NOT EXISTS rsvps (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),${columns}
  )`)
  const insert = db.prepare(`INSERT INTO rsvps (${fields}) VALUES (?, ?, ?, ?, ?, ?)`)
  const all = db.prepare('SELECT * FROM rsvps ORDER BY id')
  return {
    add: async r => { insert.run(...values(r)) },
    all: async () => all.all(),
    ping: async () => { all.all() },
    close: async () => db.close(),
  }
}

// A hosted Postgres database, such as Neon. Used on Vercel.
export function openPostgres(url) {
  let ready
  const connect = async () => {
    const { default: pg } = await import('pg')
    // Many short-lived copies of the backend may run at once, so each keeps one connection, briefly.
    const pool = new pg.Pool({ connectionString: url, max: 1, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 })
    pool.on('error', err => console.error('Idle database connection lost:', err.message))
    try {
      // The lock stops two copies from creating the table at the same moment.
      await pool.query(`SELECT pg_advisory_xact_lock(240127);
        CREATE TABLE IF NOT EXISTS rsvps (
          id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),${columns}
        )`)
    } catch (err) {
      await pool.end()
      throw err
    }
    return pool
  }
  const query = async (sql, params) => {
    ready ??= connect().catch(err => {
      ready = undefined // try again on the next request
      throw err
    })
    return (await ready).query(sql, params)
  }
  return {
    add: async r => { await query(`INSERT INTO rsvps (${fields}) VALUES ($1, $2, $3, $4, $5, $6)`, values(r)) },
    all: async () => (await query(`SELECT ${fields},
      to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS created_at
      FROM rsvps ORDER BY id`)).rows,
    ping: async () => { await query('SELECT 1') },
    close: async () => { if (ready) await (await ready).end() },
  }
}
