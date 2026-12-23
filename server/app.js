import { createHash, timingSafeEqual } from 'node:crypto'
import compression from 'compression'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'

const text = v => (typeof v === 'string' ? v.trim() : '')

// Returns { value } or { errors }, with messages the form shows as they are.
export function parseRsvp(body) {
  const b = body && typeof body === 'object' ? body : {}
  const value = {
    name: text(b.name),
    phone: text(b.phone).replace(/[\s()-]/g, ''),
    guests: Number(b.guests),
    wedding: b.wedding === true,
    reception: b.reception === true,
    message: text(b.message),
  }
  const errors = {}
  if (!value.name || value.name.length > 80) errors.name = 'कृपया अपना नाम लिखें।'
  if (!/^\+?\d{10,15}$/.test(value.phone)) errors.phone = 'कृपया सही मोबाइल नंबर लिखें।'
  if (!Number.isInteger(value.guests) || value.guests < 1 || value.guests > 50)
    errors.guests = 'अतिथियों की संख्या 1 से 50 के बीच लिखें।'
  if (!value.wedding && !value.reception) errors.events = 'कृपया कम से कम एक समारोह चुनें।'
  if (value.message.length > 500) errors.message = 'संदेश 500 अक्षरों से छोटा रखें।'
  return Object.keys(errors).length ? { errors } : { value }
}

// Quotes a cell, and stops Excel from running guest text as a formula.
const cell = v => {
  const s = String(v)
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replaceAll('"', '""')}"`
}

const hash = s => createHash('sha256').update(s).digest()

function requirePassword(password) {
  return (req, res, next) => {
    if (!password) return res.status(503).send('Set ADMIN_PASSWORD in .env to use the guest list.')
    const [, encoded = ''] = (req.get('authorization') ?? '').split(' ')
    const given = Buffer.from(encoded, 'base64').toString().split(':').slice(1).join(':')
    if (timingSafeEqual(hash(given), hash(password))) return next()
    res.set('WWW-Authenticate', 'Basic realm="Guest list", charset="UTF-8"').status(401).send('Password required')
  }
}

const limit = max => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'बहुत सारे प्रयास हुए। कृपया थोड़ी देर बाद पुनः प्रयास करें।' },
})

export function createApp({ db, adminPassword = '', clientDir, trustProxy = 0 }) {
  const app = express()
  app.set('trust proxy', trustProxy)
  // The site may be opened over plain http on the home network, so do not force https here.
  app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }))
  app.use(compression())

  // Also checks the database, so opening this page shows whether RSVPs can be saved.
  app.get('/api/health', limit(60), async (req, res) => {
    await db.ping()
    res.json({ ok: true })
  })

  app.post('/api/rsvp', limit(30), express.json({ limit: '10kb' }), async (req, res) => {
    const { value, errors } = parseRsvp(req.body)
    if (errors) return res.status(400).json({ errors })
    await db.add(value)
    res.status(201).json({ ok: true })
  })

  app.get('/api/guests.csv', limit(30), requirePassword(adminPassword), async (req, res) => {
    const rows = (await db.all()).map(r => [
      r.created_at, r.name, r.phone, r.guests, r.wedding ? 'हाँ' : 'नहीं', r.reception ? 'हाँ' : 'नहीं', r.message,
    ])
    const head = ['समय (UTC)', 'नाम', 'मोबाइल', 'अतिथि', 'विवाह', 'आशीर्वाद समारोह', 'संदेश']
    res.set('Cache-Control', 'no-store').attachment('guests.csv').type('text/csv')
    // The leading BOM makes Excel read the Hindi text correctly.
    res.send('\uFEFF' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n'))
  })

  if (clientDir) {
    // Vite puts a content hash in the names under /build, so those never go stale.
    app.use('/build', express.static(`${clientDir}/build`, { immutable: true, maxAge: '1y' }))
    app.use('/assets', express.static(`${clientDir}/assets`, { maxAge: '1d' }))
    app.use(express.static(clientDir))
  }

  app.use((req, res) => res.status(404).json({ error: 'Not found' }))
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    const status = err.status ?? 500
    if (status >= 500) console.error(err)
    res.status(status).json({ error: 'कुछ गड़बड़ हुई। कृपया पुनः प्रयास करें या WhatsApp पर बताएं।' })
  })
  return app
}
