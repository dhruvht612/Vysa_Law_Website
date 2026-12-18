import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build`                  -> normal multi-file production build (BrowserRouter, real paths)
// `vite build --mode preview`   -> one self-contained index.html using hash routes (for sandboxed previews)
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [react(), tailwindcss(), ...(mode === 'preview' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'preview' ? 'dist-preview' : 'dist',
    target: 'es2022',
    assetsInlineLimit: mode === 'preview' ? 100000000 : 4096,
  },
}))
