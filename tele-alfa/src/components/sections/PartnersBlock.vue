<script setup>
import { useI18n } from 'vue-i18n'
import { partners } from '../../content/partners.js'
import SectionHeading from '../ui/SectionHeading.vue'

const { t } = useI18n()
</script>

<template>
  <section class="section">
    <div class="container-x">
      <SectionHeading :title="t('home.partners.title')" :lead="t('home.partners.lead')" />
      <ul class="mt-6 grid grid-cols-2 gap-4 md:max-w-2xl">
        <li
          v-for="(p, i) in partners"
          :key="p.name"
          v-reveal
          :style="{ '--i': i }"
          class="flex h-28 items-center justify-center rounded-lg border border-line bg-panel px-6 md:h-36"
        >
          <img :src="p.logo" :alt="p.name" :width="p.width" :height="p.height" loading="lazy" class="h-10 w-auto md:h-12" />
        </li>
      </ul>
    </div>
  </section>
</template>
