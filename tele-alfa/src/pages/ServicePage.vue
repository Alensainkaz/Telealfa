<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Check } from '@lucide/vue'
import PageHero from '../components/sections/PageHero.vue'
import ServicesGrid from '../components/sections/ServicesGrid.vue'
import StepsBlock from '../components/sections/StepsBlock.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import ServiceIcon from '../components/ui/ServiceIcon.vue'
import NotFoundPage from './NotFoundPage.vue'
import { services } from '../content/services.js'
import { useLocalePath } from '../composables/useLocalePath.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t, tm, rt } = useI18n()
const lp = useLocalePath()
const route = useRoute()
const service = services.find((s) => s.slug === route.params.slug)
const key = (k) => `services.items.${service?.slug}.${k}`
const crumbs = computed(() => [{ label: t('nav.services'), to: lp('/services') }, { label: t(key('title')) }])

if (service) {
  usePageMeta(() => ({ title: t('meta.service', { service: t(key('title')) }), description: t(key('short')) }))
}
</script>

<template>
  <NotFoundPage v-if="!service" />
  <div v-else>
    <PageHero :title="t(key('title'))" :lead="t(key('lead'))" :crumbs="crumbs">
      <template #icon>
        <span class="hidden text-accent sm:block">
          <ServiceIcon :name="service.icon" class="size-9" />
        </span>
      </template>
    </PageHero>

    <section class="section">
      <div class="container-x grid gap-8 md:grid-cols-2">
        <p class="text-muted">{{ t(key('description')) }}</p>
        <div class="panel p-5 sm:p-6">
          <h2 class="t-h3">{{ t('services.includes') }}</h2>
          <ul class="t-small mt-4 grid gap-3">
            <li v-for="(item, i) in tm(key('includes'))" :key="i" class="flex gap-3">
              <span class="mt-1 flex size-5 shrink-0 items-center justify-center text-accent">
                <Check class="size-4" :stroke-width="2.5" aria-hidden="true" />
              </span>
              {{ rt(item) }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x"><StepsBlock /></div>
    </section>

    <section class="section">
      <div class="container-x">
        <SectionHeading :title="t('services.other')" />
        <ServicesGrid :exclude="service.slug" :limit="3" class="mt-6" />
      </div>
    </section>

    <CtaBlock :service="service.slug" />
  </div>
</template>
