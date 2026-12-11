<script setup>
import { useI18n } from 'vue-i18n'
import { ChevronDown } from '@lucide/vue'
import ServiceIcon from '../ui/ServiceIcon.vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import { services } from '../../content/services.js'

const { t, tm, rt } = useI18n()
const key = (slug, k) => `services.items.${slug}.${k}`
</script>

<template>
  <ul class="grid gap-3">
    <li v-for="s in services" :key="s.slug">
      <details class="panel group">
        <summary class="flex cursor-pointer list-none items-start gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
          <ServiceIcon :name="s.icon" class="mt-0.5 size-6 shrink-0 text-accent" />
          <div class="min-w-0 flex-1">
            <h3 class="t-h3">{{ t(key(s.slug, 'title')) }}</h3>
            <p class="mt-1 text-muted">{{ t(key(s.slug, 'short')) }}</p>
          </div>
          <ChevronDown
            class="mt-0.5 size-5 shrink-0 text-dim transition-transform duration-200 group-open:rotate-180 group-hover:text-fg"
            aria-hidden="true"
          />
        </summary>
        <div class="grid items-start gap-6 border-t border-line p-4 sm:p-5 md:grid-cols-2 md:pl-15">
          <div>
            <p>{{ t(key(s.slug, 'description')) }}</p>
            <h4 class="mt-6 font-semibold">{{ t('services.includes') }}</h4>
            <ul class="mt-2 divide-y divide-line border-y border-line">
              <li v-for="(item, i) in tm(key(s.slug, 'includes'))" :key="i" class="py-2.5">{{ rt(item) }}</li>
            </ul>
          </div>
          <AppImage
            v-bind="s.photo ? photo(s.photo) : null"
            :label="t('projects.photo', { title: t(key(s.slug, 'badge')) })"
            ratio="4/3"
          />
        </div>
      </details>
    </li>
  </ul>
</template>
