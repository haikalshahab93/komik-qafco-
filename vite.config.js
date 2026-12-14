import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PORT = Number(process.env.PORT || 3002)
const ALLOWED_HOSTS = [process.env.PREVIEW_HOSTNAME, 'localhost', '127.0.0.1'].filter(Boolean)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: PORT,
    strictPort: true,
    allowedHosts: ALLOWED_HOSTS,
  },
  preview: {
    host: '0.0.0.0',
    port: PORT,
    allowedHosts: ALLOWED_HOSTS,
  },
})
