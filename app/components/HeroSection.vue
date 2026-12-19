<script setup lang="ts">
import { GENERAL_GREETING, dishById, formatTL, sampleMenuEstimate, SAMPLE_MENUS, whatsAppHref } from '~/utils/pricing'

const { editSample } = useBuilder()
const waHref = whatsAppHref(GENERAL_GREETING)

/* Canlı örnek fiş: "Klasik gün tabağı" örnek menüsü, oluşturucuyla aynı hesap motoruyla */
const MENU_ID = 'klasik-gun'
const sample = SAMPLE_MENUS.find(m => m.id === MENU_ID)!
const lines = sample.dishIds.map((id) => {
  const d = dishById[id]!
  const fl = sample.presetFlavors?.[id]?.[0]
  return { id, name: fl ? `${d.name} (${fl.toLocaleLowerCase('tr')})` : d.name, price: d.price }
})
const guests = ref(10)
const est = computed(() => sampleMenuEstimate(MENU_ID, guests.value))
const total = useTween(() => est.value.grandTotal)
const bump = ref(0)
function step(n: number) {
  const next = Math.min(200, Math.max(10, guests.value + n))
  if (next !== guests.value) { guests.value = next; bump.value++ }
}

/* Masaüstünde imlece göre çok hafif derinlik (parallax) */
const visual = ref<HTMLElement | null>(null)
onMounted(() => {
  const el = visual.value
  if (!el || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  let raf = 0
  const onMove = (e: PointerEvent) => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      el.style.setProperty('--px', x.toFixed(3))
      el.style.setProperty('--py', y.toFixed(3))
    })
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('pointermove', onMove))
})
</script>

<template>
  <section id="giris" class="hero" aria-labelledby="hero-title">
    <div class="sun" aria-hidden="true" />
    <div class="container-x hero-grid">
      <div class="hero-copy">
        <p class="eyebrow h-fade" style="--d:80ms">Çanakkale Ayvacık · Anne ve kızlarının mutfağı</p>
        <h1 id="hero-title" class="display-xl hero-title">
          <span class="line"><span style="--i:0">Günleriniz ve</span></span>
          <span class="line"><span style="--i:1"><em class="scribble">kutlamalarınız<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8 C 40 2, 90 2, 120 6 S 180 11, 198 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" /></svg></em></span></span>
          <span class="line"><span style="--i:2">bize emanet.</span></span>
        </h1>
        <p class="lead hero-lead h-fade" style="--d:480ms">
          Her lezzeti kendi el emeğimizle, özenle seçtiğimiz malzemelerle ve yılların tecrübesiyle hazırlıyoruz.
          Özel davetinizde de yoğun bir gününüzde de ev sıcaklığını sofranıza taşıyoruz.
        </p>
        <div class="hero-actions h-fade" style="--d:600ms">
          <a href="#paketler" class="btn btn-primary">Menüleri gör<AppIcon name="arrow" class="icon-arrow" /></a>
          <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-ghost"><AppIcon name="wa" class="icon-wa" />WhatsApp'tan yaz</a>
        </div>
        <ul class="facts h-fade" style="--d:720ms">
          <li class="fact"><span class="fact-icon"><AppIcon name="hat" /></span><span><strong>El emeği</strong>Doğal malzeme, ev usulü</span></li>
          <li class="fact"><span class="fact-icon"><AppIcon name="sparkles" /></span><span><strong>Taze hazırlanır</strong>Her sipariş davetinize özel</span></li>
          <li class="fact"><span class="fact-icon"><AppIcon name="truck" /></span><span><strong>Teslimat</strong>Ayvacık ve çevresi, gel-al</span></li>
        </ul>
      </div>

      <div ref="visual" class="hero-visual">
        <OliveBranch variant="long" class="hero-branch" />
        <div class="arch-wrap">
          <div class="arch">
            <picture>
              <source type="image/avif" srcset="/img/logo-400.avif 400w, /img/logo-800.avif 800w" sizes="(min-width: 1024px) 420px, 80vw">
              <img src="/img/logo-800.webp" srcset="/img/logo-400.webp 400w, /img/logo-800.webp 800w" sizes="(min-width: 1024px) 420px, 80vw" alt="Ayvacık Catering logosu" width="800" height="800" fetchpriority="high">
            </picture>
          </div>
          <p class="arch-chip"><span class="dot" aria-hidden="true" />Günde yalnızca bir davete hazırlanıyoruz</p>
        </div>

        <div class="receipt receipt-edge" role="group" aria-labelledby="receipt-title">
          <div class="receipt-head">
            <p class="receipt-kicker"><AppIcon name="list" :size="14" />Örnek hesap · gerçek fiyatlarla</p>
            <p id="receipt-title" class="receipt-title">Klasik gün tabağı</p>
          </div>
          <div class="receipt-guests">
            <span id="hero-guests-lbl">Kişi sayısı</span>
            <div class="stepper stepper-sm" role="group" aria-labelledby="hero-guests-lbl">
              <button type="button" aria-label="Kişi sayısını azalt" :disabled="guests <= 10" @click="step(-1)"><AppIcon name="minus" :size="16" /></button>
              <output class="num g-out" aria-live="polite">{{ guests }} kişi</output>
              <button type="button" aria-label="Kişi sayısını artır" @click="step(1)"><AppIcon name="plus" :size="16" /></button>
            </div>
          </div>
          <ul class="num receipt-lines">
            <li v-for="(l, i) in lines" :key="l.id" :style="`--i:${i}`"><span>{{ l.name }}</span><span>{{ l.price }} TL</span></li>
          </ul>
          <div class="receipt-rows num">
            <div><span>Yemekler · {{ guests }} kişi</span><span>{{ formatTL(est.foodTotal) }}</span></div>
            <div><span>Sunum ve servis · {{ guests }} × 45 TL</span><span>{{ formatTL(est.serviceTotal) }}</span></div>
            <div><span>Kutulu teslim · Ayvacık merkez</span><span>0 TL</span></div>
          </div>
          <div class="receipt-total num">
            <span>Tahmini toplam</span>
            <strong :key="bump" :class="{ bump: bump > 0 }" aria-live="polite">{{ formatTL(total) }}</strong>
          </div>
          <div class="receipt-deposit num"><span>Kapora (%30)</span><span>{{ formatTL(est.deposit) }}</span></div>
          <button type="button" class="receipt-link" @click="editSample(MENU_ID, guests)">
            Bu menüyü düzenle<AppIcon name="arrow" :size="16" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; padding: 24px 0 64px; overflow-x: clip; }
