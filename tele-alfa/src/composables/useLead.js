import { ref } from 'vue'

// status: idle | sending | success | error
export function useLead() {
  const status = ref('idle')

  async function submit(payload) {
    status.value = 'sending'
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      status.value = res.ok ? 'success' : 'error'
    } catch {
      status.value = 'error'
    }
  }

  return { status, submit }
}
