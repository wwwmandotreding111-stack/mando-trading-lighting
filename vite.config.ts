import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/mando-trading-lighting/',
  plugins: [react()],
})
