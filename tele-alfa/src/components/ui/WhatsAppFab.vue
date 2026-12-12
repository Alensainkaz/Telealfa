<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { MessageCircle } from '@lucide/vue'
import { contacts } from '../../content/contacts.js'

const { t } = useI18n()
const visible = ref(false)
let frame = 0

// Показываем после первого экрана, прячем, когда в зоне видимости форма или футер ([data-hide-fab])
function update() {
  frame = 0
  const h = window.innerHeight
  const covered = [...document.querySelectorAll('[data-hide-fab]')].some((el) => {
    const r = el.getBoundingClientRect()
    return r.top < h && r.bottom > 0
  })
  visible.value = window.scrollY > h && !covered
}
const onScroll = () => (frame ||= requestAnimationFrame(update))

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <a
    :href="contacts.whatsappHref"
    target="_blank"
    rel="noopener"
    :aria-label="t('actions.writeWhatsapp')"
    :tabindex="visible ? undefined : -1"
    :aria-hidden="visible ? undefined : 'true'"
    class="fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-lg transition duration-300 ease-out lg:hidden"
    :class="visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'"
  >
    <MessageCircle class="size-7" :stroke-width="1.75" aria-hidden="true" />
  </a>
</template>
