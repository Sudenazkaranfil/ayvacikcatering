<script setup lang="ts">
/**
 * Zeytin dalı çizimi — markanın Ege imzası.
 *  variant="mark": küçük amblem (logo, ayraç)
 *  variant="long": uzun, kıvrımlı dal; yapraklar eğri boyunca hesaplanır
 * Her yol pathLength="1" taşır; .draw-on.in ile "elle çiziliyor" gibi belirir.
 */
const props = withDefaults(defineProps<{ variant?: 'mark' | 'long', leaves?: number }>(), { variant: 'mark', leaves: 9 })

interface Leaf { x: number, y: number, a: number, s: number, i: number }
const longBranch = computed(() => {
  // Kübik Bezier gövde
  const P = [[8, 104], [90, 112], [190, 70], [312, 14]] as const
  const pt = (t: number) => {
    const u = 1 - t
    const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0]
    const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]
    const dx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
    const dy = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
    return { x, y, ang: Math.atan2(dy, dx) * 180 / Math.PI }
  }
  const leaves: Leaf[] = []
  const n = props.leaves
  for (let k = 0; k < n; k++) {
    const t = 0.14 + (k / (n - 1)) * 0.8
    const p = pt(t)
    const side = k % 2 === 0 ? -1 : 1
    leaves.push({ x: +p.x.toFixed(1), y: +p.y.toFixed(1), a: +(p.ang + side * 42).toFixed(1), s: +(1.15 - t * 0.45).toFixed(2), i: k })
  }
  const tip = pt(1)
  const olives = [0.3, 0.58, 0.82].map((t, i) => {
    const p = pt(t)
    return { x: +(p.x + (i % 2 ? 6 : -4)).toFixed(1), y: +(p.y + 10).toFixed(1), a: +(p.ang + 20).toFixed(1) }
  })
  return { d: `M${P[0].join(' ')} C${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')}`, leaves, olives, tip }
})
</script>

<template>
  <svg
    v-if="variant === 'mark'" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.6"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"
  >
    <path pathLength="1" d="M16 66 Q38 42 64 16" />
    <path pathLength="1" d="M26 55 Q17 44 24 35 Q33 43 26 55 Z" style="--i:1" />
    <path pathLength="1" d="M35 46 Q46 53 54 44 Q43 37 35 46 Z" style="--i:2" />
    <path pathLength="1" d="M44 37 Q34 25 42 17 Q51 26 44 37 Z" style="--i:3" />
    <path pathLength="1" d="M53 28 Q64 34 71 25 Q61 19 53 28 Z" style="--i:4" />
    <ellipse pathLength="1" cx="32" cy="57" rx="3.2" ry="4.4" transform="rotate(-24 32 57)" style="--i:5" />
    <ellipse pathLength="1" cx="52" cy="37" rx="3" ry="4.2" transform="rotate(20 52 37)" style="--i:6" />
  </svg>
  <svg
    v-else viewBox="0 0 320 124" fill="none" stroke="currentColor" stroke-width="1.4"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"
  >
    <path pathLength="1" :d="longBranch.d" />
    <g v-for="l in longBranch.leaves" :key="l.i" :transform="`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`">
      <path pathLength="1" d="M0 0 Q10 -8 26 0 Q10 8 0 0 Z M3 0 H20" :style="`--i:${l.i + 1}`" />
    </g>
    <ellipse
      v-for="(o, i) in longBranch.olives" :key="'o' + i" pathLength="1" :cx="o.x" :cy="o.y" rx="4" ry="5.6"
      :transform="`rotate(${o.a} ${o.x} ${o.y})`" :style="`--i:${i + 6}`"
    />
  </svg>
</template>
