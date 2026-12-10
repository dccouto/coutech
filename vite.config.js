import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  // Em GitHub Pages o workflow define VITE_BASE=/coutech/
  base: process.env.VITE_BASE || '/',
  plugins: [vue()],
  server: {
    host: '127.0.0.1',
    port: 4521,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4521,
    strictPort: true,
  },
})
