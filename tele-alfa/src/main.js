import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/sofia-sans-extra-condensed'
import '@fontsource-variable/commissioner'
import './style.css'
import App from './App.vue'
import { routes } from './router/routes.js'
import { createAppI18n, localeFromPath } from './i18n/index.js'
import { vReveal } from './directives/reveal.js'

// 220 мс = уход страницы (200 мс): прокручиваем наверх до показа новой
const scrollBehavior = (to, from, saved) =>
  new Promise((resolve) => setTimeout(() => resolve(saved || { top: 0 }), 220))

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app, router }) => {
  const i18n = createAppI18n()
  app.use(i18n)
  app.directive('reveal', vReveal)
  router.beforeEach((to) => {
    i18n.global.locale.value = localeFromPath(to.path)
  })
})
