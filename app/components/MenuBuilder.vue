<script setup lang="ts">
import { CATEGORIES, DISHES } from '~/utils/pricing'

const { state, summary, activeCategory, P } = useBuilder()

const counts = computed(() => {
  const c: Record<string, number> = { Tümü: state.value.selectedIds.length }
  for (const id of state.value.selectedIds) {
    const cat = P.dishById[id]!.cat
    c[cat] = (c[cat] || 0) + 1
  }
  return c
})
const groups = computed(() => {
  const cats = activeCategory.value === 'Tümü' ? CATEGORIES.slice(1) : [activeCategory.value]
  return cats.map(cat => ({ cat, dishes: DISHES.filter(d => d.cat === cat) })).filter(g => g.dishes.length)
})

/* Kategori çubuğu: kayan gösterge + seçileni görünür alana kaydır */
const tabs = ref<HTMLElement | null>(null)
const ind = reactive({ x: 0, w: 0, ready: false })
function placeIndicator() {
  const el = tabs.value?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!el) return
  ind.x = el.offsetLeft
  ind.w = el.offsetWidth
  ind.ready = true
}
function pick(cat: string) {
  activeCategory.value = cat
  nextTick(() => {
    placeIndicator()
    const el = tabs.value?.querySelector<HTMLElement>('[aria-pressed="true"]')
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    const top = document.getElementById('yemekler')
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  })
}
/* Kategori okları: çubuk kaydırılabiliyorsa o yöne ok etkin olur */
const canPrev = ref(false)
const canNext = ref(false)
function updArrows() {
  const t = tabs.value
  if (!t) return
  canPrev.value = t.scrollLeft > 4
  canNext.value = t.scrollLeft + t.clientWidth < t.scrollWidth - 4
}
function nudge(dir: number) {
  const t = tabs.value
  if (!t) return
  t.scrollBy({ left: dir * t.clientWidth * 0.7, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
function onResize() { placeIndicator(); updArrows() }

watch([activeCategory, counts], () => nextTick(() => { placeIndicator(); updArrows() }))
onMounted(() => {
  onResize()
  document.fonts?.ready.then(onResize)
  window.addEventListener('resize', onResize, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', onResize))

const DELIVERY = [
  { value: 'kutulu', no: '1', title: 'Kutulu teslim', fee: 'Ek ücret yok', icon: 'package', text: 'Şık kutularda adresinize teslim ediyoruz. Ayvacık merkez içinde ek ücret yok.' },
  { value: 'kurulum', no: '2', title: 'Sunumlu kurulum ve toplama', fee: '750 TL', icon: 'utensils', text: 'Masanızı kendi sunum tabaklarımızla kuruyor, davet bitince gelip topluyoruz.' },
  { value: 'servisli', no: '3', title: 'Servisli', fee: '2 saate kadar 2.000 TL, sonraki her saat +500 TL', icon: 'hand', text: 'Davet boyunca bir kişi servis yapar, tabakları tazeler, sonunda toplar.' },
] as const
</script>

<template>
  <section id="kendi-menun" class="section builder" aria-labelledby="builder-title">
    <div class="container-x">
      <div class="section-head">
        <div v-reveal class="reveal-lines">
          <p class="eyebrow">Canlı fiyat hesaplama · En az 10 kişi · En az 3 çeşit</p>
          <h2 id="builder-title" class="display-lg">
            <span class="line"><span style="--i:0">Kendi <em>menünü</em></span></span>
            <span class="line"><span style="--i:1">oluştur</span></span>
          </h2>
        </div>
        <div v-reveal="120" class="reveal">
          <p class="lead">
            Toplam kişi sayınızı girin, dilediğiniz yemekleri tek dokunuşla ekleyin; isterseniz her yemek için
            ayrı kişi sayısı (en az 10, en fazla toplamın 2 katı) belirleyin.
          </p>
          <p class="gift-callout"><AppIcon name="gift" :size="18" />6 çeşit ve üzeri menülerde bir kutu kurabiye bizden.</p>
        </div>
      </div>

      <div class="layout">
        <div class="left">
          <div v-reveal class="guest-bar reveal">
            <div>
              <label for="builder-guests" class="gb-label">Toplam kişi sayısı</label>
              <span class="gb-hint">En az 10 kişi için hazırlanır</span>
            </div>
            <NumberStepper
              input-id="builder-guests" label="Kişi sayısı" :value="state.guests" :min="10"
              @type="P.typeGuests(state, $event)" @commit="P.setGuests(state, $event)"
              @step="P.setGuests(state, state.guests + $event)"
            />
          </div>

          <div id="yemekler" class="tabs-wrap">
            <div class="tabs-row">
            <button type="button" class="tab-arrow" :disabled="!canPrev" aria-label="Önceki kategoriler" @click="nudge(-1)">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <div ref="tabs" class="tabs" :class="{ 'fade-l': canPrev, 'fade-r': canNext }" role="group" aria-label="Yemek kategorileri" @scroll.passive="updArrows">
              <span class="tab-ind" aria-hidden="true" :class="{ ready: ind.ready }" :style="{ transform: `translateX(${ind.x}px)`, width: ind.w + 'px' }" />
              <button
                v-for="cat in CATEGORIES" :key="cat" type="button" class="tab" :aria-pressed="activeCategory === cat"
                @click="pick(cat)"
              >
                {{ cat }}<span v-if="counts[cat]" class="tab-count num" :aria-label="`, ${counts[cat]} seçili`">{{ counts[cat] }}</span>
              </button>
            </div>
            <button type="button" class="tab-arrow" :disabled="!canNext" aria-label="Sonraki kategoriler" @click="nudge(1)">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
            </div>
          </div>

          <Transition name="cat" mode="out-in">
            <div :key="activeCategory" class="groups">
              <div v-for="g in groups" :key="g.cat" class="group">
                <h3 class="group-title">{{ g.cat }}<span class="group-line" aria-hidden="true" /></h3>
                <p v-if="g.cat === 'Kahvaltı ve brunch'" class="group-note">
                  Fiyatlar kişi başıdır. Kahvaltılıklar masaya paylaşımlı büyük tabaklarda ve kâselerde sunulur.
                </p>
                <p v-else-if="g.cat === 'Kurabiyeler'" class="group-note">
                  Fiyatlar kişi başıdır. Medium ve XL boyların örneklerini Instagram hesabımızda görebilirsiniz.
                </p>
                <p v-else-if="g.cat === 'Kutular'" class="group-note">
                  750 cc kutular adetle satılır; 10 kişi ve 3 çeşit sınırı yoktur, tek başına da sipariş edebilirsiniz.
                  <strong>Kutular siparişe özel, taze hazırlanır; aynı gün teslim edemeyebiliriz. Sipariş vermeden önce lütfen WhatsApp'tan müsaitliğimizi sorun.</strong>
                </p>
                <div class="dishes">
                  <DishCard v-for="d in g.dishes" :key="d.id" :dish="d" />
                </div>
              </div>
            </div>
          </Transition>

          <fieldset class="delivery">
            <legend>
              <span class="eyebrow">Teslimat ve kurulum tercihiniz</span>
              <span class="delivery-title">Teslim şekli seçin</span>
            </legend>
            <div class="d-options">
              <label v-for="o in DELIVERY" :key="o.value" class="d-opt" :class="{ on: state.deliveryType === o.value }">
                <input v-model="state.deliveryType" type="radio" name="delivery_type" :value="o.value" class="sr-only">
                <span class="d-radio" aria-hidden="true" />
                <span class="d-body">
                  <span class="d-head">
                    <span class="d-title">{{ o.no }}) {{ o.title }}</span>
                    <span class="d-fee num">{{ o.fee }}</span>
                  </span>
                  <span class="d-text">{{ o.text }}</span>
                </span>
                <span class="d-icon" aria-hidden="true"><AppIcon :name="o.icon" :size="22" /></span>
              </label>
              <div class="servis" :class="{ open: state.deliveryType === 'servisli' }" :inert="state.deliveryType !== 'servisli'">
                <div class="servis-inner">
                  <div class="servis-row">
                    <label for="servis-hours-input">Tahmini süre (saat)</label>
                    <NumberStepper
                      input-id="servis-hours-input" label="Servis süresi" size="sm" :value="state.servisHours" :min="2"
                      @type="P.typeServisHours(state, $event)" @commit="P.setServisHours(state, $event)"
                      @step="P.setServisHours(state, state.servisHours + $event)"
                    />
                  </div>
                  <p class="servis-note">
                    Seçtiğiniz süre tahminidir, ücret davetin gerçek süresine göre belirlenir. En az 2 saat (2.000 TL),
                    sonraki her saat 500 TL. 30 dakikayı geçen süre bir saat sayılır.
                  </p>
                </div>
              </div>
            </div>
            <p class="delivery-note">
              Fiyatlar Ayvacık merkez içindir. Merkez dışındaki adresler için teslimat, kurulum ve servis ücreti mesafeye
              göre WhatsApp'tan bildirilir. Sunum ekipmanında hasar olması durumunda bedeli ayrıca konuşulur.
            </p>
          </fieldset>
        </div>

        <BuilderSummary :summary="summary" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.gift-callout { margin-top: 16px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px 8px 12px; border-radius: 999px; background: var(--color-kiremit-100); color: var(--color-kiremit-700); font-size: 14px; font-weight: 600; }

.layout { margin-top: 48px; display: grid; gap: 40px; align-items: start; }
@media (min-width: 1100px) { .layout { grid-template-columns: minmax(0, 1fr) 400px; gap: 48px; } }
.left { min-width: 0; }

.guest-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 16px 16px 16px 24px; border-radius: var(--radius-md); background: var(--color-zeytin-700); color: #fff; box-shadow: var(--shadow-2); }
.gb-label { display: block; font: 500 22px/28px var(--font-display); }
.gb-hint { font-size: 13px; color: #D5DECB; }
.guest-bar :deep(.stepper) { background: var(--color-kaymak); border-color: transparent; color: var(--color-ink); }

.tabs-wrap { position: sticky; top: var(--header-h); z-index: 5; margin: 24px -24px 0; padding: 12px 24px; background: var(--color-keten); box-shadow: 0 1px 0 var(--color-line); }
@media (min-width: 768px) { .tabs-wrap { margin-inline: 0; padding-inline: 0; } }
.tabs-row { display: flex; align-items: center; gap: 8px; }
.tabs { position: relative; flex: 1; min-width: 0; display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; }
.tabs.fade-r { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent); }
.tabs.fade-l { -webkit-mask-image: linear-gradient(90deg, transparent, #000 40px); mask-image: linear-gradient(90deg, transparent, #000 40px); }
.tabs.fade-l.fade-r { -webkit-mask-image: linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 40px), transparent); mask-image: linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 40px), transparent); }
.tab-arrow { flex: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--color-line-strong); background: var(--color-kaymak); color: var(--color-ink); display: grid; place-items: center; cursor: pointer; transition: border-color var(--dur-1), color var(--dur-1), opacity var(--dur-1); }
.tab-arrow:hover:not(:disabled) { border-color: var(--color-zeytin-700); color: var(--color-zeytin-700); }
.tab-arrow:disabled { opacity: .35; cursor: default; }
.tabs::-webkit-scrollbar { display: none; }
.tab { position: relative; z-index: 1; flex: none; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border: 0; border-radius: 999px; background: transparent; font-size: 14px; font-weight: 600; color: var(--color-ink-muted); white-space: nowrap; cursor: pointer; scroll-snap-align: center; transition: color var(--dur-2); }
.tab:hover { color: var(--color-ink); }
.tab[aria-pressed="true"] { color: #fff; }
.tab-count { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center; background: var(--color-kiremit-600); color: #fff; font-size: 11px; font-weight: 700; animation: pop .4s var(--ease-spring); }
.tab-ind { position: absolute; z-index: 0; top: 0; left: 0; height: 44px; border-radius: 999px; background: var(--color-zeytin-700); opacity: 0; }
.tab-ind.ready { opacity: 1; transition: transform var(--dur-2) var(--ease-out), width var(--dur-2) var(--ease-out); }
html:not(.js) .tab[aria-pressed="true"] { background: var(--color-zeytin-700); }
@keyframes pop { from { transform: scale(0); } }

.groups { margin-top: 16px; }
.group { margin-top: 32px; }
.group-title { display: flex; align-items: center; gap: 16px; font: 500 26px/32px var(--font-display); letter-spacing: -.01em; }
.group-line { flex: 1; height: 1px; background: var(--color-line-strong); }
.group-note { margin-top: 8px; font-size: 14px; line-height: 20px; color: var(--color-ink-muted); }
.dishes { margin-top: 16px; display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 560px) { .dishes { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .dishes { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

.cat-enter-active { transition: opacity .35s var(--ease-out), transform .45s var(--ease-out); }
.cat-leave-active { transition: opacity .15s ease; }
.cat-enter-from { opacity: 0; transform: translateY(16px); }
.cat-leave-to { opacity: 0; }

.delivery { margin: 56px 0 0; padding: 0; border: 0; min-width: 0; }
.delivery legend { display: grid; gap: 8px; padding: 0; }
.delivery-title { font: 500 30px/36px var(--font-display); letter-spacing: -.01em; }
.d-options { margin-top: 24px; display: grid; gap: 12px; }
.d-opt { position: relative; display: flex; gap: 16px; align-items: flex-start; padding: 16px 20px; border-radius: var(--radius-md); background: var(--color-kaymak); border: 1px solid var(--color-line); cursor: pointer; transition: border-color var(--dur-2), box-shadow var(--dur-2), background-color var(--dur-2); }
.d-opt:hover { border-color: var(--color-line-strong); }
.d-opt.on { border-color: var(--color-zeytin-600); box-shadow: 0 0 0 1px var(--color-zeytin-600); background: #FBFCF6; }
.d-opt:has(input:focus-visible) { outline: 2px solid var(--color-kiremit-600); outline-offset: 3px; }
.d-radio { position: relative; flex: none; width: 22px; height: 22px; margin-top: 2px; border-radius: 50%; border: 1.5px solid var(--color-line-strong); background: #fff; transition: border-color var(--dur-2); }
.d-radio::after { content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--color-zeytin-700); transform: scale(0); transition: transform var(--dur-2) var(--ease-spring); }
.on .d-radio { border-color: var(--color-zeytin-700); }
.on .d-radio::after { transform: scale(1); }
.d-body { display: grid; gap: 4px; flex: 1; min-width: 0; }
.d-head { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
.d-title { font-weight: 600; font-size: 15px; }
.d-fee { font-size: 13px; font-weight: 600; color: var(--color-kiremit-700); }
.d-text { font-size: 14px; line-height: 20px; color: var(--color-ink-muted); }
.d-icon { flex: none; width: 44px; height: 44px; border-radius: 50%; display: none; place-items: center; background: var(--color-zeytin-100); color: var(--color-zeytin-700); transition: transform var(--dur-3) var(--ease-spring), background-color var(--dur-2), color var(--dur-2); }
@media (min-width: 560px) { .d-icon { display: grid; } }
.on .d-icon { background: var(--color-zeytin-700); color: #fff; transform: rotate(-10deg); }
.servis { display: grid; grid-template-rows: 0fr; margin-top: -12px; transition: grid-template-rows var(--dur-2) var(--ease-out), margin var(--dur-2); }
.servis.open { grid-template-rows: 1fr; margin-top: 0; }
.servis-inner { min-height: 0; overflow: hidden; }
.servis-inner > * { margin-inline: 20px; }
.servis-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding: 16px 20px; margin: 0; border-radius: var(--radius-md); background: var(--color-zeytin-100); font-size: 14px; font-weight: 600; }
.servis-row :deep(.stepper) { background: var(--color-kaymak); }
.servis-note { margin-top: 8px; padding-bottom: 4px; font-size: 12px; line-height: 18px; color: var(--color-ink-muted); }
.delivery-note { margin-top: 16px; font-size: 13px; line-height: 20px; color: var(--color-ink-muted); }
</style>
