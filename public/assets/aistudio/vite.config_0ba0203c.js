import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // './' keeps the built site working when opened straight from a folder
  // or hosted in a subdirectory (GitHub Pages, cPanel, Netlify, etc.)
  base: './',
  server: { port: 5173, open: true },
  build: { outDir: 'dist', assetsDir: 'assets', sourcemap: false },
})
