<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import LeadModal from './components/ui/LeadModal.vue'
import WhatsAppFab from './components/ui/WhatsAppFab.vue'
import { contacts, SITE_URL } from './content/contacts.js'

const { t, locale } = useI18n()

useHead({
  htmlAttrs: { lang: locale },
  link: [
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  ],
  meta: [{ name: 'theme-color', content: '#F4F2EC' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: t('brand.company'),
          url: SITE_URL,
          logo: `${SITE_URL}/apple-touch-icon.png`,
          telephone: contacts.phone,
          email: contacts.email,
          foundingDate: '2020',
          areaServed: 'KZ',
        }),
      ),
    },
  ],
})
</script>

<template>
  <a href="#main" class="skip-link">{{ t('nav.skip') }}</a>
  <AppHeader />
  <main id="main" tabindex="-1" class="outline-none">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
  <LeadModal />
  <WhatsAppFab />
</template>
