<script setup>
import { CircleAlert } from '@lucide/vue'

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  required: Boolean,
  optional: { type: String, default: '' },
})
</script>

<template>
  <div data-field>
    <label :for="id" class="t-small font-medium text-fg">
      {{ label }}<span v-if="required" class="text-accent" aria-hidden="true"> *</span>
      <span v-if="optional" class="text-muted"> ({{ optional }})</span>
    </label>
    <div class="relative mt-1.5">
      <slot />
    </div>
    <p v-if="error" :id="`${id}-error`" class="t-small mt-1.5 flex items-center gap-1.5 text-error">
      <CircleAlert class="size-4 shrink-0" aria-hidden="true" />
      {{ error }}
    </p>
  </div>
</template>
