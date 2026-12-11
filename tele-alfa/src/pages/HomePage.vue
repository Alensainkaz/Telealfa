<script setup>
import { useI18n } from 'vue-i18n'
import HomeHero from '../components/sections/HomeHero.vue'
import ServicesGrid from '../components/sections/ServicesGrid.vue'
import PartnersBlock from '../components/sections/PartnersBlock.vue'
import ApproachTabs from '../components/sections/ApproachTabs.vue'
import FeaturedService from '../components/sections/FeaturedService.vue'
import ProjectsGrid from '../components/sections/ProjectsGrid.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import AppImage from '../components/ui/AppImage.vue'
import { photo } from '../content/photos.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
usePageMeta(() => ({ title: t('meta.home.title'), description: t('meta.home.description') }))
</script>

<template>
  <div>
    <HomeHero />

    <section id="services" class="section">
      <div class="container-x">
        <SectionHeading :title="t('home.services.title')" :lead="t('home.services.lead')" />
        <ServicesGrid class="mt-6" />
        <FeaturedService class="mt-10" />
      </div>
    </section>

    <section id="about" class="section pt-0 md:pt-0">
      <div class="container-x grid items-center gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <h2 class="t-h2">{{ t('home.intro.title') }}</h2>
          <p class="mt-3 text-muted">{{ t('home.intro.text') }}</p>
        </div>
        <AppImage v-bind="photo('crane-lift')" :label="t('about.history.photo')" ratio="4/3" />
      </div>
    </section>

    <PartnersBlock />

    <section class="section">
      <div class="container-x">
        <SectionHeading :title="t('about.approach.title')" />
        <ApproachTabs class="mt-6" />
      </div>
    </section>

    <section id="projects" class="section pt-0 md:pt-0">
      <div class="container-x">
        <SectionHeading :title="t('home.projects.title')" :lead="t('home.projects.lead')" />
        <ProjectsGrid class="mt-6" />
      </div>
    </section>

    <CtaBlock class="pt-0 md:pt-0" />
  </div>
</template>
