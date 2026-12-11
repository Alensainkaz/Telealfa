<script setup>
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'
import { contacts } from '../../content/contacts.js'

const { t } = useI18n()
</script>

<template>
  <section id="contacts" class="section">
    <div class="container-x">
      <div class="panel flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div class="max-w-xl">
          <h2 class="t-h2">{{ t('cta.title') }}</h2>
          <p class="mt-2 text-muted">{{ t('cta.lead') }}</p>
          <p class="mt-4">
            <a :href="contacts.emailHref" class="font-semibold hover:text-accent">{{ contacts.email }}</a>
            <span class="text-muted"> · {{ t('contacts.city') }}</span>
          </p>
        </div>
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
          <AppButton :href="contacts.whatsappHref" target="_blank" rel="noopener">{{ t('actions.lead') }}</AppButton>
          <AppButton variant="secondary" :href="contacts.phoneHref">{{ contacts.phone }}</AppButton>
        </div>
      </div>
    </div>
  </section>
</template>
