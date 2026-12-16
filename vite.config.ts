import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5175, strictPort: true },
  preview: { port: 4175 },
  build: {
    target: 'es2020',
    rollupOptions: { output: { manualChunks: { motion: ['gsap', 'lenis'] } } },
  },
})
