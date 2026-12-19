<script setup lang="ts">
import { SITE } from '~/data/site'

/* Paket içerikleri ve fiyatlar eski siteden birebir alınmıştır */
const PACKAGES = [
  {
    icon: 'package', for: 'Ev toplantıları · Gün buluşmaları', title: 'Gün tabağı', price: 300,
    desc: 'Her misafir için özenle kutulanmış, servis kolaylığı sağlayan porsiyonluk ev yapımı tabak.',
    items: ['Zeytinyağlı yaprak sarma', 'Gül böreği ya da rulo börek', 'Günün zeytinyağlısı veya mezesi', 'Kurabiye çeşitleri veya gün tatlısı'],
    meta: 'En az 10 kişi · Kutulu sunum',
  },
  {
    icon: 'cake', for: 'Doğum günü · Baby shower', title: 'Kutlama masası', price: 385, featured: true,
    desc: 'Canlı, ferah ve masa düzenine yakışan, hem göze hem damağa hitap eden ikram sofrası.',
    items: ['İki çeşit ev yapımı tuzlu', 'Üç çeşit mini tatlı', 'Bir çeşit taze salata', 'Her sipariş davetinize özel, taze hazırlanır'],
    meta: 'En az 10 kişi · Masaya hazır',
  },
  {
    icon: 'utensils', for: 'Kız isteme · Nişan davetleri', title: 'Aile sofrası', price: 475,
    desc: 'Aile büyüklerini mahcup etmeyecek, uzun sohbetli akşamlar için eksiksiz Ege sofrası.',
    items: ['Zeytinyağlı sarma', 'Bir çeşit çorba', 'Bir çeşit ev yemeği', 'Soğuk mezeler', 'El yapımı börekler', 'İki çeşit ev yapımı tatlı'],
    meta: 'En az 10 kişi · Özenli sunum',
  },
]

/* Fiyat, kart görünür olunca 0'dan sayarak gelir (yalnızca görsel; değer değişmez) */
const shown = reactive(PACKAGES.map(p => p.price))
const grid = ref<HTMLElement | null>(null)
onMounted(() => {
  if (prefersReducedMotion() || !grid.value) return
  PACKAGES.forEach((_, i) => { shown[i] = 0 })
  const io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    io.disconnect()
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0 - 250) / 1100)
      const k = p <= 0 ? 0 : 1 - Math.pow(1 - p, 4)
      PACKAGES.forEach((pk, i) => { shown[i] = Math.round(pk.price * k) })
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.25 })
  io.observe(grid.value)
})
</script>

<template>
  <section id="paketler" class="section" aria-labelledby="paketler-title">
    <div class="container-x">
      <div class="section-head">
        <div v-reveal class="reveal-lines">
          <p class="eyebrow">Kişi başı fiyatlar · En az 10 kişi</p>
          <h2 id="paketler-title" class="display-lg">
            <span class="line"><span style="--i:0">Davetinize göre</span></span>
            <span class="line"><span style="--i:1"><em>üç özenli</em> paket</span></span>
          </h2>
        </div>
        <p v-reveal="120" class="lead reveal">
          Kişi başı başlangıç fiyatlarımızdır. Dilerseniz menü oluşturucuda yemekleri tek tek seçip
          sofranızın fiyatını anında görebilirsiniz.
        </p>
      </div>

      <p v-reveal class="promo reveal">
        <span class="promo-tag"><i aria-hidden="true" />Açılış fiyatları</span>
        <span>Yeni açıldığımız için fiyatlarımız <strong>{{ SITE.priceValidUntil }}'ye kadar</strong> açılışa özeldir. Bu tarihten sonra güncellenecektir.</span>
      </p>

      <div ref="grid" class="packages">
        <article
          v-for="(p, i) in PACKAGES" :key="p.title" v-reveal="i * 120" v-glow
          class="pkg glow reveal" :class="{ featured: p.featured }"
        >
          <div class="pkg-top">
            <span class="pkg-icon"><AppIcon :name="p.icon" :size="22" /></span>
            <span v-if="p.featured" class="pkg-badge">Kutlamalar için</span>
          </div>
          <p class="pkg-for">{{ p.for }}</p>
          <h3 class="pkg-title">{{ p.title }}</h3>
          <p class="pkg-desc">{{ p.desc }}</p>
          <p class="pkg-price-row">
            <span class="pkg-price num"><span class="sr-only">{{ p.price }} TL'den</span><span aria-hidden="true">{{ shown[i] }} TL'den</span></span>
            <span class="pkg-unit">/ kişi başı</span>
          </p>
          <ul class="pkg-list">
            <li v-for="(it, j) in p.items" :key="it" :style="`--j:${j}`">{{ it }}</li>
          </ul>
          <p class="pkg-meta">{{ p.meta }}</p>
          <a href="#kendi-menun" class="btn btn-block" :class="p.featured ? 'btn-light' : 'btn-primary'">
            Menüden düzenle<AppIcon name="arrow" class="icon-arrow" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.promo { position: relative; overflow: hidden; margin-top: 40px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; padding: 16px 24px; border-radius: var(--radius-md); background: var(--color-kiremit-100); font-size: 15px; line-height: 24px; }
