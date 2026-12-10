import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // 相对路径：既能挂在根域，也能整包放进 /portfolio/ 子目录而不碎
  base: './',
  plugins: [react(), tailwindcss()],
})

