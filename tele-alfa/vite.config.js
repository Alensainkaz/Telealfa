import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { serviceSlugs } from './src/content/services.js'
import { SITE_URL } from './src/content/contacts.js'

let renderedPaths = []

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [vue(), tailwindcss()],
  define: {
    __VUE_I18N_FULL_INSTALL__: true,
    __VUE_I18N_LEGACY_API__: false,
    __INTLIFY_PROD_DEVTOOLS__: false,
  },
  ssgOptions: {
    dirStyle: 'flat',
    formatting: 'minify',
    beastiesOptions: false,
    includedRoutes(paths) {
      renderedPaths = paths
        .flatMap((p) => (p.includes(':slug') ? serviceSlugs.map((s) => p.replace(':slug', s)) : [p]))
        .filter((p) => !p.includes(':'))
      return [...renderedPaths, '/404']
    },
    onFinished() {
      const urls = renderedPaths
        .map((p) => `<url><loc>${SITE_URL}${p === '/' ? '' : p}</loc></url>`)
        .join('')
      writeFileSync(
        resolve(import.meta.dirname, 'dist/sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
      )
    },
  },
})
