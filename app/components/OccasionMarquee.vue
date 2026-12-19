<script setup lang="ts">
/* Hazırladığımız davetler — eski sitedeki etkinlik türleri ve paket hedef kitleleri */
const ROW_A = ['Gün buluşmaları', 'Kahvaltı & brunch', 'Doğum günü', 'Baby shower', 'Ev toplantıları']
const ROW_B = ['Kız isteme', 'Söz & nişan', 'Akşam daveti', 'Aile sofraları', 'Kutlama masaları']
</script>

<template>
  <section class="marquee" aria-label="Hazırladığımız davetler">
    <p class="sr-only">Hazırladığımız davetler: {{ [...ROW_A, ...ROW_B].join(', ') }}.</p>
    <div class="track" aria-hidden="true">
      <div class="row">
        <span v-for="n in 2" :key="n" class="group">
          <template v-for="w in ROW_A" :key="w"><span class="word">{{ w }}</span><OliveBranch class="sep" /></template>
        </span>
      </div>
      <div class="row row-b">
        <span v-for="n in 2" :key="n" class="group">
          <template v-for="w in ROW_B" :key="w"><span class="word outline">{{ w }}</span><span class="star">✦</span></template>
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee { position: relative; overflow: hidden; padding: 40px 0; border-block: 1px solid var(--color-line); background: var(--color-kaymak); }
.marquee::before, .marquee::after { content: ""; position: absolute; top: 0; bottom: 0; z-index: 1; width: 64px; pointer-events: none; }
.marquee::before { left: 0; background: linear-gradient(90deg, var(--color-kaymak), transparent); }
.marquee::after { right: 0; background: linear-gradient(-90deg, var(--color-kaymak), transparent); }
.track { display: grid; gap: 8px; transform: rotate(-1.5deg); }
.row { display: flex; width: max-content; }
.group { display: flex; align-items: center; flex: none; }
.word { padding: 0 24px; font: italic 500 40px/1.15 var(--font-display); letter-spacing: -.02em; color: var(--color-zeytin-700); white-space: nowrap; }
@media (min-width: 768px) { .word { font-size: 64px; padding: 0 32px; } }
.outline { font-style: normal; font-weight: 400; color: var(--color-kiremit-600); }
.sep { width: 44px; height: 44px; flex: none; color: var(--color-kiremit-600); }
.star { flex: none; font-size: 20px; color: var(--color-zeytin-600); }

@keyframes scroll-x { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: no-preference) {
  .row { animation: scroll-x 48s linear infinite; }
  .row-b { animation-duration: 56s; animation-direction: reverse; }
  .marquee:hover .row { animation-play-state: paused; }
}
@media (prefers-reduced-motion: reduce) {
  .row { flex-wrap: wrap; width: auto; justify-content: center; }
  .group + .group { display: none; }
  .group { flex-wrap: wrap; justify-content: center; }
}
</style>
