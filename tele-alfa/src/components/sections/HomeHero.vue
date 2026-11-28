<script setup>
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'
import { useLocalePath } from '../../composables/useLocalePath.js'
import { contacts } from '../../content/contacts.js'

const { t, tm, rt } = useI18n()
const lp = useLocalePath()
</script>

<template>
  <section class="container-x pt-12 pb-4 md:pt-16">
    <h1 class="t-h1 enter max-w-3xl">{{ t('home.hero.title') }}</h1>
    <p class="t-lead enter mt-4 max-w-2xl text-muted" style="--i: 1">{{ t('home.hero.lead') }}</p>
    <div class="enter mt-7 flex flex-col gap-3 sm:flex-row" style="--i: 2">
      <AppButton :href="contacts.whatsappHref" target="_blank" rel="noopener">{{ t('actions.lead') }}</AppButton>
      <AppButton variant="secondary" :to="lp('/services')">{{ t('actions.services') }}</AppButton>
    </div>
    <ul class="t-small enter mt-8 flex flex-wrap gap-2" style="--i: 3" :aria-label="t('home.hero.factsLabel')">
      <li v-for="(fact, i) in tm('home.hero.facts')" :key="i" class="rounded-full border border-line px-3 py-1 text-muted">
        {{ rt(fact) }}
      </li>
    </ul>
    <!-- Широкое фото под заголовком, как у Skanska, Turner и McCarthy. TODO(real-data): фото монтажа АМС -->
    <AppImage v-bind="photo('roof-city')" :label="t('home.hero.photo')" ratio="" eager class="enter-clip mt-10 aspect-[4/3] md:aspect-[21/9]" />
  </section>
</template>
