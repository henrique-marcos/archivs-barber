import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  base: './',
  // host: true => mostra o link "Network" no terminal para abrir no telemóvel
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
})
