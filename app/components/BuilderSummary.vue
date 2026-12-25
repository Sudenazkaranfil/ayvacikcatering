<script setup lang="ts">
import type { Summary } from '~/utils/pricing'
import { EVENT_TYPES, REGIONS, formatTL } from '~/utils/pricing'

const props = defineProps<{ summary: Summary }>()
const { state, sendHref, P } = useBuilder()

const grand = useTween(() => props.summary.grandTotal)
const food = useTween(() => props.summary.foodTotal)
const deposit = useTween(() => props.summary.deposit)

/* Hediye ilerlemesi (içecekler hariç 6 çeşit) ve kazanınca küçük kutlama */
const giftSteps = computed(() => Math.min(6, props.summary.nonBeverageCount))
const burst = ref(0)
watch(() => props.summary.hasGift, (v, old) => { if (v && !old) burst.value++ })

function onSend(e: MouseEvent) {
  if (!props.summary.canSend) {
    e.preventDefault()
    document.getElementById('gonder-uyari')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
  }
}

const copied = ref(false)
async function copy() {
  if (!props.summary.canSend) {
    document.getElementById('gonder-uyari')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
    return
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(props.summary.message)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2400)
  }
}
</script>

<template>
  <aside id="ozet-paneli" class="panel" aria-labelledby="ozet-title">
    <div class="paper receipt-edge" data-fly-target>
      <div class="p-head">
        <p class="eyebrow">Canlı menü özeti</p>
        <h3 id="ozet-title" class="p-title">Seçtiğiniz lezzetler</h3>
      </div>

      <div v-if="summary.menuCount || !summary.boxCount" class="p-guests">
        <label for="sum-guests-input">Toplam kişi sayısı</label>
        <NumberStepper
          input-id="sum-guests-input" label="Kişi sayısı" size="sm" :value="state.guests" :min="10"
          @type="P.typeGuests(state, $event)" @commit="P.setGuests(state, $event)"
          @step="P.setGuests(state, state.guests + $event)"
        />
      </div>

      <p v-if="!summary.count" class="p-empty">
        <AppIcon name="utensils" :size="20" />
        Henüz yemek seçmediniz. Listeden en az 3 çeşit seçin, örnek menülerden birini düzenleyin ya da tek başına bir kutu ekleyin.
      </p>
      <TransitionGroup v-else tag="ul" name="item" class="p-items" aria-label="Seçilen yemekler">
        <li v-for="it in summary.items" :key="it.id" class="p-item">
          <span class="p-item-name">
            <template v-if="it.perPiece">{{ it.name }}: {{ it.qty }} adet</template>
            <template v-else-if="it.box">{{ it.name }}<template v-if="it.flavorText || it.variantText"> ({{ [it.flavorText, it.variantText].filter(Boolean).join(', ') }})</template>: {{ it.qty }} kutu</template>
            <template v-else>
              {{ it.name }}<template v-if="it.flavorText || it.variantText"> ({{ [it.flavorText, it.variantText].filter(Boolean).join(', ') }})</template>
              <span v-if="it.missingFlavor" class="p-missing">(Çeşit seçilmedi)</span>
              <template v-if="it.custom"> ({{ it.guests }} kişilik)</template>
            </template>
          </span>
          <span class="p-item-price num">{{ formatTL(it.total) }}</span>
          <button type="button" class="p-remove" :aria-label="`${it.name} çıkar`" @click="P.removeDish(state, it.id)">
            <AppIcon name="x" :size="14" />
          </button>
        </li>
      </TransitionGroup>

      <!-- Hediye -->
      <div v-if="summary.menuCount" class="gift" :class="{ won: summary.hasGift }">
        <div class="gift-icon" aria-hidden="true">
          <AppIcon name="gift" :size="20" />
          <span v-if="burst" :key="burst" class="burst"><i v-for="n in 10" :key="n" :style="`--n:${n}`" /></span>
        </div>
        <div class="gift-body">
          <p v-if="summary.hasGift" class="gift-row num"><span>Bir kutu kurabiye bizden</span><span>0 TL</span></p>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <p v-else-if="summary.showGiftHint" class="gift-hint"><strong>{{ summary.giftLeft }} çeşit</strong> daha ekleyin, <strong>bir kutu kurabiye bizden!</strong></p>
          <p v-else class="gift-hint">Kurabiye hediyesi için içecekler hariç 6 çeşit seçin.</p>
          <div class="gift-bar" aria-hidden="true">
            <i v-for="n in 6" :key="n" :class="{ on: n <= giftSteps }" />
          </div>
        </div>
      </div>

      <!-- Etkinlik bilgileri -->
      <div class="form">
        <div class="form-2">
          <div>
            <label class="field-label" for="event-type">Etkinlik türü</label>
            <select id="event-type" v-model="state.eventType" class="field">
              <option v-for="t in EVENT_TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="event-date">Tarih</label>
            <input id="event-date" v-model="state.eventDate" type="date" class="field">
          </div>
        </div>
        <div>
          <label class="field-label" for="event-region">Adres bölgesi</label>
          <select id="event-region" v-model="state.region" class="field">
            <option v-for="r in REGIONS" :key="r.value" :value="r.value">{{ r.label }}</option>
          </select>
        </div>
        <div>
          <label class="field-label" for="event-note">Notunuz ve özel istekleriniz</label>
          <textarea
            id="event-note" v-model="state.note" class="field" rows="3" maxlength="600"
            placeholder="Örn: Teslim saati 14.00 olsun, böreklerden biri az tuzlu olsun…"
          />
        </div>
      </div>

      <!-- Hesap dökümü -->
      <div class="calc num" aria-live="polite" aria-atomic="false">
        <div v-if="summary.menuCount || !summary.boxCount" class="row"><span>Yemekler toplamı ({{ summary.menuCount }} çeşit)</span><span>{{ formatTL(food) }}</span></div>
        <div v-if="summary.menuCount || !summary.boxCount" class="row"><span>{{ P.SERVICE_LABEL }} ({{ state.guests }} kişi × 45 TL)</span><span>{{ formatTL(summary.serviceTotal) }}</span></div>
        <div v-if="summary.boxCount" class="row"><span>Kutular ({{ summary.boxCount }} çeşit)</span><span>{{ formatTL(summary.boxTotal) }}</span></div>
        <div v-if="summary.hasChoc" class="row"><span>Söz çikolatası ({{ state.chocQty }} adet)</span><span>{{ formatTL(summary.chocTotal) }}</span></div>
        <div class="row"><span>Teslim şekli</span><span>{{ summary.deliveryFeeText }}</span></div>
        <div class="total"><span>Tahmini toplam</span><strong data-total>{{ formatTL(grand) }}</strong></div>
        <div class="row deposit"><span>Rezervasyon kaporası (%30)</span><span>{{ formatTL(deposit) }}</span></div>
      </div>

      <div class="alg">
        <p v-if="!summary.count">Seçtiğiniz ürünlerde bulunabilecek alerjenler burada listelenir.</p>
        <p v-else-if="summary.allergenKeys.length"><strong>Seçtiğiniz ürünlerde bulunan alerjenler:</strong> {{ summary.allergenSummaryText }}.</p>
        <p v-else><strong>Seçtiğiniz ürünlerde</strong> listemizdeki yaygın alerjenler bulunmuyor.</p>
        <label class="alg-check" for="alg-confirm">
          <input id="alg-confirm" v-model="state.allergenConfirmed" type="checkbox">
          <span class="box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
          <span>Seçtiğim ürünlerin içeriğini ve alerjen bilgisini okudum. Davetimdeki misafirlerin, belirtilen ya da belirtilmeyen hiçbir gıda veya içeriğe karşı bilinen bir alerjisi yoktur.</span>
        </label>
      </div>

      <p id="gonder-uyari" class="warn" role="status">
        <template v-if="summary.warning"><AppIcon name="info" :size="16" />{{ summary.warning }}</template>
      </p>

      <div class="actions">
        <a
          id="send-wa-btn" :href="sendHref" target="_blank" rel="noopener noreferrer"
          class="btn btn-primary btn-block send" :class="{ ready: summary.canSend }"
          :aria-disabled="summary.canSend ? 'false' : 'true'" @click="onSend"
        ><AppIcon name="wa" :size="18" />Rezervasyon için WhatsApp'tan gönder</a>
        <button id="copy-wa-btn" type="button" class="btn btn-ghost btn-block" @click="copy">
          <AppIcon :name="copied ? 'check' : 'copy'" :size="18" />{{ copied ? 'Kopyalandı ✓' : 'Mesajı kopyala' }}
        </button>
      </div>

      <p class="disclaimer">
        Bu tutar tahminidir. Ayvacık merkez dışı teslimat ücreti ve kesin fiyat WhatsApp'ta onaylanır.
        Tarihiniz, kesin tutarın %30'u kapora olarak ödendiğinde ayrılır; kalan tutar teslimde ödenir. Ödemeyi elden ya
        da havale ile yapabilirsiniz; kapora alındığında siparişinizin yazılı onayını WhatsApp'tan iletiriz.
        Yeni kurulmuş bir ev mutfağı girişimi olduğumuz için faturalandırma sürecimiz henüz başlamamıştır.
        Açılış fiyatlarımız 31 Ocak 2027'ye kadar geçerlidir.
      </p>
    </div>
  </aside>
