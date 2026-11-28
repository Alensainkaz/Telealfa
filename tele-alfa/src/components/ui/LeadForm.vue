<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, ChevronDown, CircleAlert, CircleCheck, MessageCircle } from '@lucide/vue'
import AppButton from './AppButton.vue'
import FormField from './FormField.vue'
import { services } from '../../content/services.js'
import { contacts } from '../../content/contacts.js'
import { formatPhone, isPhoneComplete } from '../../utils/phone.js'
import { useLead } from '../../composables/useLead.js'
import { useLocalePath } from '../../composables/useLocalePath.js'

const props = defineProps({
  service: { type: String, default: '' },
  idPrefix: { type: String, default: 'lead' },
})
const { t, locale } = useI18n()
const lp = useLocalePath()
const { status, submit } = useLead()

const form = reactive({ name: '', phone: '', company: '', service: props.service, message: '', consent: false, website: '' })
const errors = reactive({ name: '', phone: '', service: '', consent: '' })
watch(() => props.service, (v) => (form.service = v))

const id = (name) => `${props.idPrefix}-${name}`
const describedBy = (name) => (errors[name] ? `${id(name)}-error` : undefined)
const root = ref()

const serviceLabel = computed(() =>
  form.service === 'other' ? t('form.serviceOther') : form.service ? t(`services.items.${form.service}.title`) : '',
)

const waLink = computed(() => {
  const line = (key, value) => value && `${t(`form.${key}`)}: ${value}`
  const text = [
    t('form.waIntro'),
    line('name', form.name),
    line('phone', form.phone),
    line('company', form.company),
    line('service', serviceLabel.value),
    line('message', form.message),
  ].filter(Boolean)
  return `${contacts.whatsappHref}?text=${encodeURIComponent(text.join('\n'))}`
})

function onPhoneInput(e) {
  form.phone = formatPhone(e.target.value)
  e.target.value = form.phone
}

function validate() {
  errors.name = form.name.trim() ? '' : t('form.errors.name')
  errors.phone = isPhoneComplete(form.phone) ? '' : t('form.errors.phone')
  errors.service = form.service ? '' : t('form.errors.service')
  errors.consent = form.consent ? '' : t('form.errors.consent')
  return !Object.values(errors).some(Boolean)
}

async function onSubmit() {
  if (!validate()) {
    await nextTick()
    const invalid = root.value.querySelectorAll('[aria-invalid="true"]')
    invalid[0]?.focus()
    return
  }
  await submit({ ...form, service: serviceLabel.value, locale: locale.value })
}
</script>

<template>
  <div ref="root" data-hide-fab>
    <Transition name="swap" mode="out-in">
      <div v-if="status === 'success'" key="ok" role="status" class="py-8 text-center">
        <CircleCheck class="mx-auto size-12 text-success" :stroke-width="1.75" aria-hidden="true" />
        <h3 class="t-h3 mt-4">{{ t('form.successTitle') }}</h3>
        <p class="mt-2 text-muted">{{ t('form.successText') }}</p>
      </div>

      <form v-else key="form" class="grid gap-5" novalidate @submit.prevent="onSubmit">
        <div v-if="status === 'error'" role="alert" class="rounded-md border border-error bg-error/10 p-4">
          <p class="flex items-center gap-2 font-semibold text-error">
            <CircleAlert class="size-5 shrink-0" aria-hidden="true" />{{ t('form.errorTitle') }}
          </p>
          <p class="t-small mt-1">{{ t('form.errorText') }}</p>
          <AppButton variant="whatsapp" :href="waLink" target="_blank" rel="noopener" class="mt-4 w-full sm:w-auto">
            <MessageCircle class="size-5" aria-hidden="true" />{{ t('actions.sendWhatsapp') }}
          </AppButton>
        </div>

        <FormField :id="id('name')" :label="t('form.name')" :error="errors.name" required>
          <input :id="id('name')" v-model="form.name" class="field-input" autocomplete="name" maxlength="100"
            required :aria-invalid="!!errors.name" :aria-describedby="describedBy('name')" />
        </FormField>

        <FormField :id="id('phone')" :label="t('form.phone')" :error="errors.phone" required>
          <input :id="id('phone')" :value="form.phone" class="field-input" type="tel" inputmode="tel"
            autocomplete="tel" placeholder="+7 (___) ___-__-__" required :aria-invalid="!!errors.phone"
            :aria-describedby="describedBy('phone')" @input="onPhoneInput" />
        </FormField>

        <FormField :id="id('company')" :label="t('form.company')" :optional="t('form.optional')">
          <input :id="id('company')" v-model="form.company" class="field-input" autocomplete="organization" maxlength="150" />
        </FormField>

        <FormField :id="id('service')" :label="t('form.service')" :error="errors.service" required>
          <select :id="id('service')" v-model="form.service" class="field-input appearance-none pr-12" required
            :aria-invalid="!!errors.service" :aria-describedby="describedBy('service')">
            <option value="" disabled>{{ t('form.servicePlaceholder') }}</option>
            <option v-for="s in services" :key="s.slug" :value="s.slug">{{ t(`services.items.${s.slug}.title`) }}</option>
            <option value="other">{{ t('form.serviceOther') }}</option>
          </select>
          <ChevronDown class="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
        </FormField>

        <FormField :id="id('message')" :label="t('form.message')" :optional="t('form.optional')">
          <textarea :id="id('message')" v-model="form.message" class="field-input h-auto min-h-28 py-3" rows="4" maxlength="2000" />
        </FormField>

        <div data-field>
          <label class="flex cursor-pointer items-start gap-3">
            <span class="relative mt-0.5 flex size-5 shrink-0">
              <input v-model="form.consent" type="checkbox" required :aria-invalid="!!errors.consent"
                :aria-describedby="describedBy('consent')"
                class="peer size-5 cursor-pointer appearance-none rounded border border-dim bg-bg checked:border-accent checked:bg-accent aria-invalid:border-error" />
              <Check class="pointer-events-none absolute inset-0.5 hidden size-4 text-bg peer-checked:block" :stroke-width="3" aria-hidden="true" />
            </span>
            <span class="t-small">{{ t('form.consent') }}<span class="text-accent" aria-hidden="true"> *</span></span>
          </label>
          <RouterLink :to="lp('/privacy')" class="t-small mt-1 ml-8 inline-block text-accent underline">
            {{ t('form.consentLink') }}
          </RouterLink>
          <p v-if="errors.consent" :id="`${id('consent')}-error`" class="t-small mt-1.5 flex items-center gap-1.5 text-error">
            <CircleAlert class="size-4 shrink-0" aria-hidden="true" />{{ errors.consent }}
          </p>
        </div>

        <div class="absolute -left-[9999px]" aria-hidden="true">
          <label :for="id('website')">{{ t('form.honeypot') }}</label>
          <input :id="id('website')" v-model="form.website" name="website" tabindex="-1" autocomplete="off" />
        </div>

        <AppButton type="submit" class="w-full sm:w-auto sm:justify-self-start" :disabled="status === 'sending'">
          {{ status === 'sending' ? t('form.sending') : t('form.submit') }}
        </AppButton>
      </form>
    </Transition>
  </div>
</template>

<style scoped>
.swap-leave-active {
  transition: opacity 200ms var(--ease-in-out);
}
.swap-enter-active {
  transition:
    opacity 400ms var(--ease-out),
    transform 400ms var(--ease-out);
}
.swap-leave-to,
.swap-enter-from {
  opacity: 0;
}
.swap-enter-from {
  transform: translateY(16px);
}
</style>
