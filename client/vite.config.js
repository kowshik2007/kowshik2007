import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    allowedHosts: [
      '51f19c32-cfc9-45d7-a0e6-3af99c4737ed--5173.westus2.adcproxy.io'
    ],
    proxy: { '/api': 'http://localhost:5000' }
  }
})
