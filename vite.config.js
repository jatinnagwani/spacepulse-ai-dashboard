import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // Explicitly expose VITE_ prefixed env vars to the client
  envPrefix: 'VITE_',

  server: {
    proxy: {
      // Proxy /api/news → newsapi.org to bypass CORS
      // (newsapi.org blocks direct browser requests on free plan)
      '/api/news': {
        target: 'https://newsapi.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/news/, '/v2'),
        secure: true,
      },
      // Proxy /api/hf → HuggingFace inference API
      '/api/hf': {
        target: 'https://api-inference.huggingface.co',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/hf/, ''),
        secure: true,
      },
    },
  },
})