</template>

<style scoped>
.panel { min-width: 0; }
@media (min-width: 1100px) { .panel { position: sticky; top: calc(var(--header-h) + 16px); } }
.paper { position: relative; padding: 24px; border-radius: var(--radius-lg) var(--radius-lg) var(--radius-md) var(--radius-md); background: var(--color-kaymak); border: 1px solid var(--color-line); box-shadow: var(--shadow-3); }
@media (min-width: 1100px) { .paper { max-height: calc(100vh - var(--header-h) - 40px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--color-line-strong) transparent; } }
@media (min-width: 560px) { .paper { padding: 32px; } }
.p-head { padding-bottom: 16px; border-bottom: 1px dashed var(--color-line-strong); }
.p-title { margin-top: 8px; font: 500 28px/32px var(--font-display); letter-spacing: -.01em; }
.p-guests { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 0; font-size: 14px; font-weight: 600; }

.p-empty { display: flex; gap: 12px; align-items: flex-start; padding: 16px; border-radius: var(--radius-md); background: var(--color-keten); border: 1px dashed var(--color-line-strong); font-size: 14px; line-height: 20px; color: var(--color-ink-muted); }
.p-empty .icon { flex: none; color: var(--color-zeytin-600); }
.p-items { position: relative; display: grid; gap: 4px; }
.p-item { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 8px; padding: 8px 4px 8px 12px; border-radius: var(--radius-sm); background: var(--color-keten); font-size: 14px; line-height: 20px; }
.p-item-name { font-weight: 500; }
.p-missing { margin-left: 4px; font-size: 12px; color: var(--color-kiremit-700); }
.p-item-price { color: var(--color-ink-muted); white-space: nowrap; }
.p-remove { width: 32px; height: 32px; border-radius: 50%; border: 0; background: transparent; display: grid; place-items: center; color: var(--color-ink-muted); cursor: pointer; transition: background-color var(--dur-1), color var(--dur-1), transform var(--dur-1); }
.p-remove:hover { background: var(--color-kiremit-100); color: var(--color-kiremit-700); transform: rotate(90deg); }
.item-enter-active { transition: opacity .4s var(--ease-out), transform .5s var(--ease-out); }
.item-leave-active { transition: opacity .2s ease, transform .25s ease; position: absolute; left: 0; right: 0; }
.item-enter-from { opacity: 0; transform: translateX(16px); }
.item-leave-to { opacity: 0; transform: translateX(-16px); }
.item-move { transition: transform .45s var(--ease-out); }

