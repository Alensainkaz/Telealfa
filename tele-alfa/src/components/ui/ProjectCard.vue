<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, MapPin } from '@lucide/vue'
import AppImage from './AppImage.vue'
import { photo } from '../../content/photos.js'

// tile: фото сверху и круглая стрелка (главная, по мотивам Skanska); иначе строка-плашка с миниатюрой
const props = defineProps({
  project: { type: Object, required: true },
  tile: Boolean,
  ratio: { type: String, default: '4/3' },
})
const { t } = useI18n()
const title = computed(() => t(`placeholder.projects.${props.project.id}.title`))
</script>

<template>
  <article v-if="tile" class="group">
    <div class="overflow-hidden rounded-card">
      <AppImage
        v-bind="photo(project.photo)"
        :label="t('projects.photo', { title })"
        :ratio="ratio"
        class="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
    <div class="mt-4 flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="chip">{{ t(`services.items.${project.service}.badge`) }}</p>
        <h3 class="t-h3 mt-2">{{ title }}</h3>
        <p class="t-small mt-1 text-dim">{{ t(`placeholder.projects.${project.id}.region`) }} · {{ project.year }}</p>
      </div>
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-bg" aria-hidden="true">
        <ArrowRight class="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </div>
  </article>

  <article v-else class="panel flex items-center gap-4 p-4 sm:gap-5 sm:p-5">
    <AppImage v-bind="photo(project.photo)" :label="t('projects.photo', { title })" ratio="4/3" compact class="w-24 shrink-0 sm:w-32" />
    <div class="min-w-0">
      <h3 class="t-h3">{{ title }}</h3>
      <p class="chip mt-1.5">{{ t(`services.items.${project.service}.badge`) }}</p>
      <p class="t-small mt-1.5 flex items-center gap-1.5 text-dim">
        <MapPin class="size-4 shrink-0" :stroke-width="1.75" aria-hidden="true" />
        {{ t(`placeholder.projects.${project.id}.region`) }} · {{ project.year }}
      </p>
    </div>
  </article>
</template>
