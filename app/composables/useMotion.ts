/** Kullanıcı hareketi kısmayı seçtiyse true (yalnızca istemcide anlamlı). */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Sayıyı eski değerden yenisine yumuşakça sayar (easeOutCubic). */
export function useTween(source: () => number, duration = 450) {
  const display = ref(source())
  let raf = 0
  watch(source, (to) => {
    if (import.meta.server) return
    cancelAnimationFrame(raf)
    const from = display.value
    if (prefersReducedMotion() || from === to) { display.value = to; return }
    const t0 = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      display.value = from + (to - from) * (1 - Math.pow(1 - p, 3))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  })
  return display
}
