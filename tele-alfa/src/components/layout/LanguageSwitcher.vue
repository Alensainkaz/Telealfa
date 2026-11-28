<script setup>
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { stripLocale, withLocale } from '../../composables/useLocalePath.js'

const { t, locale } = useI18n()
const route = useRoute()
const langs = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
]
const target = (code) => withLocale(stripLocale(route.path), code)
</script>

<template>
  <div role="group" :aria-label="t('lang.label')" class="flex rounded-md border border-line p-0.5">
    <RouterLink
      v-for="l in langs"
      :key="l.code"
      :to="target(l.code)"
      :hreflang="l.code"
      :lang="l.code"
      :aria-label="t(`lang.${l.code}`)"
      :aria-current="locale === l.code ? 'true' : undefined"
      class="flex h-10 min-w-10 items-center justify-center rounded px-2.5 text-sm font-semibold transition-colors duration-150"
      :class="locale === l.code ? 'bg-panel-2 text-fg' : 'text-muted hover:text-fg'"
    >
      {{ l.label }}
    </RouterLink>
  </div>
</template>
