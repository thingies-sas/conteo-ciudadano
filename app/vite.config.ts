import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/registraduria': {
        target: 'https://wapp.registraduria.gov.co',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/registraduria/, ''),
      },
    },
  },
})
