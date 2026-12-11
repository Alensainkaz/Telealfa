<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppImage from '../ui/AppImage.vue'
import { photo } from '../../content/photos.js'

const tabPhotos = ['roof-pole-city', 'tower-container', 'cabinet-open', 'trench-worker']

// Вкладки «Как мы работаем» (по мотивам блока «Our Culture» у Turner): список слева, содержимое справа
const { t, tm, rt } = useI18n()
const active = ref(0)
const tabs = ref([])
// Жёлтая подсветка переезжает к выбранной вкладке (transform), а не перекрашивает кнопки по отдельности
const indicator = ref({ transform: 'translateY(0)', height: '0px' })
const ready = ref(false) // до загрузки JS активную вкладку красит сама кнопка
function place() {
  const el = tabs.value[active.value]
  if (el) indicator.value = { transform: `translateY(${el.offsetTop}px)`, height: `${el.offsetHeight}px` }
}
onMounted(() => {
  place()
  ready.value = true
  addEventListener('resize', place)
})
onUnmounted(() => removeEventListener('resize', place))
watch(active, () => nextTick(place))

function onKey(e, i) {
  const n = tm('about.approach.items').length
  const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key]
  if (next === undefined) return
  e.preventDefault()
  active.value = (next + n) % n
  tabs.value[active.value]?.focus()
}
</script>

<template>
  <div class="grid gap-4 md:grid-cols-12 md:gap-6">
    <div role="tablist" :aria-label="t('about.approach.tabsLabel')" aria-orientation="vertical" class="panel relative flex flex-col p-2 md:col-span-4">
      <span
        v-show="ready"
        class="tab-indicator pointer-events-none absolute inset-x-2 top-0 rounded-md bg-accent"
        :style="indicator"
        aria-hidden="true"
      />
      <button
        v-for="(item, i) in tm('about.approach.items')"
        :id="`approach-tab-${i}`"
        :key="i"
        ref="tabs"
        type="button"
        role="tab"
        :aria-selected="active === i"
        :aria-controls="`approach-panel-${i}`"
        :tabindex="active === i ? 0 : -1"
        class="relative flex min-h-12 items-center gap-3 rounded-md px-3 py-2.5 text-left font-semibold transition-colors duration-200"
        :class="active === i ? ['text-bg', !ready && 'bg-accent'] : 'text-muted hover:text-fg'"
        @click="active = i"
        @keydown="onKey($event, i)"
      >
        <span class="w-5 shrink-0 text-sm tabular-nums opacity-70">{{ i + 1 }}</span>{{ rt(item.title) }}
      </button>
    </div>
    <template v-for="(item, i) in tm('about.approach.items')" :key="i">
      <div
        v-show="active === i"
        :id="`approach-panel-${i}`"
        role="tabpanel"
        :aria-labelledby="`approach-tab-${i}`"
        tabindex="0"
        class="tab-panel panel grid gap-5 p-5 sm:grid-cols-2 sm:p-6 md:col-span-8"
      >
        <div>
          <h3 class="t-h2">{{ rt(item.title) }}</h3>
          <p class="mt-3 text-muted">{{ rt(item.text) }}</p>
        </div>
        <AppImage v-bind="photo(tabPhotos[i])" :label="t('projects.photo', { title: rt(item.title) })" ratio="4/3" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.tab-indicator {
  transition: transform 250ms var(--ease-in-out);
}
</style>