.promo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .65) 50%, transparent 70%); transform: translateX(-100%); pointer-events: none; }
.promo-tag { display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 12px; border-radius: 999px; background: var(--color-kiremit-600); color: #fff; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.promo-tag i { width: 6px; height: 6px; border-radius: 50%; background: #FFE1CC; }

.packages { margin-top: 32px; display: grid; gap: 24px; }
@media (min-width: 900px) { .packages { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch; } }
.pkg { position: relative; display: flex; flex-direction: column; background: var(--color-kaymak); border: 1px solid var(--color-line); border-radius: var(--radius-lg); padding: 32px; transition: transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out), border-color var(--dur-2); }
.pkg:hover { transform: translateY(-8px); box-shadow: var(--shadow-3); border-color: var(--color-line-strong); }
.pkg.featured { background: var(--color-zeytin-700); color: #F4EFE4; border-color: var(--color-zeytin-700); box-shadow: var(--shadow-2); }
@media (min-width: 900px) { .pkg.featured { margin-block: -16px; padding-block: 48px; } }
.pkg.featured::after { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgb(242 203 174 / .2), transparent 60%); }
/* öne çıkan kartta dönen ince ışık halkası */
.pkg.featured::before { content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: conic-gradient(from var(--ang, 0deg), transparent 0 70%, rgb(242 203 174 / .9) 85%, transparent 100%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }
.pkg-top { display: flex; align-items: center; justify-content: space-between; }
.pkg-icon { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--color-zeytin-100); color: var(--color-zeytin-700); transition: transform var(--dur-3) var(--ease-spring); }
.pkg:hover .pkg-icon { transform: rotate(-12deg) scale(1.08); }
.featured .pkg-icon { background: rgb(255 252 246 / .12); color: #F4EFE4; }
.pkg-badge { height: 28px; padding: 0 12px; display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid rgb(244 239 228 / .3); color: #F4EFE4; font-size: 12px; font-weight: 600; }
.pkg-for { margin-top: 24px; font-size: 13px; line-height: 16px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--color-kiremit-700); }
.featured .pkg-for { color: var(--color-seftali); }
.pkg-title { margin-top: 8px; font: 500 32px/36px var(--font-display); letter-spacing: -.01em; }
.pkg-desc { margin-top: 8px; font-size: 15px; line-height: 24px; color: var(--color-ink-muted); }
.featured .pkg-desc, .featured .pkg-unit, .featured .pkg-meta { color: #D5DECB; }
.pkg-price-row { margin-top: 24px; display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.pkg-price { font: 600 44px/48px var(--font-display); font-variation-settings: "opsz" 144; color: var(--color-zeytin-700); letter-spacing: -.02em; }
.featured .pkg-price { color: #fff; }
.pkg-unit { font-size: 14px; color: var(--color-ink-muted); }
.pkg-list { margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--color-line); display: grid; gap: 12px; align-content: start; flex: 1; }
.featured .pkg-list { border-color: rgb(244 239 228 / .18); }
.pkg-list li { position: relative; padding-left: 28px; font-size: 15px; line-height: 24px; }
.pkg-list li::before { content: ""; position: absolute; left: 0; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--color-kiremit-600) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center / 10px no-repeat; }
.featured .pkg-list li::before { background-color: var(--color-seftali); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2322341E' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E"); }
.pkg-meta { margin-top: 24px; font-size: 13px; line-height: 20px; color: var(--color-ink-muted); }
.pkg .btn { margin-top: 24px; }

@property --ang { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@keyframes spin-ang { to { --ang: 360deg; } }
@keyframes sheen { to { transform: translateX(100%); } }
@media (prefers-reduced-motion: no-preference) {
  .promo.in::after { animation: sheen 1.6s .5s var(--ease-in-out) 1; }
  .pkg.featured::before { animation: spin-ang 6s linear infinite; }
  .js .pkg.reveal.in:hover { transform: translateY(-8px); transition-delay: 0ms; }
  .js .pkg-list li::before { transform: scale(0); transition: transform .5s var(--ease-spring); transition-delay: calc(var(--j, 0) * 70ms + var(--d, 0ms) + 350ms); }
  .js .pkg.in .pkg-list li::before { transform: none; }
}
</style>
