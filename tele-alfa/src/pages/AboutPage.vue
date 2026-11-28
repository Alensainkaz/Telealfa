<script setup>
import { useI18n } from 'vue-i18n'
import PageHero from '../components/sections/PageHero.vue'
import ValuesBlock from '../components/sections/ValuesBlock.vue'
import ApproachTabs from '../components/sections/ApproachTabs.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import AppImage from '../components/ui/AppImage.vue'
import { photo } from '../content/photos.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
usePageMeta(() => ({ title: t('meta.about.title'), description: t('meta.about.description') }))
</script>

<template>
  <div>
    <PageHero :title="t('about.title')" :lead="t('about.lead')" :crumbs="[{ label: t('nav.about') }]" />

    <section class="section pb-0 md:pb-0">
      <div class="container-x grid items-start gap-8 md:grid-cols-2">
        <div>
          <SectionHeading :title="t('about.history.title')" />
          <p class="mt-3 text-muted">{{ t('about.history.text') }}</p>
        </div>
        <AppImage v-bind="photo('bs-roof-sun')" :label="t('about.history.photo')" ratio="4/3" />
      </div>
    </section>

    <section class="section pb-0 md:pb-0">
      <div class="container-x">
        <SectionHeading :title="t('about.approach.title')" />
        <ApproachTabs class="mt-6" />
      </div>
    </section>

    <section class="section pb-0 md:pb-0">
      <div class="container-x">
        <SectionHeading :title="t('about.team.title')" :lead="t('about.team.text')" />
        <div class="mt-6 grid gap-3 md:grid-cols-12">
          <AppImage v-bind="photo('crane-lift')" :label="t('about.team.equipment')" ratio="4/3" class="md:col-span-7" />
          <AppImage :label="t('about.team.crew')" ratio="1/1" class="md:col-span-5" />
        </div>
      </div>
    </section>

    <section class="section pb-0 md:pb-0">
      <div class="container-x">
        <SectionHeading :title="t('values.title')" />
        <ValuesBlock class="mt-6" />
      </div>
    </section>

    <CtaBlock />
  </div>
</template>
