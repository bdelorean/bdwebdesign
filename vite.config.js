import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'biancad14.sg-host.com',
      'bdwebdesignstudio.nl',
      'www.bdwebdesignstudio.nl',
    ],
  },
})
