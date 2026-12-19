/**
 * "Sepete uçuş" efekti: yemek eklenince küçük bir zeytin tanesi kartdan
 * görünür özet hedefine (masaüstünde özet paneli, mobilde alt çubuk) yay çizerek uçar.
 * Hareket kısıtlıysa hiçbir şey yapmaz.
 */
export function flyToSummary(from: DOMRect | { x: number, y: number }) {
  if (import.meta.server || prefersReducedMotion()) return
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-fly-target]'))
  const target = targets.find((t) => {
    const r = t.getBoundingClientRect()
    return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && getComputedStyle(t).visibility !== 'hidden'
  })
  if (!target) return
  const tr = target.getBoundingClientRect()
  const sx = 'width' in from ? from.left + from.width / 2 : from.x
  const sy = 'width' in from ? from.top + from.height / 2 : from.y
  const ex = tr.left + Math.min(tr.width / 2, 48)
  const ey = tr.top + Math.min(tr.height / 2, 32)
  const dot = document.createElement('span')
  dot.className = 'fly-dot'
  dot.setAttribute('aria-hidden', 'true')
  document.body.appendChild(dot)
  const dx = ex - sx
  const dy = ey - sy
  const lift = Math.min(-80, dy * 0.35 - 60)
  const anim = dot.animate([
    { transform: `translate(${sx}px, ${sy}px) scale(.4)`, opacity: 0 },
    { transform: `translate(${sx + dx * 0.25}px, ${sy + lift}px) scale(1.1)`, opacity: 1, offset: 0.3 },
    { transform: `translate(${sx + dx * 0.7}px, ${sy + dy * 0.5 + lift * 0.4}px) scale(.9)`, opacity: 1, offset: 0.7 },
    { transform: `translate(${ex}px, ${ey}px) scale(.3)`, opacity: 0.2 },
  ], { duration: 720, easing: 'cubic-bezier(.45,0,.25,1)' })
  anim.onfinish = () => {
    dot.remove()
    target.classList.remove('caught')
    void target.offsetWidth
    target.classList.add('caught')
  }
}
