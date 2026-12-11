<script setup>
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import { contacts } from '../../content/contacts.js'

// Одна услуга крупно (по мотивам «Featured Service» у Turner)
const props = defineProps({ slug: { type: String, default: 'avariyno-vosstanovitelnye-raboty' } })
const { t } = useI18n()
const key = (k) => `services.items.${props.slug}.${k}`
</script>

<template>
  <div class="panel grid overflow-hidden md:grid-cols-2">
    <AppImage v-bind="photo('batteries-work')" :label="t('home.featured.photo')" ratio="" class="aspect-[4/3] rounded-none md:aspect-auto md:min-h-80" />
    <div class="flex flex-col justify-center p-6 sm:p-8">
      <h2 class="t-h2">{{ t(key('title')) }}</h2>
      <p class="mt-3 text-muted">{{ t(key('lead')) }}</p>
      <AppButton variant="secondary" :href="contacts.phoneHref" class="mt-6 self-start">{{ contacts.phone }}</AppButton>
    </div>
  </div>
</template>