@media (min-width: 1024px) { .hero { padding: 40px 0 112px; } }
.hero-grid { position: relative; display: grid; gap: 64px; align-items: center; }
@media (min-width: 1024px) { .hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 48px; } }

/* Ege güneşi: arka planda yavaşça nefes alan sıcak ışık */
.sun { position: absolute; z-index: -1; top: -120px; right: -10%; width: min(780px, 120vw); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(closest-side, rgb(242 203 174 / .55), rgb(242 203 174 / .18) 55%, transparent 72%); pointer-events: none; }

.hero-title { margin-top: 24px; }
.scribble { position: relative; display: inline-block; }
.scribble svg { position: absolute; left: -2%; bottom: -.04em; width: 104%; height: .22em; color: var(--color-kiremit-600); overflow: visible; }
.hero-lead { margin-top: 24px; max-width: 34em; }
.hero-actions { margin-top: 32px; display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 560px) { .hero-actions { flex-direction: row; } }

.facts { margin-top: 40px; padding-top: 24px; border-top: 1px solid var(--color-line); display: grid; gap: 16px; }
@media (min-width: 560px) { .facts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } }
.fact { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; line-height: 20px; color: var(--color-ink-muted); }
.fact strong { display: block; color: var(--color-ink); font-weight: 600; }
.fact-icon { width: 40px; height: 40px; border-radius: 50%; background: var(--color-zeytin-100); color: var(--color-zeytin-700); display: grid; place-items: center; flex: none; transition: transform var(--dur-2) var(--ease-spring), background-color var(--dur-2), color var(--dur-2); }
.fact:hover .fact-icon { transform: translateY(-3px) rotate(-8deg); background: var(--color-kiremit-100); color: var(--color-kiremit-700); }

/* Görsel taraf */
.hero-visual { position: relative; --px: 0; --py: 0; }
.hero-branch { position: absolute; z-index: 0; top: -24px; right: 46%; width: 300px; color: var(--color-zeytin-600); opacity: .55; transform: translate(calc(var(--px) * -14px), calc(var(--py) * -10px)) rotate(-8deg); pointer-events: none; }
@media (max-width: 1023px) { .hero-branch { right: auto; left: -40px; top: -40px; width: 240px; } }
.arch-wrap { position: relative; z-index: 1; max-width: 420px; margin-left: auto; transform: translate(calc(var(--px) * 12px), calc(var(--py) * 10px)); transition: transform .6s var(--ease-out); }
@media (max-width: 1023px) { .arch-wrap { max-width: 360px; margin-right: 0; } }
.arch { position: relative; aspect-ratio: 1 / 1.1; border-radius: 999px 999px 24px 24px; overflow: hidden; background: var(--color-zeytin-700); box-shadow: var(--shadow-3); }
.arch img { width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 40%; }
.arch::after { content: ""; position: absolute; inset: 10px; border-radius: 999px 999px 16px 16px; border: 1px solid rgb(239 227 207 / .28); pointer-events: none; }
.arch-chip { position: absolute; right: -8px; top: 22%; display: inline-flex; align-items: center; gap: 8px; max-width: 220px; padding: 10px 16px; border-radius: 999px; background: var(--color-kaymak); box-shadow: var(--shadow-2); font-size: 13px; line-height: 18px; font-weight: 600; color: var(--color-zeytin-900); }
@media (max-width: 559px) { .arch-chip { right: 8px; top: auto; bottom: 40%; font-size: 12px; max-width: 190px; } }
.arch-chip .dot { width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--color-kiremit-600); box-shadow: 0 0 0 4px var(--color-kiremit-100); }

