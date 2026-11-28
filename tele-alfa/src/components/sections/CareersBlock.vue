<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import { contacts } from '../../content/contacts.js'

// Блок о работе в компании (по мотивам «Join Skanska» и Careers у Turner/McCarthy)
// TODO(real-data): подтвердить у клиента, что компания набирает людей, и текст вакансий (i18n placeholder.careers)
const { t } = useI18n()
const mail = computed(() => `${contacts.emailHref}?subject=${encodeURIComponent(t('placeholder.careers.subject'))}`)
</script>

<template>
  <div class="relative overflow-hidden rounded-card">
    <div v-reveal="'clip'" class="absolute inset-0"><AppImage v-bind="photo('mast-top')" :label="t('placeholder.careers.photo')" ratio="" class="size-full rounded-none" /></div>
    <div class="relative flex min-h-80 items-end bg-linear-to-t from-bg/90 via-bg/40 to-transparent p-6 sm:p-8 md:min-h-96">
      <div class="max-w-lg">
        <h2 class="t-h2">{{ t('placeholder.careers.title') }}</h2>
        <p class="mt-2 text-muted">{{ t('placeholder.careers.text') }}</p>
        <AppButton :href="mail" arrow class="mt-5">{{ t('placeholder.careers.button') }}</AppButton>
      </div>
    </div>
  </div>
</template>
