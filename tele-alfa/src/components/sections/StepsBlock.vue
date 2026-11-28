<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from '../ui/SectionHeading.vue'

const { t, tm, rt } = useI18n()
</script>

<template>
  <div>
    <SectionHeading :title="t('steps.title')" :lead="t('steps.lead')" />
    <ol class="panel mt-6 divide-y divide-line">
      <li v-for="(step, i) in tm('steps.items')" :key="i" v-reveal :style="{ '--i': i }" class="flex gap-4 p-4 sm:p-5">
        <span class="w-6 shrink-0 font-semibold text-dim tabular-nums">{{ i + 1 }}.</span>
        <div>
          <h3 class="t-h3">{{ rt(step.title) }}</h3>
          <p class="t-small mt-1 text-muted">{{ rt(step.text) }}</p>
        </div>
      </li>
    </ol>
  </div>
</template>
