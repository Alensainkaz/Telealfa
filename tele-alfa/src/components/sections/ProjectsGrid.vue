<script setup>
import ProjectCard from '../ui/ProjectCard.vue'
import { projects } from '../../content/projects.js'

// первый проект крупно слева, остальные справа столбиком
const list = projects.slice(0, 3)
</script>

<template>
  <ul class="grid gap-8 md:grid-cols-12 md:gap-6">
    <li v-for="(p, i) in list" :key="p.id" :class="i === 0 ? 'md:col-span-7 md:row-span-2' : 'md:col-span-5'">
      <ProjectCard :project="p" :ratio="i === 0 ? '4/3' : '16/9'" />
    </li>
  </ul>
</template>
