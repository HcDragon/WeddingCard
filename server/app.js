import compression from 'compression'
import express from 'express'
import helmet from 'helmet'

// Serves the built website on any Node host. Vercel serves the same files by itself.
export function createApp(clientDir) {
  const app = express()
  // The site may be opened over plain http on the home network, so do not force https here.
  app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }))
  app.use(compression())
  // Vite puts a content hash in the names under /build, so those never go stale.
  app.use('/build', express.static(`${clientDir}/build`, { immutable: true, maxAge: '1y' }))
  app.use('/assets', express.static(`${clientDir}/assets`, { maxAge: '1d' }))
  app.use(express.static(clientDir))
  app.use((req, res) => res.status(404).send('Not found'))
  return app
}
