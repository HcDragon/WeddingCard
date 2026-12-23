import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '..', '')
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const SITE_URL = env.SITE_URL || (vercel ? `https://${vercel}` : '')
  return {
    plugins: [
      react(),
      {
        name: 'share-preview',
        // WhatsApp needs a full address for the preview picture.
        transformIndexHtml: () => SITE_URL
          ? [{ tag: 'meta', attrs: { property: 'og:image', content: `${SITE_URL}/assets/preview.jpg` }, injectTo: 'head' }]
          : [],
      },
    ],
    build: { assetsDir: 'build' },
  }
})
