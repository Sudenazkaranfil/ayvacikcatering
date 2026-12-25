<script setup lang="ts">
import { dishById } from '~/utils/pricing'

/*
 * Kutular tanıtımı: sayfa kaydıkça cookie'nin üstüne çikolata dökülür.
 * Kareler (public/cookie, 72 WebP, ~1,4 MB) bölüme yaklaşınca yüklenir; kaydırma ilerlemesi
 * (0–1) hangi karenin tuvale çizileceğini seçer. Yüklenene kadar ilk kare görünür (yerleşim kaymaz).
 * Hareketi azalt seçiliyse son kare sabit gösterilir. Görsel yapay zekâ ile üretildi: temsilidir.
 */
const { activeCategory } = useBuilder()
// Menüde olmayan kutu atlanır; hiç kutu yoksa bölüm çizilmez (ilk sürümün menüsüyle yapılan eşdeğerlik derlemesi gibi)
const BOXES = ['cookie-kutusu', 'brownie-kutusu', 'karisik-kutu', 'kahvalti-kutusu', 'sandvic-kutusu'].map(id => dishById[id]).filter(d => !!d)
const SAUCE = BOXES[0]?.variants?.find(v => v.add)?.add ?? 0

const N = 72
const W = 720
const H = 666
const src = (i: number) => `/cookie/f${String(i + 1).padStart(3, '0')}.webp`

const root = ref<HTMLElement | null>(null)
const art = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const ready = ref(false)
const frames: HTMLImageElement[] = []
let current = -1
let raf = 0
let io: IntersectionObserver | null = null

function draw(i: number) {
  const img = frames[i]
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !img || !img.complete || !img.naturalWidth || i === current) return
  ctx.drawImage(img, 0, 0, W, H)
  current = i
}
const pinned = ref(false)
function progress() {
  const vh = window.innerHeight
  if (pinned.value) {
    // Masaüstü: bölüm ekrana sabitlenir; sabit kaldığı süre boyunca 0 → 1
    const r = root.value!.getBoundingClientRect()
    return Math.min(1, Math.max(0, (vh * 0.25 - r.top) / (r.height - vh * 0.75)))
  }
  // Mobil: görselin üstü ekranın altına değince 0, başlık çubuğunun altına gelince 1
  const r = art.value!.getBoundingClientRect()
  return Math.min(1, Math.max(0, (vh - r.top) / (vh - 80)))
}
function update() {
  raf = 0
  if (!art.value) return
  let i = Math.round(progress() * (N - 1))
  // Henüz yüklenmemiş kareye denk gelirse en yakın yüklenmiş öncekini çiz
  while (i > 0 && !(frames[i]?.complete && frames[i]?.naturalWidth)) i--
  draw(i)
}
function onScroll() { if (!raf) raf = requestAnimationFrame(update) }

function load(onlyLast = false) {
  const list = onlyLast ? [N - 1] : Array.from({ length: N }, (_, i) => i)
  for (const i of list) {
    const img = new Image()
    img.decoding = 'async'
    img.src = src(i)
    img.onload = () => { if (i === 0 || onlyLast) { ready.value = true; onlyLast ? draw(N - 1) : update() } }
    frames[i] = img
  }
}

onMounted(() => {
  if (!root.value) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const wide = window.matchMedia('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)')
  pinned.value = wide.matches
  wide.addEventListener('change', (e) => { pinned.value = e.matches; update() })
  io = new IntersectionObserver(([e]) => {
    if (!e!.isIntersecting) { window.removeEventListener('scroll', onScroll); return }
    if (!frames.length) load(reduce)
    if (!reduce) { window.addEventListener('scroll', onScroll, { passive: true }); update() }
  }, { rootMargin: '600px 0px' })
  io.observe(root.value!)
})
onBeforeUnmount(() => { io?.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) })

function showBoxes() {
  activeCategory.value = 'Kutular'
  nextTick(() => document.getElementById('yemekler')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}
</script>

<template>
  <section v-if="BOXES.length" id="kutular" ref="root" class="drip-band" aria-labelledby="drip-title">
    <div class="drip-pin">
    <div class="container-x drip-grid">
      <div class="drip-copy">
        <p v-reveal class="eyebrow reveal">Yeni · 750 cc kutular</p>
        <h2 id="drip-title" v-reveal="80" class="display-lg reveal">Davet şart değil,<br><em>bir kutu</em> da yeter.</h2>
        <p v-reveal="160" class="lead reveal">
          Cookie, brownie ve karışık tatlı kutularının yanında kahvaltı ve sandviç kutusu da hazırlıyoruz.
          Tatlı kutularına dilerseniz mini kapta çikolata sosu ekliyoruz. Kişi sınırı yok, tek kutu da sipariş edebilirsiniz.
        </p>
        <ul v-reveal="220" class="drip-prices reveal">
          <li v-for="b in BOXES" :key="b.id"><span>{{ b.name }}</span><strong class="num">{{ b.price }} TL</strong></li>
          <li v-if="SAUCE" class="sauce"><span>Çikolata sosu</span><strong class="num">+{{ SAUCE }} TL</strong></li>
        </ul>
        <button v-reveal="280" type="button" class="btn btn-accent reveal" @click="showBoxes">Kutulara göz at</button>
        <p class="drip-note">Siparişe özel hazırlanır; lütfen önceden müsaitliğimizi sorun.</p>
      </div>

      <figure ref="art" class="drip-art">
        <div class="frame">
          <img class="poster" :class="{ hide: ready }" :src="src(0)" alt="" width="720" height="666" loading="lazy" decoding="async">
          <canvas ref="canvas" :width="W" :height="H" aria-hidden="true" />
        </div>
        <figcaption>Temsili görseldir.</figcaption>
      </figure>
    </div>
    </div>
  </section>
</template>

<style scoped>
.drip-band { position: relative; background: #DFCFB6; padding-block: 80px; scroll-margin-top: 72px; }
/* Masaüstünde bölüm 230vh boyunca ekrana sabitlenir; animasyon bu sürede oynar */
@media (min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference) {
  .drip-band { height: 230vh; padding-block: 0; }
  .drip-pin { position: sticky; top: 0; height: 100vh; display: grid; align-items: center; padding-top: 72px; overflow: hidden; }
}
.drip-grid { display: grid; gap: 40px; align-items: center; }
@media (min-width: 900px) { .drip-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; } }
.drip-copy h2 { margin-top: 16px; }
.drip-copy .lead { margin-top: 20px; max-width: 52ch; }
.drip-prices { margin: 28px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; max-width: 360px; }
@media (min-width: 900px) { .drip-prices { grid-template-columns: 1fr 1fr; column-gap: 32px; max-width: 520px; } }
.drip-prices li { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 8px; border-bottom: 1px dashed var(--color-line-strong); font-size: 15px; }
.drip-prices strong { color: var(--color-zeytin-700); }
.drip-prices .sauce strong { color: var(--color-kiremit-700); }
.drip-copy .btn { margin-top: 28px; }
.drip-note { margin-top: 12px; font-size: 13px; color: var(--color-ink-muted); }

.drip-art { margin: 0; justify-self: center; width: min(100%, 560px); }
.frame { position: relative; aspect-ratio: 720 / 666;
  -webkit-mask-image: radial-gradient(closest-side, #000 72%, transparent 100%); mask-image: radial-gradient(closest-side, #000 72%, transparent 100%); }
.frame img, .frame canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.poster.hide { visibility: hidden; }
.drip-art figcaption { margin-top: 4px; text-align: center; font-size: 12px; color: var(--color-ink-muted); }
</style>
