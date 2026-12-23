import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { SITE_URL = '', PORT = '3001' } = loadEnv(mode, '..', '')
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
    server: { proxy: { '/api': `http://localhost:${PORT}` } },
    build: { assetsDir: 'build' },
  }
})
