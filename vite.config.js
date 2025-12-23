import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        // point to the Django development server so frontend API calls
        // go to the working Django backend (runserver default: 8002)
        target: 'http://localhost:8002',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
