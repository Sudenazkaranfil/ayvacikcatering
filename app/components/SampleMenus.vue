<script setup lang="ts">
import { dishById, formatTL, sampleMenuEstimate, SAMPLE_MENUS } from '~/utils/pricing'

const { editSample } = useBuilder()

const FILTERS = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'gun', label: 'Gün & Kahvaltı' },
  { id: 'kutlama', label: 'Kutlama & Çocuk' },
  { id: 'isteme', label: 'İsteme & Nişan' },
]
const ICON: Record<string, string> = { gun: 'coffee', kutlama: 'cake', isteme: 'ring' }

const filter = ref('tumu')
const menus = computed(() => SAMPLE_MENUS
  .map((m, idx) => ({
    ...m,
    idx,
    lines: m.dishIds.map((id) => {
      const fl = m.presetFlavors?.[id]
      return dishById[id]!.name + (fl && fl.length ? ` (${fl.join(', ')})` : '')
    }),
    // Oluşturucuyla aynı motor: 10 kişi, kutulu teslim
    estimate: sampleMenuEstimate(m.id).grandTotal,
  }))
  .filter(m => filter.value === 'tumu' || m.cat === filter.value))

/* Kayan filtre zemini */
const bar = ref<HTMLElement | null>(null)
const pill = reactive({ x: 0, w: 0, ready: false })
function place() {
  const b = bar.value?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!b) return
  pill.x = b.offsetLeft
  pill.w = b.offsetWidth
  pill.ready = true
}
watch(filter, () => nextTick(place))
onMounted(() => {
  place()
  window.addEventListener('resize', place, { passive: true })
  document.fonts?.ready.then(place)
})
onBeforeUnmount(() => window.removeEventListener('resize', place))
</script>

<template>
  <section id="menuler" class="section tint" aria-labelledby="menuler-title">
    <div class="container-x">
      <div class="head">
        <div v-reveal class="reveal-lines">
          <p class="eyebrow">İsteğe göre uyarlanabilir · En az 10 kişi</p>
          <h2 id="menuler-title" class="display-lg">
            <span class="line"><span style="--i:0">Sofralarımızdan</span></span>
            <span class="line"><span style="--i:1"><em>örnek menüler</em></span></span>
          </h2>
          <p class="lead head-lead">
            Hazır menülerden ilham alın; “Bu menüyü düzenle” ile yemekleri kendi listenize taşıyıp dilediğiniz gibi değiştirin.
          </p>
        </div>
        <div ref="bar" v-reveal="150" class="filters reveal" role="group" aria-label="Örnek menüleri filtrele">
          <span class="filter-pill" aria-hidden="true" :class="{ ready: pill.ready }" :style="{ transform: `translateX(${pill.x}px)`, width: pill.w + 'px' }" />
          <button
            v-for="f in FILTERS" :key="f.id" type="button" class="filter"
            :aria-pressed="filter === f.id" @click="filter = f.id"
          >{{ f.label }}</button>
        </div>
      </div>

      <TransitionGroup tag="div" name="mcard" class="menus" aria-live="polite">
        <article v-for="(m, i) in menus" :key="m.id" v-glow class="mcard glow" :style="`--k:${i}`">
          <div class="mcard-top">
            <span class="mcard-icon"><AppIcon :name="ICON[m.cat] || 'utensils'" :size="20" /></span>
            <span class="mcard-no num" aria-hidden="true">{{ String(m.idx + 1).padStart(2, '0') }}</span>
          </div>
          <p class="mcard-kicker">{{ m.catLabel }} <span aria-hidden="true">·</span> En az 10 kişi</p>
          <h3 class="mcard-title">{{ m.title }}</h3>
          <ul class="mcard-list">
            <li v-for="l in m.lines" :key="l">{{ l }}</li>
          </ul>
          <div class="mcard-foot">
            <p class="mcard-est num"><span>10 kişi · kutulu teslim</span><strong>≈ {{ formatTL(m.estimate) }}</strong></p>
            <button type="button" class="btn btn-ghost btn-block" :data-menu-id="m.id" @click="editSample(m.id)">
              Bu menüyü düzenle<AppIcon name="arrow" class="icon-arrow" />
            </button>
          </div>
        </article>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.tint { background: linear-gradient(180deg, transparent, rgb(230 236 220 / .7) 12%, rgb(230 236 220 / .7) 88%, transparent); }
