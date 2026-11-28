<script setup>
import { RadioTower, Siren, Zap, HardHat, Fence, FileCheck2 } from '@lucide/vue'

const icons = { RadioTower, Siren, Zap, HardHat, Fence, FileCheck2 }
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <component :is="icons[name]" :stroke-width="1.75" aria-hidden="true" />
</template>
