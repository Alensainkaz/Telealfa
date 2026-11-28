<script setup>
import { useI18n } from 'vue-i18n'
import AppLogo from './AppLogo.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { navItems } from '../../content/navigation.js'
import { services } from '../../content/services.js'
import { contacts } from '../../content/contacts.js'
import { useLocalePath } from '../../composables/useLocalePath.js'

const { t } = useI18n()
const lp = useLocalePath()
const year = new Date().getFullYear()
const link = 'transition-colors duration-150 hover:text-fg'
</script>

<template>
  <footer class="mt-8 border-t border-line text-muted" data-hide-fab>
    <!-- Крупная фраза над футером, как у Skanska -->
    <div class="container-x pt-12 md:pt-16"><p class="t-h1 max-w-4xl text-fg">{{ t('footer.statement') }}</p></div>
    <div class="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <RouterLink :to="lp('/')" :aria-label="t('brand.home')" class="inline-block"><AppLogo tagline /></RouterLink>
      </div>
      <nav class="lg:col-span-2" :aria-labelledby="'footer-nav'">
        <h2 id="footer-nav" class="t-label text-dim">{{ t('footer.nav') }}</h2>
        <ul class="t-small mt-4 grid gap-2.5">
          <li v-for="item in navItems" :key="item.key">
            <RouterLink :to="lp(item.path)" :class="link">{{ t(`nav.${item.key}`) }}</RouterLink>
          </li>
        </ul>
      </nav>
      <nav class="lg:col-span-3" :aria-labelledby="'footer-services'">
        <h2 id="footer-services" class="t-label text-dim">{{ t('footer.services') }}</h2>
        <ul class="t-small mt-4 grid gap-2.5">
          <li v-for="s in services" :key="s.slug">
            <RouterLink :to="lp(`/services/${s.slug}`)" :class="link">{{ t(`services.items.${s.slug}.badge`) }}</RouterLink>
          </li>
        </ul>
      </nav>
      <div class="lg:col-span-3">
        <h2 class="t-label text-dim">{{ t('footer.contacts') }}</h2>
        <ul class="t-small mt-4 grid gap-2.5">
          <li><a :href="contacts.phoneHref" class="font-semibold text-fg hover:text-accent">{{ contacts.phone }}</a></li>
          <li><a :href="contacts.whatsappHref" target="_blank" rel="noopener" :class="link">WhatsApp</a></li>
          <li><a :href="contacts.emailHref" :class="link">{{ contacts.email }}</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-line">
      <div class="container-x t-small flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p>{{ t('footer.copyright', { year }) }}</p>
        <div class="flex items-center gap-6">
          <RouterLink :to="lp('/privacy')" :class="link">{{ t('footer.privacy') }}</RouterLink>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  </footer>
</template>
