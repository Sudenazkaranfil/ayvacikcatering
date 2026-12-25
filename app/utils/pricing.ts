/**
 * Menü oluşturucunun hesap motoru.
 *
 * İlk sürümün (legacy/index.html) satır içi JS'indeki kuralların karşılığıdır;
 * çerçeveden bağımsız saf fonksiyonlardır. Vue tarafı yalnızca
 * durumu (BuilderState) tutar ve bu fonksiyonları çağırır. Böylece:
 *  - fiyat kuralları tek bir yerde durur,
 *  - birim testleri (vitest) DOM olmadan çalışır,
 *  - tests/e2e/parity.mjs eski siteyle aynı çıktıyı doğrular.
 *
 * Kurallar (ilk sürümden taşındı; tests/fixtures/menu.legacy.json ile birebir doğrulanır):
 *  - Toplam kişi en az 10. Yemek başına kişi sayısı en az 10, en fazla toplamın 2 katı.
 *  - Yemekler toplamı = Σ (kişi başı fiyat × o yemeğin kişi sayısı)  (adetli ürünler hariç)
 *  - Hizmet ücreti (menu.serviceLabel) = 45 TL × toplam kişi (en az bir kişi başı ürün varsa)
 *  - Söz çikolatası = adet × 30 TL (en az 50 adet, ±10)
 *  - Teslim: kutulu 0 · kurulum 750 · servisli 2.000 + (saat − 2) × 500
 *  - Kapora = toplamın %30'u, 10 TL'ye yuvarlanır
 *  - İçecekler hariç 6+ çeşitte bir kutu kurabiye hediye
 *
 * Sonradan eklenenler (ilk sürümün verisinde yok, o yüzden eşdeğerliği bozmaz):
 *  - variants: boy/krema/sos seçeneği; birim fiyat = fiyat + seçeneğin farkı (ilk seçenek varsayılan)
 *  - box: kutular adetle satılır (en az 1), 10 kişi ve 3 çeşit sınırından bağımsızdır,
 *    hizmet ücretine ve hediye sayımına girmez. Yalnızca kutu seçilen sipariş de gönderilebilir.
 */
import menu from '~/data/menu.json'

export interface Dish {
  id: string
  cat: string
  name: string
  portion: string
  price: number
  perPiece?: boolean
  flavors?: string[]
  maxFlavors?: number
  flavorNotes?: Record<string, string>
  variants?: Variant[]
  box?: boolean
}

export interface Variant {
  label: string
  add: number
}

export interface SampleMenu {
  id: string
  cat: string
  catLabel: string
  title: string
  dishIds: string[]
  presetFlavors?: Record<string, string[]>
}

export type DeliveryType = 'kutulu' | 'kurulum' | 'servisli'

export interface BuilderState {
  selectedIds: string[]
  guests: number
  dishGuests: Record<string, number>
  dishCustom: Record<string, boolean>
  dishFlavors: Record<string, string[]>
  dishVariant: Record<string, number>
  boxQty: Record<string, number>
  chocQty: number
  deliveryType: DeliveryType
  servisHours: number
  eventType: string
  eventDate: string
  region: string
  note: string
  allergenConfirmed: boolean
}

export const WHATSAPP_NUMBER: string = menu.whatsappNumber
export const DISHES = menu.dishes as Dish[]
export const CATEGORIES = menu.categories as string[]
export const SAMPLE_MENUS = menu.sampleMenus as SampleMenu[]
export const ALLERGEN_LABELS = menu.allergenLabels as Record<string, string>
export const ALLERGENS = menu.allergens as Record<string, string[]>
export const ALLERGEN_ORDER = ['G', 'S', 'Y', 'K', 'Su', 'So', 'H', 'Ke', 'Sl']

export const SERVICE_LABEL: string = (menu as { serviceLabel?: string }).serviceLabel || 'Sunum ve servis'
export const DEFAULT_MAX_FLAVORS: number = (menu as { defaultMaxFlavors?: number }).defaultMaxFlavors || 3
export const BOX_MIN = 1

export const MIN_GUESTS = 10
export const SERVICE_PER_GUEST = 45
export const CHOC_MIN = 50
export const CHOC_STEP = 10
export const CHOC_ID = 'soz-cikolatasi'
export const SETUP_FEE = 750
export const SERVIS_BASE = 2000
export const SERVIS_EXTRA_HOUR = 500
export const SERVIS_MIN_HOURS = 2
export const GIFT_THRESHOLD = 6
export const MIN_ITEMS = 3
export const DEPOSIT_RATE = 0.3

