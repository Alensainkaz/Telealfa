<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { X } from '@lucide/vue'
import LeadForm from './LeadForm.vue'
import { useLeadModal } from '../../composables/useLeadModal.js'

const { t } = useI18n()
const route = useRoute()
const { isOpen, service, close } = useLeadModal()
const dialog = ref()

watch(isOpen, (open) => (open ? dialog.value.showModal() : dialog.value.close()))
watch(() => route.path, close)

const onBackdrop = (e) => e.target === dialog.value && close()
</script>

<template>
  <dialog ref="dialog" class="lead-dialog" aria-labelledby="lead-modal-title" @close="close" @click="onBackdrop">
    <div class="p-6 sm:p-8">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 id="lead-modal-title" class="t-h3">{{ t('form.title') }}</h2>
          <p class="t-small mt-1 text-muted">{{ t('form.lead') }}</p>
        </div>
        <button
          type="button"
          class="-mt-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded text-muted transition-colors duration-150 hover:text-fg"
          :aria-label="t('actions.close')"
          @click="close"
        >
          <X class="size-6" aria-hidden="true" />
        </button>
      </div>
      <LeadForm v-if="isOpen" :service="service" id-prefix="modal" class="mt-6" />
    </div>
  </dialog>
</template>
