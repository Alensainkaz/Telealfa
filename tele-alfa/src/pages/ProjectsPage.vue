<script setup>
import { useI18n } from 'vue-i18n'
import PageHero from '../components/sections/PageHero.vue'
import ProjectsGrid from '../components/sections/ProjectsGrid.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
usePageMeta(() => ({ title: t('meta.projects.title'), description: t('meta.projects.description') }))
</script>

<template>
  <div>
    <PageHero :title="t('projects.title')" :lead="t('projects.lead')" :crumbs="[{ label: t('nav.projects') }]" />
    <section class="section">
      <div class="container-x"><ProjectsGrid /></div>
    </section>
    <CtaBlock />
  </div>
</template>