.head { display: grid; gap: 32px; }
@media (min-width: 1024px) { .head { grid-template-columns: minmax(0, 1fr) auto; align-items: end; } }
.head h2 { margin-top: 16px; }
.head-lead { margin-top: 24px; max-width: 34em; }

.filters { position: relative; display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--color-kaymak); border: 1px solid var(--color-line); overflow-x: auto; scrollbar-width: none; max-width: 100%; justify-self: start; }
.filters::-webkit-scrollbar { display: none; }
.filter { position: relative; z-index: 1; flex: none; min-height: 40px; padding: 0 16px; border: 0; border-radius: 999px; background: transparent; font-size: 14px; font-weight: 600; color: var(--color-ink-muted); cursor: pointer; transition: color var(--dur-2); }
.filter:hover { color: var(--color-ink); }
.filter[aria-pressed="true"] { color: #fff; }
.filter-pill { position: absolute; z-index: 0; top: 4px; left: 0; height: calc(100% - 8px); border-radius: 999px; background: var(--color-zeytin-700); box-shadow: 0 6px 16px -8px rgb(34 52 30 / .8); opacity: 0; }
.filter-pill.ready { opacity: 1; transition: transform var(--dur-2) var(--ease-out), width var(--dur-2) var(--ease-out); }
html:not(.js) .filter[aria-pressed="true"] { background: var(--color-zeytin-700); }

.menus { position: relative; margin-top: 48px; display: grid; gap: 24px; }
@media (min-width: 700px) { .menus { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .menus { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.mcard { position: relative; display: flex; flex-direction: column; padding: 32px; background: var(--color-kaymak); border: 1px solid var(--color-line); border-radius: var(--radius-lg); transition: transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out); }
.mcard:hover { transform: translateY(-6px); box-shadow: var(--shadow-2); }
.mcard-top { display: flex; justify-content: space-between; align-items: flex-start; }
.mcard-icon { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--color-kiremit-100); color: var(--color-kiremit-700); transition: transform var(--dur-3) var(--ease-spring); }
.mcard:hover .mcard-icon { transform: rotate(-12deg) scale(1.08); }
.mcard-no { font: italic 500 32px/1 var(--font-display); color: var(--color-line-strong); }
.mcard-kicker { margin-top: 24px; font-size: 13px; line-height: 16px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--color-kiremit-700); }
.mcard-title { margin-top: 8px; font: 500 28px/32px var(--font-display); letter-spacing: -.01em; }
.mcard-list { margin-top: 16px; display: grid; gap: 8px; flex: 1; align-content: start; }
.mcard-list li { position: relative; padding-left: 20px; font-size: 15px; line-height: 22px; }
.mcard-list li::before { content: ""; position: absolute; left: 2px; top: 8px; width: 7px; height: 7px; border-radius: 50% 0; background: var(--color-zeytin-600); transform: rotate(-20deg); }
.mcard-foot { margin-top: 24px; display: grid; gap: 16px; }
.mcard-est { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding-top: 16px; border-top: 1px dashed var(--color-line-strong); font-size: 13px; color: var(--color-ink-muted); }
.mcard-est strong { font: 600 20px/24px var(--font-display); color: var(--color-zeytin-700); }

/* Filtre geçişleri */
.mcard-enter-active { transition: opacity .5s var(--ease-out), transform .6s var(--ease-out); transition-delay: calc(var(--k) * 50ms); }
.mcard-leave-active { transition: opacity .25s ease, transform .3s ease; position: absolute; visibility: hidden; }
.mcard-enter-from { opacity: 0; transform: translateY(24px) scale(.97); }
.mcard-leave-to { opacity: 0; transform: scale(.96); }
.mcard-move { transition: transform .6s var(--ease-out); }
</style>