.receipt { position: relative; z-index: 2; margin: -112px auto 0 0; width: min(100%, 360px); background: var(--color-kaymak); border-radius: var(--radius-md); padding: 24px; box-shadow: var(--shadow-3); border: 1px solid var(--color-line); transform: translate(calc(var(--px) * -18px), calc(var(--py) * -14px)); transition: transform .6s var(--ease-out); }
@media (min-width: 1024px) { .receipt { margin-top: -152px; } }
.receipt-head { padding-bottom: 12px; }
.receipt-kicker { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; line-height: 16px; color: var(--color-ink-muted); }
.receipt-title { margin-top: 4px; font: 600 20px/24px var(--font-display); }
.receipt-guests { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 8px 0 12px; border-bottom: 1px dashed var(--color-line-strong); font-size: 14px; font-weight: 600; }
.g-out { min-width: 64px; text-align: center; font-size: 14px; font-weight: 600; }
.stepper button:disabled { color: var(--color-line-strong); cursor: default; background: transparent; }
.receipt-lines { padding: 12px 0; display: grid; gap: 6px; border-bottom: 1px dashed var(--color-line-strong); }
.receipt-lines li { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; line-height: 20px; }
.receipt-lines li span:last-child { color: var(--color-ink-muted); white-space: nowrap; }
.receipt-rows { padding-top: 12px; display: grid; gap: 4px; font-size: 13px; line-height: 20px; color: var(--color-ink-muted); }
.receipt-rows div { display: flex; justify-content: space-between; gap: 16px; }
.receipt-total { margin-top: 8px; padding-top: 12px; border-top: 1px solid var(--color-line); display: flex; justify-content: space-between; align-items: baseline; }
.receipt-total > span { font-weight: 600; font-size: 14px; }
.receipt-total strong { display: inline-block; font: 600 30px/36px var(--font-display); color: var(--color-zeytin-700); }
.receipt-deposit { margin-top: 4px; display: flex; justify-content: space-between; font-size: 13px; color: var(--color-kiremit-700); font-weight: 600; }
.receipt-link { margin-top: 16px; display: inline-flex; align-items: center; gap: 6px; padding: 0; border: 0; background: none; cursor: pointer; font-size: 14px; font-weight: 600; color: var(--color-zeytin-700); }
.receipt-link .icon { transition: transform var(--dur-2) var(--ease-out); }
.receipt-link:hover .icon { transform: translateX(4px); }

/* -------- Giriş koreografisi (hidrasyonu beklemez; ilk boyamada başlar) -------- */
@keyframes print { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 -12px 0); } }
@keyframes arch-in { from { clip-path: inset(100% 0 0 0 round 210px 210px 24px 24px); } to { clip-path: inset(0 0 0 0 round 210px 210px 24px 24px); } }
@keyframes settle { from { transform: scale(1.18); } to { transform: none; } }
@keyframes breathe { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.06); opacity: .85; } }
@keyframes bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }
@keyframes chip-in { from { opacity: 0; transform: translateY(12px) scale(.9); } to { opacity: 1; transform: none; } }
@keyframes bump { 30% { transform: translateY(-3px); color: var(--color-kiremit-600); } }
@keyframes line-in { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: no-preference) {
  .js .hero-title .line > span { animation: rise-line 1.1s var(--ease-out) both; animation-delay: calc(var(--i) * 90ms + 120ms); }
  .js .scribble path { stroke-dasharray: 1; animation: draw 1s var(--ease-in-out) .9s both; }
  .js .h-fade { animation: fade-up .9s var(--ease-out) both; animation-delay: var(--d); }
  .js .arch { animation: arch-in 1.3s var(--ease-out) .2s backwards; }
  .js .arch img { animation: settle 2.4s var(--ease-out) .2s backwards; }
  .js .arch-chip { animation: chip-in .8s var(--ease-spring) 1.3s backwards, bob 5s ease-in-out 2.2s infinite; }
  .js .receipt { animation: print 1.1s var(--ease-out) .75s backwards; }
  .js .receipt-lines li { animation: line-in .5s var(--ease-out) backwards; animation-delay: calc(var(--i) * 70ms + 1.05s); }
  .js .hero-branch [pathLength] { stroke-dasharray: 1; animation: draw 2.4s var(--ease-in-out) both; animation-delay: calc(var(--i, 0) * 110ms + .5s); }
  .sun { animation: breathe 9s ease-in-out infinite; }
  .receipt-total strong.bump { animation: bump .5s var(--ease-out); }
}
</style>
