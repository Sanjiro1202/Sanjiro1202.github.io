import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base '/' porque el sitio se publica en la raíz de un repositorio <usuario>.github.io
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
