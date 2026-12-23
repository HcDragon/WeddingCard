import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createApp } from './app.js'
import { openDb } from './db.js'

// Set TEST_DATABASE_URL to an empty Postgres database to run the same tests against it.
const db = await openDb({ url: process.env.TEST_DATABASE_URL, file: ':memory:' })
const server = createApp({ db, adminPassword: 'pa:ss' }).listen(0)
const url = path => `http://localhost:${server.address().port}${path}`
after(async () => { server.close(); await db.close() })

const good = { name: ' आरव ', phone: '+91 70453-25258', guests: 3, wedding: true, reception: false, message: '=1+1 "जी"' }
const post = body => fetch(url('/api/rsvp'), {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body),
})
const list = password => fetch(url('/api/guests.csv'), { headers: { Authorization: 'Basic ' + btoa(`family:${password}`) } })

test('saves a valid RSVP', async () => {
  assert.equal((await post(good)).status, 201)
  const [row] = await db.all()
  assert.equal(row.name, 'आरव')
  assert.equal(row.phone, '+917045325258')
  assert.equal(row.guests, 3)
  assert.match(row.created_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/)
})

test('names every invalid field and saves nothing', async () => {
  const before = (await db.all()).length
  const res = await post({ name: '', phone: '12', guests: 0 })
  assert.equal(res.status, 400)
  assert.deepEqual(Object.keys((await res.json()).errors).sort(), ['events', 'guests', 'name', 'phone'])
  assert.equal((await post('{bad')).status, 400)
  assert.equal((await db.all()).length, before)
})

test('guest list needs the password', async () => {
  assert.equal((await fetch(url('/api/guests.csv'))).status, 401)
  assert.equal((await list('wrong')).status, 401)
  const res = await list('pa:ss')
  assert.equal(res.status, 200)
  const csv = await res.text()
  assert.ok(csv.includes(`"'=1+1 ""जी"""`), 'formulas are escaped')
})

test('a database failure is reported, never shown as saved', async () => {
  const fail = async () => { throw Object.assign(new Error('test: database down'), { expose: false }) }
  const broken = createApp({ db: { add: fail, all: fail, ping: fail } }).listen(0)
  const base = `http://localhost:${broken.address().port}`
  const res = await fetch(`${base}/api/rsvp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(good) })
  const health = await fetch(`${base}/api/health`)
  broken.close()
  assert.equal(res.status, 500)
  assert.equal(health.status, 500)
})

test('guest list is closed when no password is set', async () => {
  const open = createApp({ db }).listen(0)
  const res = await fetch(`http://localhost:${open.address().port}/api/guests.csv`)
  open.close()
  assert.equal(res.status, 503)
})
