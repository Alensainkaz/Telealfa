<script setup>
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import ServiceIcon from '../ui/ServiceIcon.vue'
import { services } from '../../content/services.js'
import { useLocalePath } from '../../composables/useLocalePath.js'

// Одна услуга крупно (по мотивам «Featured Service» у Turner)
const props = defineProps({ slug: { type: String, default: 'avariyno-vosstanovitelnye-raboty' } })
const { t } = useI18n()
const lp = useLocalePath()
const service = services.find((s) => s.slug === props.slug)
const key = (k) => `services.items.${props.slug}.${k}`
</script>

<template>
  <div class="panel grid overflow-hidden md:grid-cols-2">
    <AppImage v-reveal="'clip'" v-bind="photo('tower-down')" :label="t('home.featured.photo')" ratio="" class="aspect-[4/3] rounded-none md:aspect-auto md:min-h-80" />
    <div class="flex flex-col justify-center p-6 sm:p-8">
      <p class="chip self-start">{{ t('home.featured.label') }}</p>
      <h2 class="t-h2 mt-3 flex items-start gap-3">
        <ServiceIcon :name="service.icon" class="mt-1 size-7 shrink-0 text-accent" />{{ t(key('title')) }}
      </h2>
      <p class="mt-3 text-muted">{{ t(key('lead')) }}</p>
      <AppButton variant="secondary" arrow :to="lp(`/services/${slug}`)" class="mt-6 self-start">{{ t('actions.more') }}</AppButton>
    </div>
  </div>
</template>
