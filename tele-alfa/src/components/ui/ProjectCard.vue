<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppImage from './AppImage.vue'
import { photo } from '../../content/photos.js'

const props = defineProps({
  project: { type: Object, required: true },
  ratio: { type: String, default: '4/3' },
})
const { t } = useI18n()
const title = computed(() => t(`placeholder.projects.${props.project.id}.title`))
</script>

<template>
  <article>
    <div class="overflow-hidden rounded-card">
      <AppImage
        v-bind="photo(project.photo)"
        :label="t('projects.photo', { title })"
        :ratio="ratio"
      />
    </div>
    <p class="chip mt-4">{{ t(`services.items.${project.service}.badge`) }}</p>
    <h3 class="t-h3 mt-2">{{ title }}</h3>
    <p class="t-small mt-1 text-dim">{{ t(`placeholder.projects.${project.id}.region`) }} · {{ project.year }}</p>
  </article>
</template>
