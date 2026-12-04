import { defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react'

// Permite escribir JSX dentro de archivos .js
const jsxEnJs = {
  name: 'jsx-en-js',
  enforce: 'pre',
  async transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null
    return transformWithOxc(code, id, { lang: 'jsx' })
  },
}

export default defineConfig({
  plugins: [jsxEnJs, react()],
  server: { host: true },
})
