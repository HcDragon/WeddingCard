import { fileURLToPath } from 'node:url'
import { createApp } from './app.js'

const { PORT = 3001 } = process.env

createApp(fileURLToPath(new URL('../client/dist', import.meta.url))).listen(PORT, err => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
