import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Allow ngrok and any other tunnel hosts
    allowedHosts: ['.ngrok-free.app', 'all'],
    proxy: {
      // Proxy FastAPI backend routes
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
      // Proxy static outputs served by FastAPI
      '/outputs': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
      // Proxy ComfyUI — REST + WebSocket
      '/comfy': {
        target: 'http://127.0.0.1:8188',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/comfy/, ''),
        ws: true,   // forward WebSocket upgrades too
      },
    },
  },
})