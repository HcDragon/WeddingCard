import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, test } from 'node:test'
import { createApp } from './app.js'

const dir = mkdtempSync(join(tmpdir(), 'wedding-'))
writeFileSync(join(dir, 'index.html'), 'शुभ विवाह')
const server = createApp(dir).listen(0)
const get = path => fetch(`http://localhost:${server.address().port}${path}`)
after(() => { server.close(); rmSync(dir, { recursive: true }) })

test('serves the website', async () => {
  const res = await get('/')
  assert.equal(res.status, 200)
  assert.equal(await res.text(), 'शुभ विवाह')
})

test('missing files are 404, so an absent music.mp3 keeps the music button hidden', async () => {
  assert.equal((await get('/assets/music.mp3')).status, 404)
})
