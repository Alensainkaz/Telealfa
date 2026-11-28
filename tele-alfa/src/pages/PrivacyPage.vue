<script setup>
import { useI18n } from 'vue-i18n'
import PageHero from '../components/sections/PageHero.vue'
import { usePageMeta } from '../composables/usePageMeta.js'

// TODO(real-data): текст согласия и политики обработки данных от клиента (сейчас placeholder.privacy в i18n)
const { t, tm, rt } = useI18n()
usePageMeta(() => ({ title: t('meta.privacy.title'), description: t('meta.privacy.description') }))
</script>

<template>
  <div>
    <PageHero :title="t('placeholder.privacy.title')" :crumbs="[{ label: t('footer.privacy') }]" />
    <section class="section">
      <div class="container-x grid gap-5 text-muted [&>p]:max-w-[68ch]">
        <p v-for="(p, i) in tm('placeholder.privacy.items')" :key="i">{{ rt(p) }}</p>
      </div>
    </section>
  </div>
</template>
