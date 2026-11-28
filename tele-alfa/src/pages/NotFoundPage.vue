<script setup>
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import AppButton from '../components/ui/AppButton.vue'
import { useLocalePath } from '../composables/useLocalePath.js'

const { t } = useI18n()
const lp = useLocalePath()
useHead({
  title: () => t('meta.notFound.title'),
  meta: [
    { name: 'description', content: () => t('meta.notFound.description') },
    { name: 'robots', content: 'noindex' },
  ],
})
</script>

<template>
  <section class="container-x py-20 md:py-28">
    <div>
      <p class="text-sm font-semibold text-dim">404</p>
      <h1 class="t-h1 mt-2">{{ t('notFound.title') }}</h1>
      <p class="t-lead mt-3 max-w-xl text-muted">{{ t('notFound.text') }}</p>
      <AppButton :to="lp('/')" class="mt-7">{{ t('actions.toHome') }}</AppButton>
    </div>
  </section>
</template>
