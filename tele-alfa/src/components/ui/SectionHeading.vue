<script setup>
defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <div class="max-w-2xl">
    <h2 class="t-h2">{{ title }}</h2>
    <p v-if="lead" class="mt-2 text-muted">{{ lead }}</p>
  </div>
</template>
