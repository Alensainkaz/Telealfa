<script setup>
import { useI18n } from 'vue-i18n'
import { Mail, MapPin, MessageCircle, Phone } from '@lucide/vue'
import PageHero from '../components/sections/PageHero.vue'
import CtaBlock from '../components/sections/CtaBlock.vue'
import LeadForm from '../components/ui/LeadForm.vue'
import { contacts } from '../content/contacts.js'
import { usePageMeta } from '../composables/usePageMeta.js'

const { t } = useI18n()
usePageMeta(() => ({ title: t('meta.contacts.title'), description: t('meta.contacts.description') }))

const items = [
  { icon: Phone, label: 'contacts.phone', text: contacts.phone, href: contacts.phoneHref, big: true },
  { icon: MessageCircle, label: 'contacts.whatsapp', text: contacts.phone, href: contacts.whatsappHref, external: true },
  { icon: Mail, label: 'contacts.email', text: contacts.email, href: contacts.emailHref },
]
</script>

<template>
  <div>
    <PageHero :title="t('contacts.title')" :lead="t('contacts.lead')" :crumbs="[{ label: t('nav.contacts') }]" />

    <section class="section">
      <div class="container-x grid gap-8 lg:grid-cols-12">
        <ul class="panel grid content-start gap-6 p-6 lg:col-span-5">
          <li v-for="item in items" :key="item.label" class="flex gap-4">
            <component :is="item.icon" class="mt-1 size-6 shrink-0 text-accent" :stroke-width="1.75" aria-hidden="true" />
            <div>
              <p class="t-small text-muted">{{ t(item.label) }}</p>
              <a
                :href="item.href"
                :target="item.external ? '_blank' : undefined"
                :rel="item.external ? 'noopener' : undefined"
                class="t-h3 mt-0.5 inline-block hover:text-accent"
              >
                {{ item.text }}
              </a>
            </div>
          </li>
          <li class="flex gap-4">
            <MapPin class="mt-0.5 size-6 shrink-0 text-accent" :stroke-width="1.75" aria-hidden="true" />
            <p class="text-muted">{{ t('contacts.city') }}</p>
          </li>
        </ul>

        <div class="panel p-6 sm:p-8 lg:col-span-7">
          <h2 class="t-h3">{{ t('contacts.formTitle') }}</h2>
          <p class="t-small mt-1 text-muted">{{ t('form.lead') }}</p>
          <LeadForm id-prefix="contacts" class="mt-6" />
        </div>
      </div>
    </section>

    <CtaBlock />
  </div>
</template>
