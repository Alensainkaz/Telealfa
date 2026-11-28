import { ref } from 'vue'

const isOpen = ref(false)
const service = ref('')

export function useLeadModal() {
  return {
    isOpen,
    service,
    open: (slug = '') => {
      service.value = slug
      isOpen.value = true
    },
    close: () => {
      isOpen.value = false
    },
  }
}