export const EVENT_TYPES = [
  'Gün', 'Kahvaltı / Brunch', 'Doğum günü', 'Baby shower',
  'Kız isteme / Söz', 'Nişan', 'Akşam daveti', 'Diğer',
]
export const REGIONS = [
  { value: 'Ayvacık merkez', label: 'Ayvacık merkez' },
  { value: 'Ayvacık çevresi', label: 'Ayvacık çevresi (merkez dışı)' },
]

export const GENERAL_GREETING = 'Merhaba Ayvacık Catering, bilgi ve müsaitlik hakkında yazıyorum.'

export const dishById: Record<string, Dish> = Object.fromEntries(DISHES.map(d => [d.id, d]))

/* ---------------------------------------------------------------- yardımcılar */

export function formatTL(n: number): string {
  return Math.round(n).toLocaleString('tr-TR') + ' TL'
}

export function whatsAppHref(text: string): string {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, '')
  const target = digits.length >= 10 ? digits : ''
  return 'https://wa.me/' + target + '?text=' + encodeURIComponent(text)
}

export function allergenText(id: string): string {
  return (ALLERGENS[id] || []).map(k => ALLERGEN_LABELS[k]).join(', ')
}

export function createState(): BuilderState {
  return {
    selectedIds: [],
    guests: MIN_GUESTS,
    dishGuests: {},
    dishCustom: {},
    dishFlavors: {},
    dishVariant: {},
    boxQty: {},
    chocQty: CHOC_MIN,
    deliveryType: 'kutulu',
    servisHours: SERVIS_MIN_HOURS,
    eventType: EVENT_TYPES[0]!,
    eventDate: '',
    region: REGIONS[0]!.value,
    note: '',
    allergenConfirmed: false,
  }
}

/* ------------------------------------------------------------- durum işlemleri */

export function getDishGuests(s: BuilderState, id: string): number {
  const max = s.guests * 2
  const v = s.dishGuests[id]
  if (typeof v !== 'number' || isNaN(v)) return s.guests
  return Math.min(max, Math.max(MIN_GUESTS, v))
}

export function syncDishGuests(s: BuilderState): void {
  const max = s.guests * 2
  for (const id of s.selectedIds) {
    const d = dishById[id]
    if (!d || d.perPiece || d.box) continue
    if (!s.dishCustom[id]) {
      s.dishGuests[id] = s.guests
    } else {
      s.dishGuests[id] = Math.min(max, Math.max(MIN_GUESTS, s.dishGuests[id] || s.guests))
      if (s.dishGuests[id] === s.guests) s.dishCustom[id] = false
    }
  }
}

/** Alan bırakılınca / +/- ile: en az 10'a sabitler. */
export function setGuests(s: BuilderState, val: unknown): void {
  s.guests = Math.max(MIN_GUESTS, parseInt(String(val), 10) || MIN_GUESTS)
  syncDishGuests(s)
}

/** Yazarken: yalnızca geçerli (≥10) değerleri uygular. true → uygulandı. */
export function typeGuests(s: BuilderState, val: unknown): boolean {
  const n = parseInt(String(val), 10)
  if (isNaN(n) || n < MIN_GUESTS) return false
  s.guests = n
  syncDishGuests(s)
  return true
}

export function isSelected(s: BuilderState, id: string): boolean {
  return s.selectedIds.includes(id)
}

export function removeDish(s: BuilderState, id: string): void {
  s.selectedIds = s.selectedIds.filter(x => x !== id)
  delete s.dishGuests[id]
  delete s.dishCustom[id]
  delete s.dishFlavors[id]
  delete s.dishVariant[id]
  delete s.boxQty[id]
}

export function toggleDish(s: BuilderState, id: string): void {
  const d = dishById[id]
  if (!d) return
  if (!s.selectedIds.includes(id)) {
    s.selectedIds = [...s.selectedIds, id]
    if (d.box) {
      s.boxQty[id] = BOX_MIN
    } else if (!d.perPiece) {
      s.dishGuests[id] = s.guests
      s.dishCustom[id] = false
    }
  } else {
    removeDish(s, id)
  }
}

export function toggleFlavor(s: BuilderState, id: string, flavor: string): void {
  const d = dishById[id]
  if (!d) return
  const arr = s.dishFlavors[id] ? s.dishFlavors[id]!.slice() : []
  const i = arr.indexOf(flavor)
  const max = d.maxFlavors || DEFAULT_MAX_FLAVORS
  if (i !== -1) arr.splice(i, 1)
  else if (arr.length < max) arr.push(flavor)
  s.dishFlavors[id] = arr
}

