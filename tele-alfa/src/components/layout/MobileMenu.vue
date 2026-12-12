<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Mail, MessageCircle, Phone, X } from '@lucide/vue'
import AppLogo from './AppLogo.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ThemeToggle from './ThemeToggle.vue'
import AppButton from '../ui/AppButton.vue'
import { navItems } from '../../content/navigation.js'
import { contacts } from '../../content/contacts.js'
import { useLocalePath } from '../../composables/useLocalePath.js'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['close'])
const { t } = useI18n()
const lp = useLocalePath()
const route = useRoute()
const dialog = ref()

watch(
  () => props.open,
  (o) => (o ? dialog.value.showModal() : dialog.value.close()),
)
watch(() => route.fullPath, () => emit('close'))

</script>

<template>
  <dialog ref="dialog" class="menu-dialog bg-bg text-fg" :aria-label="t('nav.main')" @close="emit('close')">
    <div class="container-x flex min-h-full flex-col pb-8">
      <div class="flex h-16 items-center justify-between">
        <RouterLink :to="lp('/')" :aria-label="t('brand.home')"><AppLogo /></RouterLink>
        <ThemeToggle class="ml-auto" />
        <button
          type="button"
          class="-mr-2 flex size-11 items-center justify-center text-fg"
          :aria-label="t('nav.closeMenu')"
          @click="emit('close')"
        >
          <X class="size-7" aria-hidden="true" />
        </button>
      </div>

      <nav class="mt-10" :aria-label="t('nav.main')">
        <ul class="grid gap-5">
          <li v-for="(item, i) in navItems" :key="item.key" class="menu-item" :style="{ '--i': i }">
            <RouterLink :to="lp('/') + item.hash" class="t-h2 hover:text-accent" @click="emit('close')">{{ t(`nav.${item.key}`) }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div class="menu-item mt-auto grid gap-4 pt-10" :style="{ '--i': navItems.length }">
        <a :href="contacts.phoneHref" class="flex items-center gap-3 text-xl font-semibold">
          <Phone class="size-6 text-accent" :stroke-width="1.75" aria-hidden="true" />{{ contacts.phone }}
        </a>
        <a :href="contacts.whatsappHref" target="_blank" rel="noopener" class="flex items-center gap-3 text-muted">
          <MessageCircle class="size-6 text-accent" :stroke-width="1.75" aria-hidden="true" />WhatsApp
        </a>
        <a :href="contacts.emailHref" class="flex items-center gap-3 text-muted">
          <Mail class="size-6 text-accent" :stroke-width="1.75" aria-hidden="true" />{{ contacts.email }}
        </a>
        <div class="mt-4 flex items-center justify-between gap-4">
          <AppButton class="flex-1" :href="contacts.whatsappHref" target="_blank" rel="noopener">{{ t('actions.lead') }}</AppButton>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  </dialog>
</template>
