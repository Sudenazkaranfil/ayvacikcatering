/**
 * Hareket direktifleri.
 *  v-reveal  → görünür alana girince "in" sınıfı ekler (bir kez).
 *  v-glow    → imleç konumunu --mx/--my olarak yazar (kartlardaki sıcak ışık).
 * Sunucuda hiçbir şey yapmaz; JS yoksa içerik zaten görünür kalır (bkz. main.css .js kapısı).
 */
import type { Directive } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  const getIO = () => {
    if (io || typeof IntersectionObserver === 'undefined') return io
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          ;(e.target as HTMLElement).dataset.revealed = '1'
          e.target.classList.add('in')
          io!.unobserve(e.target)
        }
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 })
    return io
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (binding.value) el.style.setProperty('--d', binding.value + 'ms')
      const obs = getIO()
      if (obs) obs.observe(el)
      else { el.dataset.revealed = '1'; el.classList.add('in') }
    },
    // :class bağlaması olan öğelerde Vue yeniden çizerken "in" sınıfını silmesin
    updated(el) { if (el.dataset.revealed) el.classList.add('in') },
    unmounted(el) { io?.unobserve(el) },
  }

  const glow: Directive<HTMLElement> = {
    getSSRProps: () => ({}),
    mounted(el) {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px')
        el.style.setProperty('--my', (e.clientY - r.top) + 'px')
      }
      el.addEventListener('pointermove', onMove, { passive: true })
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
  nuxtApp.vueApp.directive('glow', glow)
})
