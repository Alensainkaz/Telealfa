<script setup>
import { useI18n } from 'vue-i18n'
import HomeHero from '../components/sections/HomeHero.vue'
import ServicesGrid from '../components/sections/ServicesGrid.vue'
import StatsBlock from '../components/sections/StatsBlock.vue'
import PartnersBlock from '../components/sections/PartnersBlock.vue'
import ApproachTabs from '../components/sections/ApproachTabs.vue'
import FeaturedService from '../components/sections/FeaturedService.vue'
import CareersBlock from '../components/sections/CareersBlock.vue'
import StepsBlock from '../components/sections/StepsBlock.vue'
import ProjectsGrid from '../components/sections/ProjectsGrid.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import AppButton from '../components/ui/AppButton.vue'
import AppImage from '../components/ui/AppImage.vue'
import { photo } from '../content/photos.js'
import { useLocalePath } from '../composables/useLocalePath.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
const lp = useLocalePath()
usePageMeta(() => ({ title: t('meta.home.title'), description: t('meta.home.description') }))
</script>

<template>
  <div>
    <HomeHero />

    <section class="section">
      <div class="container-x">
        <SectionHeading :title="t('home.services.title')" :lead="t('home.services.lead')" />
        <ServicesGrid class="mt-6" />
        <FeaturedService class="mt-10" />
      </div>
    </section>

    <!-- Строка-утверждение, как у McCarthy («We've done one thing… Build») -->
    <section class="section pt-0 md:pt-0">
      <div class="container-x"><p class="t-h1 max-w-4xl">{{ t('home.statement') }}</p></div>
    </section>

    <section class="section pt-0 md:pt-0">
      <div class="container-x grid items-center gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <h2 class="t-h2">{{ t('home.intro.title') }}</h2>
          <p class="mt-3 text-muted">{{ t('home.intro.text') }}</p>
          <AppButton variant="ghost" arrow :to="lp('/about')" class="mt-2">{{ t('home.intro.more') }}</AppButton>
        </div>
        <AppImage v-reveal="'clip'" v-bind="photo('bs-roof-sun')" :label="t('about.history.photo')" ratio="4/3" />
      </div>
    </section>

    <StatsBlock />

    <PartnersBlock />

    <section class="section">
      <div class="container-x">
        <SectionHeading :title="t('about.approach.title')" />
        <ApproachTabs class="mt-6" />
      </div>
    </section>

    <section class="section pt-0 md:pt-0">
      <div class="container-x"><StepsBlock /></div>
    </section>

    <section class="section pt-0 md:pt-0">
      <div class="container-x">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading :title="t('home.projects.title')" :lead="t('home.projects.lead')" />
          <AppButton variant="ghost" arrow :to="lp('/projects')">{{ t('actions.allProjects') }}</AppButton>
        </div>
        <ProjectsGrid :limit="3" featured class="mt-6" />
      </div>
    </section>

    <section class="section pt-0 md:pt-0">
      <div class="container-x"><CareersBlock /></div>
    </section>

    <CtaBlock class="pt-0 md:pt-0" />
  </div>
</template>
