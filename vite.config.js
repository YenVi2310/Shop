import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
  },
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path, 
      },
    },
  },
  css: {
    postcss: './postcss.config.js',
  },
  resolve: {
    mainFields: ['browser', 'module', 'main'],
  },
})