export function setDishQty(s: BuilderState, id: string, val: unknown): void {
  const max = s.guests * 2
  let n = parseInt(String(val), 10)
  if (isNaN(n)) n = s.guests
  n = Math.min(max, Math.max(MIN_GUESTS, n))
  s.dishGuests[id] = n
  s.dishCustom[id] = n !== s.guests
}

export function typeDishQty(s: BuilderState, id: string, val: unknown): boolean {
  const n = parseInt(String(val), 10)
  if (isNaN(n) || n < MIN_GUESTS || n > s.guests * 2) return false
  s.dishGuests[id] = n
  s.dishCustom[id] = n !== s.guests
  return true
}

export function setChocQty(s: BuilderState, val: unknown): void {
  s.chocQty = Math.max(CHOC_MIN, parseInt(String(val), 10) || CHOC_MIN)
}

export function typeChocQty(s: BuilderState, val: unknown): boolean {
  const n = parseInt(String(val), 10)
  if (isNaN(n) || n < CHOC_MIN) return false
  s.chocQty = n
  return true
}

/** Seçenek (boy, krema, sos): yalnızca var olan bir seçeneğin sırası kabul edilir. */
export function setVariant(s: BuilderState, id: string, index: number): void {
  const d = dishById[id]
  if (!d?.variants || index < 0 || index >= d.variants.length) return
  s.dishVariant[id] = index
}

export function variantOf(s: BuilderState, d: Dish): Variant | null {
  if (!d.variants?.length) return null
  return d.variants[s.dishVariant[d.id] ?? 0] || d.variants[0]!
}

/** Seçenek farkı dahil birim fiyat. */
export function unitPrice(s: BuilderState, d: Dish): number {
  return d.price + (variantOf(s, d)?.add || 0)
}

export function getBoxQty(s: BuilderState, id: string): number {
  return Math.max(BOX_MIN, s.boxQty[id] || BOX_MIN)
}

export function setBoxQty(s: BuilderState, id: string, val: unknown): void {
  s.boxQty[id] = Math.max(BOX_MIN, parseInt(String(val), 10) || BOX_MIN)
}

export function typeBoxQty(s: BuilderState, id: string, val: unknown): boolean {
  const n = parseInt(String(val), 10)
  if (isNaN(n) || n < BOX_MIN) return false
  s.boxQty[id] = n
  return true
}

export function setServisHours(s: BuilderState, val: unknown): void {
  s.servisHours = Math.max(SERVIS_MIN_HOURS, parseInt(String(val), 10) || SERVIS_MIN_HOURS)
}

export function typeServisHours(s: BuilderState, val: unknown): boolean {
  const n = parseInt(String(val), 10)
  if (isNaN(n) || n < SERVIS_MIN_HOURS) return false
  s.servisHours = n
  return true
}

/** "Bu menüyü düzenle": seçimi örnek menüyle değiştirir (adet/teslim/form korunur). */
export function applySampleMenu(s: BuilderState, menuId: string): boolean {
  const found = SAMPLE_MENUS.find(m => m.id === menuId)
  if (!found) return false
  s.selectedIds = found.dishIds.slice()
  s.dishGuests = {}
  s.dishCustom = {}
  s.dishFlavors = {}
  s.dishVariant = {}
  s.boxQty = {}
  if (found.presetFlavors) {
    for (const fid of Object.keys(found.presetFlavors)) {
      if (s.selectedIds.includes(fid)) s.dishFlavors[fid] = found.presetFlavors[fid]!.slice()
    }
  }
  for (const id of s.selectedIds) {
    const d = dishById[id]
    if (d?.box) s.boxQty[id] = BOX_MIN
    else if (d && !d.perPiece) s.dishGuests[id] = s.guests
  }
  return true
}

/* ------------------------------------------------------------------- hesaplama */

export interface SummaryItem {
  id: string
  name: string
  perPiece: boolean
  box: boolean
  flavorText: string
  variantText: string
  unit: number
  missingFlavor: boolean
  guests: number
  custom: boolean
  qty: number
  total: number
}

export interface Summary {
  count: number
  menuCount: number
  boxCount: number
  boxTotal: number
  items: SummaryItem[]
  hasChoc: boolean
  nonBeverageCount: number
  hasGift: boolean
  giftLeft: number
  showGiftHint: boolean
  foodTotal: number
  hasPerPersonItems: boolean
  serviceTotal: number
  chocTotal: number
  deliveryFee: number
  deliveryLabel: string
  deliveryFeeText: string
  grandTotal: number
  deposit: number
  allergenKeys: string[]
  allergenSummaryText: string
  missingFlavorDishes: Dish[]
  canSend: boolean
  warning: string
  message: string
}

