<script setup>
import { Image as ImageIcon } from '@lucide/vue'

// Все изображения сайта идут через этот компонент. Пока нет src — рисуется плейсхолдер с подписью.
// TODO(real-data): передать src/width/height, когда появятся фото (WebP/AVIF)
defineProps({
  label: { type: String, required: true },
  ratio: { type: String, default: '4/3' },
  src: { type: String, default: '' },
  width: { type: [Number, String], default: undefined },
  height: { type: [Number, String], default: undefined },
  eager: Boolean,
  compact: Boolean,
})
</script>

<template>
  <div class="relative overflow-hidden rounded-md bg-placeholder" :style="ratio ? { aspectRatio: ratio } : null">
    <img
      v-if="src"
      :src="src"
      :alt="label"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="size-full object-cover"
    />
    <div
      v-else
      role="img"
      :aria-label="label"
      class="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-muted"
    >
      <ImageIcon :class="compact ? 'size-5' : 'size-7'" :stroke-width="1.75" aria-hidden="true" />
      <span v-if="!compact" class="t-small" aria-hidden="true">{{ label }}</span>
    </div>
  </div>
</template>
