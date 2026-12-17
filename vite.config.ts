import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// In development the React app (5173) forwards /api requests to the Flask backend (5000),
// so the browser sees a single origin and the login cookie just works.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/api': { target: process.env.VITE_API_PROXY || 'http://127.0.0.1:5000', changeOrigin: false } } },
  preview: { proxy: { '/api': { target: process.env.VITE_API_PROXY || 'http://127.0.0.1:5000', changeOrigin: false } } },
})
