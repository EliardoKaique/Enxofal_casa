import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Em desenvolvimento o Vite usa a raiz; no build, o caminho do GitHub Pages.
  base: command === 'serve' ? '/' : '/casa-nova/',
}))
