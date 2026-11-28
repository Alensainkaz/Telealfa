<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Menu } from '@lucide/vue'
import AppLogo from './AppLogo.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import MobileMenu from './MobileMenu.vue'
import AppButton from '../ui/AppButton.vue'
import { navItems } from '../../content/navigation.js'
import { contacts } from '../../content/contacts.js'
import { stripLocale, useLocalePath } from '../../composables/useLocalePath.js'
import { useLeadModal } from '../../composables/useLeadModal.js'

const { t } = useI18n()
const lp = useLocalePath()
const route = useRoute()
const { open } = useLeadModal()

const menuOpen = ref(false)
const basePath = computed(() => stripLocale(route.path))
const isActive = (path) => basePath.value === path || basePath.value.startsWith(`${path}/`)
</script>

<template>
  <header
    class="sticky top-0 z-40 h-16 border-b border-line bg-bg"
  >
    <div class="container-x flex h-full items-center gap-3 lg:gap-6">
      <RouterLink :to="lp('/')" :aria-label="t('brand.home')" class="shrink-0"><AppLogo /></RouterLink>

      <nav :aria-label="t('nav.main')" class="mx-auto hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in navItems" :key="item.key">
            <RouterLink
              :to="lp(item.path)"
              class="flex h-10 items-center rounded-md px-3 text-[0.9375rem] font-medium transition-colors duration-150"
              :class="isActive(item.path) ? 'bg-panel-2 text-fg' : 'text-muted hover:text-fg'"
              :aria-current="isActive(item.path) ? 'page' : undefined"
            >
              {{ t(`nav.${item.key}`) }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-2 sm:gap-4">
        <a :href="contacts.phoneHref" class="hidden text-[0.9375rem] font-semibold whitespace-nowrap text-fg hover:text-accent xl:block">
          {{ contacts.phone }}
        </a>
        <LanguageSwitcher />
        <div class="hidden lg:block">
          <AppButton @click="open()">{{ t('actions.lead') }}</AppButton>
        </div>
        <button
          type="button"
          class="-mr-2 flex size-11 items-center justify-center text-fg lg:hidden"
          :aria-label="t('nav.openMenu')"
          aria-haspopup="dialog"
          :aria-expanded="menuOpen"
          @click="menuOpen = true"
        >
          <Menu class="size-7" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
  <MobileMenu :open="menuOpen" @close="menuOpen = false" />
</template>