.gift { margin-top: 16px; display: flex; gap: 12px; align-items: center; padding: 12px 16px; border-radius: var(--radius-md); background: var(--color-kiremit-100); color: var(--color-kiremit-700); transition: background-color var(--dur-3); }
.gift.won { background: var(--color-zeytin-100); color: var(--color-zeytin-900); }
.gift-icon { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--color-kaymak); }
.gift.won .gift-icon { animation: wiggle .8s var(--ease-spring); color: var(--color-kiremit-600); }
.gift-body { flex: 1; min-width: 0; font-size: 13px; line-height: 18px; }
.gift-row { display: flex; justify-content: space-between; gap: 8px; font-weight: 600; font-size: 14px; }
.gift-bar { margin-top: 8px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; }
.gift-bar i { height: 4px; border-radius: 4px; background: rgb(176 74 34 / .18); transition: background-color var(--dur-2); }
.gift-bar i.on { background: var(--color-kiremit-600); animation: seg .4s var(--ease-spring); }
.gift.won .gift-bar i.on { background: var(--color-zeytin-600); }
.burst { position: absolute; inset: 0; pointer-events: none; }
.burst i { position: absolute; left: 50%; top: 50%; width: 6px; height: 10px; margin: -5px -3px; border-radius: 50% 0; background: var(--color-zeytin-600); opacity: 0; animation: burst .9s var(--ease-out) forwards; --a: calc(var(--n) * 36deg); }
.burst i:nth-child(even) { background: var(--color-kiremit-600); width: 5px; height: 5px; border-radius: 50%; }
@keyframes burst { 0% { opacity: 1; transform: rotate(var(--a)) translateY(0) scale(.4); } 100% { opacity: 0; transform: rotate(var(--a)) translateY(-38px) scale(1); } }
@keyframes wiggle { 0%, 100% { transform: none; } 25% { transform: rotate(-14deg) scale(1.15); } 60% { transform: rotate(10deg); } }
@keyframes seg { from { transform: scaleX(0); } }

