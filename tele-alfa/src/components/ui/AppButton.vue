<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'

const props = defineProps({
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost | whatsapp
  to: { type: [String, Object], default: undefined },
  href: { type: String, default: undefined },
  arrow: Boolean,
})

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))

const variantClass = computed(
  () =>
    ({
      primary: 'h-11 px-5 bg-accent text-bg hover:bg-accent-600',
      secondary: 'h-11 px-5 border border-line text-fg hover:bg-panel-2',
      ghost: 'min-h-11 text-accent hover:underline',
      whatsapp: 'h-11 px-5 bg-whatsapp text-ink hover:brightness-95',
    })[props.variant],
)
</script>

<template>
  <component
    :is="tag"
    :to="to"
    :href="href"
    :type="tag === 'button' ? 'button' : undefined"
    class="group inline-flex items-center justify-center gap-2 rounded-md whitespace-nowrap text-[0.9375rem] font-semibold transition-[color,background-color,transform] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-70"
    :class="variantClass"
  >
    <slot />
    <ArrowRight v-if="arrow" class="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
  </component>
</template>
