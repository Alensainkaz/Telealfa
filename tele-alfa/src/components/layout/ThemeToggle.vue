<script setup>
import { useI18n } from 'vue-i18n'
import { Moon, Sun } from '@lucide/vue'

const { t } = useI18n()

// Текущая тема живёт в <html data-theme>, её ставит скрипт в index.html до первой отрисовки
function toggle() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  window.applyTheme(theme)
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // хранилище запрещено: тема сменится только до перезагрузки
  }
}
</script>

<template>
  <button
    type="button"
    class="flex size-11 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-fg"
    :aria-label="t('actions.toggleTheme')"
    :title="t('actions.toggleTheme')"
    @click="toggle"
  >
    <Moon class="size-5 dark:hidden" :stroke-width="1.75" aria-hidden="true" />
    <Sun class="hidden size-5 dark:block" :stroke-width="1.75" aria-hidden="true" />
  </button>
</template>
