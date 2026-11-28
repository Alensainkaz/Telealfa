import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { LOCALES } from '../i18n/index.js'
import { SITE_URL } from '../content/contacts.js'
import { stripLocale, withLocale } from './useLocalePath.js'

// getMeta: () => ({ title, description })
export function usePageMeta(getMeta) {
  const route = useRoute()
  const { locale } = useI18n()

  useHead(
    computed(() => {
      const { title, description } = getMeta()
      const base = stripLocale(route.path)
      const url = (l) => {
        const p = withLocale(base, l)
        return SITE_URL + (p === '/' ? '' : p)
      }
      return {
        title,
        meta: [
          { name: 'description', content: description },
          { property: 'og:type', content: 'website' },
          { property: 'og:title', content: title },
          { property: 'og:description', content: description },
          { property: 'og:url', content: url(locale.value) },
          { property: 'og:image', content: `${SITE_URL}/og-image.png` },
          { property: 'og:locale', content: locale.value === 'kk' ? 'kk_KZ' : 'ru_RU' },
          { name: 'twitter:card', content: 'summary_large_image' },
        ],
        link: [
          { rel: 'canonical', href: url(locale.value) },
          ...Object.entries(LOCALES).map(([l, { hreflang }]) => ({ rel: 'alternate', hreflang, href: url(l) })),
          { rel: 'alternate', hreflang: 'x-default', href: url('ru') },
        ],
      }
    }),
  )
}
