import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Cloud_kitchen/',  // ← Must match your GitHub repo name
})
