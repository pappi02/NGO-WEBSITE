import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/",  // ✅ Make sure Vite uses absolute paths in production
  plugins: [
    react(),
    UnoCSS()
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }
        },
      },
    },
  }
})
