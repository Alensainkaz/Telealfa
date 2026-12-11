import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/sofia-sans-extra-condensed'
import '@fontsource-variable/onest'
import './style.css'
import App from './App.vue'
import { routes } from './router/routes.js'
import { createAppI18n, localeFromPath } from './i18n/index.js'
import { vReveal } from './directives/reveal.js'

// Якорь на той же странице — сразу к секции (72 px = высота шапки); новая страница — после ухода старой (200 мс)
const scrollBehavior = (to, from, saved) => {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (to.hash && to.path === from.path) return { el: to.hash, top: 72, behavior: smooth ? 'smooth' : 'auto' }
  return new Promise((resolve) => setTimeout(() => resolve(saved || (to.hash ? { el: to.hash, top: 72 } : { top: 0 })), 220))
}

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app, router }) => {
  const i18n = createAppI18n()
  app.use(i18n)
  app.directive('reveal', vReveal)
  router.beforeEach((to) => {
    i18n.global.locale.value = localeFromPath(to.path)
  })
})
