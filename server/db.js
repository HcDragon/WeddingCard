import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export function openDb(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(`CREATE TABLE IF NOT EXISTS rsvps (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    guests INTEGER NOT NULL,
    wedding INTEGER NOT NULL,
    reception INTEGER NOT NULL,
    message TEXT NOT NULL
  )`)
  const insert = db.prepare(
    'INSERT INTO rsvps (name, phone, guests, wedding, reception, message) VALUES (?, ?, ?, ?, ?, ?)',
  )
  const all = db.prepare('SELECT * FROM rsvps ORDER BY id')
  return {
    add: r => insert.run(r.name, r.phone, r.guests, +r.wedding, +r.reception, r.message),
    all: () => all.all(),
    close: () => db.close(),
  }
}
