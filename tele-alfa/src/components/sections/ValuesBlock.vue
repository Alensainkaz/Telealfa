<script setup>
import { useI18n } from 'vue-i18n'

const { tm, rt } = useI18n()
</script>

<template>
  <ul class="grid gap-3 md:grid-cols-3">
    <li v-for="item in tm('values.items')" :key="rt(item.title)" class="panel p-5">
      <h3 class="t-h3">{{ rt(item.title) }}</h3>
      <p class="t-small mt-1 text-muted">{{ rt(item.text) }}</p>
    </li>
  </ul>
</template>
