import { createI18n } from 'vue-i18n'
import ru from './ru.json'
import kk from './kz.json'

export const LOCALES = { ru: { prefix: '', hreflang: 'ru' }, kk: { prefix: '/kz', hreflang: 'kk' } }

export const localeFromPath = (path) => (path === '/kz' || path.startsWith('/kz/') ? 'kk' : 'ru')

export function createAppI18n() {
  return createI18n({ legacy: false, locale: 'ru', fallbackLocale: 'ru', messages: { ru, kk } })
}
