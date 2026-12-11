import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths allow the built app to work on a GitHub Pages subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
})