.form { margin-top: 24px; display: grid; gap: 16px; }
.form-2 { display: grid; gap: 16px; }
@media (min-width: 420px) { .form-2 { grid-template-columns: 1fr 1fr; } }

.calc { margin-top: 24px; padding-top: 16px; border-top: 1px dashed var(--color-line-strong); display: grid; gap: 8px; font-size: 14px; line-height: 20px; }
.row { display: flex; justify-content: space-between; gap: 16px; color: var(--color-ink-muted); }
.row span:last-child { color: var(--color-ink); white-space: nowrap; }
.total { margin-top: 8px; padding-top: 16px; border-top: 1px solid var(--color-line); display: flex; justify-content: space-between; align-items: baseline; gap: 16px; font-weight: 600; }
.total strong { font: 600 32px/36px var(--font-display); color: var(--color-zeytin-700); letter-spacing: -.01em; }
.deposit, .deposit span:last-child { color: var(--color-kiremit-700); font-weight: 600; }

.alg { margin-top: 24px; padding: 16px; border-radius: var(--radius-md); background: var(--color-keten); font-size: 13px; line-height: 20px; color: var(--color-ink-muted); }
.alg strong { color: var(--color-ink); }
.alg-check { margin-top: 12px; display: flex; gap: 12px; align-items: flex-start; cursor: pointer; color: var(--color-ink); }
.alg-check input { position: absolute; opacity: 0; width: 22px; height: 22px; margin: 0; }
.box { flex: none; width: 22px; height: 22px; margin-top: 1px; border-radius: 6px; border: 1.5px solid var(--color-line-strong); background: #fff; display: grid; place-items: center; color: #fff; transition: background-color var(--dur-2), border-color var(--dur-2); }
.box svg { width: 14px; height: 14px; }
.box path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .35s var(--ease-out); }
.alg-check input:checked + .box { background: var(--color-zeytin-700); border-color: var(--color-zeytin-700); }
.alg-check input:checked + .box path { stroke-dashoffset: 0; }
.alg-check input:focus-visible + .box { outline: 2px solid var(--color-kiremit-600); outline-offset: 2px; }

.warn { display: flex; gap: 8px; align-items: flex-start; margin-top: 16px; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--color-kiremit-700); }
.warn:empty { display: none; }
.warn .icon { margin-top: 1px; }
.actions { margin-top: 16px; display: grid; gap: 12px; }
.send.ready { animation: ready-pulse 2.4s ease-out 1; }
@keyframes ready-pulse { 0% { box-shadow: 0 0 0 0 rgb(61 90 51 / .55); } 70% { box-shadow: 0 0 0 16px rgb(61 90 51 / 0); } 100% { box-shadow: 0 10px 24px -12px rgb(61 90 51 / .8); } }
.disclaimer { margin-top: 16px; font-size: 12px; line-height: 18px; color: var(--color-ink-muted); }
</style>
