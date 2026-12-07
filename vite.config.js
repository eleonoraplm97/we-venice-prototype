import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' così l'app funziona anche su GitHub Pages (https://utente.github.io/nome-repo/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
