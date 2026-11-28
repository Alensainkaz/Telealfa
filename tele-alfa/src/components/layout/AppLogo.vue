<script setup>
import { useI18n } from 'vue-i18n'

defineProps({ tagline: Boolean })
const { t } = useI18n()
</script>

<!-- Временный векторный логотип: иконка вышки перерисована, текст набран Sofia Sans Extra Condensed. TODO(real-data): SVG логотипа от клиента -->
<template>
  <span class="flex items-center gap-3">
    <svg viewBox="0 0 64 64" class="size-9 shrink-0" fill="none" stroke-linecap="round" aria-hidden="true">
      <g class="stroke-accent" stroke-width="2.5">
        <path d="M27 8.5a6.5 6.5 0 0 0 0 9M37 8.5a6.5 6.5 0 0 1 0 9M23 4.5a12 12 0 0 0 0 17M41 4.5a12 12 0 0 1 0 17" />
      </g>
      <circle cx="32" cy="13" r="3" class="fill-accent" />
      <g class="stroke-fg">
        <path d="M32 16 19 57M32 16l13 41M13 58h38" stroke-width="3.5" />
        <path d="M27.5 30h9M24 41h16M27.5 30 40 41M36.5 30 24 41M24 41l20 13M40 41 20 54" stroke-width="2" />
      </g>
    </svg>
    <span class="flex flex-col font-display leading-none">
      <span class="text-[1.375rem] font-extrabold tracking-wide text-fg">{{ t('brand.line1') }}</span>
      <span class="mt-1 font-sans text-[0.625rem] font-semibold tracking-[0.3em] text-accent">{{ t('brand.line2') }}</span>
      <span v-if="tagline" class="t-small mt-3 font-sans text-muted">{{ t('brand.tagline') }}</span>
    </span>
  </span>
</template>
