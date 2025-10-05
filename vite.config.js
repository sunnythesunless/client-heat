import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api/ml': {
        target: 'https://heatwave-ml-api-production.up.railway.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/ml/, ''),
        secure: true
      },
      '/api/shelters': {
        target: 'https://heatwavebackend-production.up.railway.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/shelters/, '/api/shelters'),
        secure: true
      }
    }
  }
})
