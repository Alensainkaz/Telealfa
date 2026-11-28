<script setup>
import { useI18n } from 'vue-i18n'
import PageHero from '../components/sections/PageHero.vue'
import ServicesGrid from '../components/sections/ServicesGrid.vue'
import StepsBlock from '../components/sections/StepsBlock.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
usePageMeta(() => ({ title: t('meta.services.title'), description: t('meta.services.description') }))
</script>

<template>
  <div>
    <PageHero :title="t('services.title')" :lead="t('services.lead')" :crumbs="[{ label: t('nav.services') }]" />
    <section class="section">
      <div class="container-x"><ServicesGrid tiles /></div>
    </section>
    <section class="section">
      <div class="container-x"><StepsBlock /></div>
    </section>
    <CtaBlock />
  </div>
</template>
