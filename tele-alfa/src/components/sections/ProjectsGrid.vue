<script setup>
import { computed } from 'vue'
import ProjectCard from '../ui/ProjectCard.vue'
import { projects } from '../../content/projects.js'

// featured: первый проект крупно слева, два — справа столбиком, все с фото (главная)
const props = defineProps({ limit: { type: Number, default: 0 }, featured: Boolean })
const list = computed(() => (props.limit ? projects.slice(0, props.limit) : projects))
</script>

<template>
  <ul v-if="featured" class="grid gap-8 md:grid-cols-12 md:gap-6">
    <li v-for="(p, i) in list" :key="p.id" v-reveal :style="{ '--i': i }" :class="i === 0 ? 'md:col-span-7 md:row-span-2' : 'md:col-span-5'">
      <ProjectCard :project="p" tile :ratio="i === 0 ? '4/3' : '16/9'" />
    </li>
  </ul>
  <ul v-else class="grid gap-3">
    <li v-for="p in list" :key="p.id">
      <ProjectCard :project="p" />
    </li>
  </ul>
</template>