function flavorText(s: BuilderState, d: Dish): string {
  if (!d.flavors) return ''
  const chosen = s.dishFlavors[d.id]
  return chosen && chosen.length ? chosen.join(', ') : ''
}

export function computeSummary(s: BuilderState): Summary {
  const ids = s.selectedIds
  const count = ids.length
  const boxCount = ids.filter(id => dishById[id]!.box).length
  const menuCount = count - boxCount
  const boxOnly = menuCount === 0 && boxCount > 0
  const hasChoc = ids.includes(CHOC_ID)
  const nonBeverageCount = ids.filter(id => dishById[id]!.cat !== 'İçecekler' && !dishById[id]!.box).length
  const hasGift = nonBeverageCount >= GIFT_THRESHOLD
  const giftLeft = GIFT_THRESHOLD - nonBeverageCount
  const showGiftHint = nonBeverageCount >= 1 && giftLeft > 0

  const items: SummaryItem[] = ids.map((id) => {
    const d = dishById[id]!
    const vt = variantOf(s, d)?.label || ''
    const unit = unitPrice(s, d)
    if (d.perPiece) {
      return { id, name: d.name, perPiece: true, box: false, flavorText: '', variantText: '', unit: d.price, missingFlavor: false, guests: 0, custom: false, qty: s.chocQty, total: s.chocQty * d.price }
    }
    if (d.box) {
      const q = getBoxQty(s, id)
      const bft = flavorText(s, d)
      return { id, name: d.name, perPiece: false, box: true, flavorText: bft, variantText: vt, unit, missingFlavor: !!d.flavors && !bft, guests: 0, custom: false, qty: q, total: q * unit }
    }
    const g = getDishGuests(s, id)
    const ft = flavorText(s, d)
    return { id, name: d.name, perPiece: false, box: false, flavorText: ft, variantText: vt, unit, missingFlavor: !!d.flavors && !ft, guests: g, custom: g !== s.guests, qty: g, total: unit * g }
  })

  const foodTotal = ids.reduce((acc, id) => {
    const d = dishById[id]!
    return d.perPiece || d.box ? acc : acc + unitPrice(s, d) * getDishGuests(s, id)
  }, 0)
  const boxTotal = ids.reduce((acc, id) => {
    const d = dishById[id]!
    return d.box ? acc + unitPrice(s, d) * getBoxQty(s, id) : acc
  }, 0)
  const hasPerPersonItems = ids.some(id => !dishById[id]!.perPiece && !dishById[id]!.box)
  const serviceTotal = hasPerPersonItems ? SERVICE_PER_GUEST * s.guests : 0
  const chocTotal = hasChoc ? s.chocQty * 30 : 0

  let deliveryFee = 0
  let deliveryLabel = 'Kutulu teslim'
  let deliveryFeeText = '0 TL'
  if (s.deliveryType === 'kurulum') {
    deliveryLabel = 'Sunumlu kurulum ve toplama'
    deliveryFee = SETUP_FEE
    deliveryFeeText = '750 TL'
  } else if (s.deliveryType === 'servisli') {
    deliveryLabel = 'Servisli — Servis: ' + s.servisHours + ' saat (tahmini)'
    deliveryFee = SERVIS_BASE + Math.max(0, s.servisHours - SERVIS_MIN_HOURS) * SERVIS_EXTRA_HOUR
    deliveryFeeText = formatTL(deliveryFee)
  }

  const grandTotal = foodTotal + serviceTotal + chocTotal + boxTotal + deliveryFee
  const deposit = Math.round(grandTotal * DEPOSIT_RATE / 10) * 10

  const allergenKeys: string[] = []
  for (const id of ids) for (const k of ALLERGENS[id] || []) if (!allergenKeys.includes(k)) allergenKeys.push(k)
  allergenKeys.sort((a, b) => ALLERGEN_ORDER.indexOf(a) - ALLERGEN_ORDER.indexOf(b))
  const allergenSummaryText = allergenKeys.map(k => ALLERGEN_LABELS[k]).join(', ')

  const missingFlavorDishes = ids
    .map(id => dishById[id]!)
    .filter(d => d.flavors && (!s.dishFlavors[d.id] || s.dishFlavors[d.id]!.length === 0))

  const enoughItems = boxOnly || menuCount >= MIN_ITEMS
  const canSend = enoughItems && missingFlavorDishes.length === 0 && s.allergenConfirmed
  let warning = ''
  if (!canSend) {
    if (!enoughItems) {
      warning = 'Gönder butonunun açılması için en az 3 çeşit seçmelisiniz (şu an ' + menuCount + '/3).'
      if (boxCount > 0) warning += ' Kutuları menü olmadan tek başına da sipariş edebilirsiniz.'
    }
    else if (missingFlavorDishes.length > 0) warning = missingFlavorDishes.map(d => d.name).join(', ') + ' için lütfen en az bir çeşit seçin.'
    else warning = 'Göndermeden önce lütfen alerjen onay kutusunu işaretleyin.'
  }

  /* WhatsApp mesajı — eski sitedeki biçimle karakteri karakterine aynı */
  const dishLines = ids.map((id) => {
    const d = dishById[id]!
    if (d.perPiece) return '  - ' + d.name + ': ' + s.chocQty + ' adet (' + formatTL(s.chocQty * d.price) + ')'
    const unit = unitPrice(s, d)
    const vt = variantOf(s, d)?.label || ''
    if (d.box) {
      const q = getBoxQty(s, id)
      const bt = [flavorText(s, d), vt].filter(Boolean).join(', ')
      return '  - ' + d.name + (bt ? ' (' + bt + ')' : '') + ': ' + q + ' kutu (' + q + ' × ' + unit + ' TL = ' + formatTL(q * unit) + ')'
    }
    const g = getDishGuests(s, id)
    const ft = [flavorText(s, d), vt].filter(Boolean).join(', ')
    const fl = ft ? ' (' + ft + ')' : ''
    if (g !== s.guests) {
      return '  - ' + d.name + fl + ' (' + g + ' kişilik) (' + d.portion + ' · ' + unit + ' TL × ' + g + ' = ' + formatTL(unit * g) + ')'
    }
    return '  - ' + d.name + fl + ' (' + d.portion + ' · ' + unit + ' TL)'
  })

  const lines = [
    'Merhaba Ayvacık Catering, rezervasyon talebim aşağıdadır:',
    '',
    '• Etkinlik: ' + s.eventType,
    ...(boxOnly ? [] : ['• Toplam kişi sayısı: ' + s.guests + ' kişi']),
    '• Tarih: ' + (s.eventDate ? s.eventDate : 'Henüz belirlenmedi'),
    '• Bölge: ' + s.region,
    '• Teslim şekli: ' + deliveryLabel + ' (' + deliveryFeeText + ')',
    '',
    '• Seçilenler (' + count + ' çeşit):',
    ...dishLines,
  ]
  if (hasChoc) lines.push('• Etikete yazılacak isimler ve tarih: ')
  const note = s.note ? s.note.trim() : ''
  if (note) lines.push('', '• Notum: ' + note)
  if (hasGift) lines.push('• Hediye: Bir kutu kurabiye bizden (0 TL)')
  lines.push('')
  lines.push('• Alerjen onayı: Seçtiğim ürünlerin içeriğini ve alerjen bilgisini (' + (allergenSummaryText || 'yok') + ') okudum. Misafirlerimin, belirtilen ya da belirtilmeyen hiçbir gıda veya içeriğe karşı bilinen bir alerjisi yoktur.')
  lines.push('')
  if (!boxOnly) lines.push('• Yemekler toplamı: ' + formatTL(foodTotal))
  if (hasPerPersonItems) lines.push('• ' + SERVICE_LABEL + ' ücreti (' + s.guests + ' kişi × 45 TL): ' + formatTL(serviceTotal))
  if (boxCount > 0) lines.push('• Kutular toplamı: ' + formatTL(boxTotal))
  lines.push('• Tahmini toplam tutar: ' + formatTL(grandTotal))
  lines.push('• Rezervasyon kaporası (%30): ' + formatTL(deposit))
  lines.push('', 'Müsaitlik ve kesin tutar için dönüşünüzü rica ederim.')

  return {
    count, menuCount, boxCount, boxTotal, items, hasChoc, nonBeverageCount, hasGift, giftLeft, showGiftHint,
    foodTotal, hasPerPersonItems, serviceTotal, chocTotal,
    deliveryFee, deliveryLabel, deliveryFeeText, grandTotal, deposit,
    allergenKeys, allergenSummaryText, missingFlavorDishes, canSend, warning,
    message: lines.join('\n'),
  }
}

/** Örnek menü kartı için: 10 kişi, kutulu teslimle tahmini toplam (oluşturucuyla aynı motor). */
export function sampleMenuEstimate(menuId: string, guests = MIN_GUESTS): Summary {
  const s = createState()
  s.guests = guests
  applySampleMenu(s, menuId)
  return computeSummary(s)
}
