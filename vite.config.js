import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: {
    // three.js lives in its own lazily-loaded chunk; raise the warning ceiling for it only.
    chunkSizeWarningLimit: 1000,
  },
})
