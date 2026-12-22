import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que funcione igual en / y detrás del túnel en /ciber/.
// assetsInlineLimit 0: la CSP de nginx no admite fuentes ni imágenes incrustadas (data:) salvo el icono.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', assetsInlineLimit: 0, modulePreload: { polyfill: false } },
})
