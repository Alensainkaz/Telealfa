<script setup>
import { useI18n } from 'vue-i18n'
import HomeHero from '../components/sections/HomeHero.vue'
import ServicesGrid from '../components/sections/ServicesGrid.vue'
import PartnersBlock from '../components/sections/PartnersBlock.vue'
import ApproachTabs from '../components/sections/ApproachTabs.vue'
import FeaturedService from '../components/sections/FeaturedService.vue'
import ProjectsGrid from '../components/sections/ProjectsGrid.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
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

    <PartnersBlock />

    <section id="about" class="section">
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
  </div>
</template>
