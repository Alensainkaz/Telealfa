<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, ChevronRight } from '@lucide/vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import ServiceIcon from '../ui/ServiceIcon.vue'
import { services } from '../../content/services.js'
import { useLocalePath } from '../../composables/useLocalePath.js'

const props = defineProps({
  exclude: { type: String, default: '' },
  limit: { type: Number, default: 0 },
  tiles: Boolean, // карточки с фото (по мотивам «Core Offerings» у Skanska)
})
const { t } = useI18n()
const lp = useLocalePath()
const list = computed(() => {
  const rest = services.filter((s) => s.slug !== props.exclude)
  return props.limit ? rest.slice(0, props.limit) : rest
})
</script>

<template>
  <ul v-if="tiles" class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="(s, i) in list" :key="s.slug" v-reveal :style="{ '--i': i % 3 }">
      <RouterLink :to="lp(`/services/${s.slug}`)" class="group block">
        <div class="overflow-hidden rounded-card">
          <AppImage
            v-bind="s.photo ? photo(s.photo) : null"
            :label="t('projects.photo', { title: t(`services.items.${s.slug}.badge`) })"
            ratio="4/3"
            class="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div class="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 class="t-h3 group-hover:text-accent">{{ t(`services.items.${s.slug}.title`) }}</h3>
            <p class="t-small mt-1 text-muted">{{ t(`services.items.${s.slug}.short`) }}</p>
          </div>
          <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-bg" aria-hidden="true">
            <ArrowRight class="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </RouterLink>
    </li>
  </ul>
  <ul v-else class="grid gap-3">
    <li v-for="s in list" :key="s.slug">
      <RouterLink
        :to="lp(`/services/${s.slug}`)"
        class="panel group flex items-start gap-4 p-4 transition-colors duration-150 hover:bg-panel-2 sm:p-5"
      >
        <ServiceIcon :name="s.icon" class="mt-0.5 size-6 shrink-0 text-accent" />
        <div class="min-w-0 flex-1">
          <h3 class="t-h3">{{ t(`services.items.${s.slug}.title`) }}</h3>
          <p class="t-small mt-1 text-muted">{{ t(`services.items.${s.slug}.short`) }}</p>
        </div>
        <ChevronRight
          class="mt-0.5 size-5 shrink-0 text-dim transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-fg"
          aria-hidden="true"
        />
      </RouterLink>
    </li>
  </ul>
</template>
