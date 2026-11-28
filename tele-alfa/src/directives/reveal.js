// v-reveal="'rise' | 'clip'": одноразовое появление при прокрутке.
// Прячем только то, что ниже первого экрана и только после загрузки JS — без скрипта и в SSG-разметке всё видно.
let observer

function getObserver() {
  observer ||= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.dataset.revealState = 'shown'
        observer.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  return observer
}

export const vReveal = {
  mounted(el, { value }) {
    el.dataset.reveal = value || 'rise'
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.revealState = 'hidden'
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
