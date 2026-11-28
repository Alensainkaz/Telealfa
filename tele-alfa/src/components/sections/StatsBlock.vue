<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { stats } from '../../content/stats.js'

const { t } = useI18n()
const root = ref()
let observer

// Счёт от нуля, когда полоса видна. В разметке и для скринридеров — сразу итоговое число.
function countUp(el) {
  const to = Number(el.dataset.count)
  const start = performance.now()
  const step = (now) => {
    const p = Math.min((now - start) / 1400, 1)
    el.textContent = Math.round(to * (1 - Math.pow(2, -10 * p)))
    if (p < 1) requestAnimationFrame(step)
    else el.textContent = to
  }
  requestAnimationFrame(step)
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const nums = [...root.value.querySelectorAll('[data-count]')]
  nums.forEach((el) => (el.textContent = '0'))
  observer = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      nums.forEach(countUp)
      observer.disconnect()
    },
    { rootMargin: '0px 0px -15% 0px' },
  )
  observer.observe(root.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<!-- Полоса цифр цветом акцента (по мотивам блока «snapshot» у Skanska) -->
<template>
  <section ref="root" class="bg-accent text-bg">
    <div class="container-x grid gap-8 py-12 md:grid-cols-12 md:py-16">
      <div class="md:col-span-4">
        <h2 class="t-h2">{{ t('home.snapshot.title') }}</h2>
        <p class="mt-2 font-medium opacity-80">{{ t('home.snapshot.lead') }}</p>
      </div>
      <dl class="grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-8 md:col-start-6">
        <div v-for="(s, i) in stats" :key="s.key" v-reveal :style="{ '--i': i }" class="border-t-2 border-bg/80 pt-3">
          <dd class="font-display text-[2.5rem] leading-none font-extrabold tracking-tight tabular-nums md:text-5xl">
            <template v-if="s.text">{{ s.text }}</template>
            <template v-else>
              <span class="sr-only">{{ s.value }}{{ s.suffix }}</span>
              <span aria-hidden="true"><span :data-count="s.value">{{ s.value }}</span>{{ s.suffix }}</span>
            </template>
          </dd>
          <dt class="t-small mt-2 font-medium">{{ t(`stats.${s.key}`) }}</dt>
        </div>
      </dl>
    </div>
  </section>
</template>
