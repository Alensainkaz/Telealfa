<script setup>
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '../../composables/useLocalePath.js'

// crumbs: [{ label, to? }] — последний без `to`, это текущая страница
defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] },
})
const { t } = useI18n()
const lp = useLocalePath()
</script>

<template>
  <section class="container-x pt-10 md:pt-14">
    <nav :aria-label="t('nav.breadcrumbs')">
      <ol class="t-small flex flex-wrap items-center gap-2 text-dim">
        <li><RouterLink :to="lp('/')" class="hover:text-fg">{{ t('nav.home') }}</RouterLink></li>
        <li v-for="c in crumbs" :key="c.label" class="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          <RouterLink v-if="c.to" :to="c.to" class="hover:text-fg">{{ c.label }}</RouterLink>
          <span v-else class="text-muted" aria-current="page">{{ c.label }}</span>
        </li>
      </ol>
    </nav>
    <div class="mt-4 flex items-center gap-3">
      <slot name="icon" />
      <h1 class="t-h1 max-w-3xl">{{ title }}</h1>
    </div>
    <p v-if="lead" class="t-lead mt-3 max-w-2xl text-muted">{{ lead }}</p>
  </section>
</template>
