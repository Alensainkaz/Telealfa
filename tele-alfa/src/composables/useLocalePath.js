import { useI18n } from 'vue-i18n'
import { LOCALES } from '../i18n/index.js'

export const stripLocale = (path) => (path === '/kz' ? '/' : path.startsWith('/kz/') ? path.slice(3) : path)

export function withLocale(path, locale) {
  const { prefix } = LOCALES[locale]
  if (!prefix) return path
  return path === '/' ? prefix : prefix + path
}

export function useLocalePath() {
  const { locale } = useI18n()
  return (path) => withLocale(path, locale.value)
}
