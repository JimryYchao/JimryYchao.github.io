import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const BASE_PATH = '/';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  base: BASE_PATH,
})
