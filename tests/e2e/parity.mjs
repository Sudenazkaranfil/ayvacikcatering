/**
 * EŞDEĞERLİK TESTİ — yeni menü oluşturucu, eski siteyle aynı sonucu veriyor mu?
 *
 * Aynı kullanıcı adımlarını iki sitede de gerçek tarayıcıda uygular:
 *   A) legacy/index.html  (orijinal site, hiç değiştirilmedi)
 *   B) .output-legacy/public (yeni Nuxt sitesi, ilk sürümün menüsüyle derlenmiş)
 * ve şunları karakteri karakterine karşılaştırır:
 *   tahmini toplam, kapora, yemekler toplamı, uyarı metni ve
 *   WhatsApp bağlantısındaki mesajın tamamı (çözümlenmiş metin).
 *
 * Fiyatlar Aralık 2026'da güncellendi; bu yüzden yeni site burada ilk sürümün menü verisiyle
 * (tests/fixtures/menu.legacy.json) derlenir. Böylece test, hesap kurallarının ve mesaj biçiminin
 * değişmediğini kanıtlar. Kullanım: npm run test:parity
 */
import path from 'node:path'
import fs from 'node:fs'
import { chromium } from 'playwright'
import { serve } from './serve.mjs'

const root = path.resolve(import.meta.dirname, '../..')
const menu = JSON.parse(fs.readFileSync(path.join(root, 'tests/fixtures/menu.legacy.json'), 'utf8'))
const nameOf = Object.fromEntries(menu.dishes.map(d => [d.id, d.name]))

/* ---------- Senaryolar: her biri temiz sayfada baştan çalışır ---------- */
const S = []
for (const m of menu.sampleMenus) {
  S.push({ name: `örnek menü: ${m.id} (14 kişi)`, steps: [['guests', '14'], ['sample', m.id], ['allergen']] })
}
S.push(
  { name: 'klasik gün · 37 kişi yazarak', steps: [['sample', 'klasik-gun'], ['guests', '37'], ['allergen']] },
  { name: 'kişi 7 yazılıp bırakılınca 10 olur', steps: [['guests', '7'], ['sample', 'klasik-gun'], ['allergen']] },
  { name: 'adım düğmeleri (+3, −1)', steps: [['sample', 'ayvacik-gun'], ['guestPlus'], ['guestPlus'], ['guestPlus'], ['guestMinus'], ['allergen']] },
  {
    name: 'çeşitler + yemek başı kişi + kurulum',
    steps: [['guests', '12'], ['dish', 'gul-boregi'], ['flavor', 'gul-boregi', 'Ispanaklı'], ['flavor', 'gul-boregi', 'Patatesli'],
      ['dish', 'kurabiye-cesitleri'], ['flavor', 'kurabiye-cesitleri', 'Cevizli'], ['flavor', 'kurabiye-cesitleri', 'Tarçınlı'], ['flavor', 'kurabiye-cesitleri', 'Tuzlu'], ['flavor', 'kurabiye-cesitleri', 'Portakallı'],
      ['dish', 'kisir'], ['dishQty', 'kisir', '30'], ['delivery', 'kurulum'], ['allergen']],
  },
  {
    name: 'söz çikolatası + servisli 5 saat + form alanları',
    steps: [['sample', 'klasik-isteme'], ['dish', 'soz-cikolatasi'], ['choc', '125'], ['delivery', 'servisli'], ['hours', '5'],
      ['select', '#event-type', 'Nişan'], ['date', '2027-01-15'], ['select', '#event-region', 'Ayvacık çevresi'], ['note', '  Teslim saati 14.00 olsun, böreklerden biri az tuzlu olsun  '], ['allergen']],
  },
  { name: 'söz çikolatası 20 yazılınca 50 olur; adım ±10', steps: [['dish', 'soz-cikolatasi'], ['choc', '20'], ['chocPlus'], ['chocPlus'], ['dish', 'lokum-tabagi'], ['dish', 'limonata'], ['allergen']] },
  { name: 'servis süresi 1 yazılınca 2 olur', steps: [['sample', 'aksam-davet'], ['delivery', 'servisli'], ['hours', '1'], ['allergen']] },
  {
    name: 'kişi sayısı değişince özel yemek kişisi sınırlanır',
    steps: [['guests', '25'], ['sample', 'aksam-davet'], ['dishQty', 'tavuklu-pilav', '30'], ['dishQty', 'mercimek-corbasi', '12'], ['guests', '12'], ['allergen']],
  },
  { name: 'özel kişi toplamla eşitlenince toplamı izler', steps: [['sample', 'klasik-gun'], ['dishQty', 'kisir', '20'], ['guests', '20'], ['guests', '30'], ['allergen']] },
  { name: 'hediye: 6 çeşit (içecek hariç)', steps: [['sample', 'klasik-gun'], ['dish', 'ayran'], ['dish', 'haydari'], ['allergen']] },
  { name: 'hediye eşiği altında: 5 çeşit + içecek', steps: [['sample', 'klasik-gun'], ['dish', 'ayran'], ['allergen']] },
  { name: 'yemek çıkarma', steps: [['sample', 'pastel-baby-shower'], ['dish', 'brownie'], ['dish', 'humus'], ['allergen']] },
  { name: 'pasta: en fazla 2 çeşit', steps: [['dish', 'pasta'], ['flavor', 'pasta', 'Vanilyalı'], ['flavor', 'pasta', 'Çikolatalı'], ['flavor', 'pasta', 'Mevsim meyveli'], ['dish', 'sutlac'], ['dish', 'revani'], ['flavor', 'revani', 'Sade'], ['allergen']] },
  { name: 'uyarı: 2 çeşit', steps: [['dish', 'kisir'], ['dish', 'haydari'], ['allergen']] },
  { name: 'uyarı: çeşit seçilmemiş', steps: [['dish', 'kisir'], ['dish', 'haydari'], ['dish', 'gul-boregi'], ['dish', 'kek'], ['allergen']] },
  { name: 'uyarı: alerjen onayı yok', steps: [['sample', 'klasik-gun']] },
  { name: 'alerjensiz ürünler', steps: [['dish', 'yoresel-zeytin'], ['dish', 'suzme-bal'], ['dish', 'limonata'], ['allergen']] },
)

/* ---------- Sürücüler ---------- */
async function setInput(page, sel, value) {
  await page.fill(sel, value)
  await page.$eval(sel, el => el.blur())
}

const legacy = {
  async dishCard(page, id) {
    const name = nameOf[id]
    return page.evaluateHandle((n) => [...document.querySelectorAll('.dish-card')].find(c => c.querySelector('.dish-name')?.textContent === n), name)
  },
  async run(page, [op, a, b]) {
    switch (op) {
      case 'guests': return setInput(page, '#builder-guests', a)
      case 'guestPlus': return page.click('#guest-plus')
      case 'guestMinus': return page.click('#guest-minus')
      case 'sample': return page.click(`.edit-sample-btn[data-menu-id="${a}"]`)
      case 'dish': return (await this.dishCard(page, a)).asElement().click({ position: { x: 12, y: 12 } })
      case 'flavor': return (await this.dishCard(page, a)).asElement().$(`.flavor-chip[data-flavor="${b}"]`).then(el => el.click({ force: true }).catch(() => {}))
      case 'dishQty': { const c = (await this.dishCard(page, a)).asElement(); const i = await c.$('.dish-qty-input'); await i.fill(b); return i.evaluate(el => el.blur()) }
      case 'choc': return setInput(page, '#choc-qty-input', a)
      case 'chocPlus': return page.click('#choc-plus')
      case 'delivery': return page.$eval(`input[name="delivery_type"][value="${a}"]`, el => el.click())
      case 'hours': return setInput(page, '#servis-hours-input', a)
      case 'select': return page.selectOption(a, b)
      case 'date': return page.fill('#event-date', a)
      case 'note': return page.fill('#event-note', a)
      case 'allergen': return page.$eval('#alg-confirm', el => { if (!el.checked) el.click() })
    }
  },
  read: page => page.evaluate(() => {
    const send = document.getElementById('send-wa-btn')
    const href = send.getAttribute('href')
    const warn = document.getElementById('min-items-warning')
    return {
      total: document.getElementById('sum-grand-total').textContent.trim(),
      deposit: document.getElementById('sum-deposit').textContent.trim(),
      food: document.getElementById('sum-food-total').textContent.trim(),
      warning: warn.style.display === 'none' ? '' : warn.textContent.trim(),
      message: href.startsWith('https://wa.me/') ? decodeURIComponent(href.split('?text=')[1]) : null,
      href: href.startsWith('https://wa.me/') ? href : null,
    }
  }),
}

const modern = {
  async run(page, [op, a, b]) {
    switch (op) {
      case 'guests': return setInput(page, '#builder-guests', a)
      case 'guestPlus': return page.click('#builder-guests + button')
      case 'guestMinus': return page.locator('.guest-bar .stepper button').first().click()
      case 'sample': return page.click(`button[data-menu-id="${a}"]`)
      case 'dish': return page.click(`[data-dish="${a}"] .dish-main`)
      case 'flavor': return page.locator(`[data-dish="${a}"] .chip`, { hasText: new RegExp(`^${b}$`) }).click({ force: true }).catch(() => {})
      case 'dishQty': return setInput(page, `#qty-${a}`, b)
      case 'choc': return setInput(page, '#qty-soz-cikolatasi', a)
      case 'chocPlus': return page.click('#qty-soz-cikolatasi + button')
      case 'delivery': return page.$eval(`input[name="delivery_type"][value="${a}"]`, el => el.click())
      case 'hours': return setInput(page, '#servis-hours-input', a)
      case 'select': return page.selectOption(a, b)
      case 'date': return page.fill('#event-date', a)
      case 'note': return page.fill('#event-note', a)
      case 'allergen': return page.$eval('#alg-confirm', el => { if (!el.checked) el.click() })
    }
  },
  read: page => page.evaluate(() => {
    const href = document.getElementById('send-wa-btn').getAttribute('href')
    const rows = [...document.querySelectorAll('#ozet-paneli .calc .row')]
    return {
      total: document.querySelector('[data-total]').textContent.trim(),
      deposit: rows.find(r => r.textContent.includes('kaporası')).lastElementChild.textContent.trim(),
      food: rows.find(r => r.textContent.includes('Yemekler toplamı')).lastElementChild.textContent.trim(),
      warning: document.getElementById('gonder-uyari').textContent.trim(),
      message: href.startsWith('https://wa.me/') ? decodeURIComponent(href.split('?text=')[1]) : null,
      href: href.startsWith('https://wa.me/') ? href : null,
    }
  }),
}

/* ---------- Çalıştır ---------- */
const A = await serve(path.join(root, 'legacy'))
const B = await serve(path.join(root, '.output-legacy/public'))
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })

async function play(base, driver, sc) {
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  for (const st of sc.steps) {
    await driver.run(page, st)
    await page.waitForTimeout(40)
  }
  await page.waitForTimeout(80)
  const r = await driver.read(page)
  await page.close()
  return { ...r, errors }
}

let pass = 0
const fails = []
for (const sc of S) {
  const [a, b] = await Promise.all([play(A.url, legacy, sc), play(B.url, modern, sc)])
  const keys = ['total', 'deposit', 'food', 'warning', 'href']
  const diff = keys.filter(k => a[k] !== b[k])
  if (a.errors.length || b.errors.length) diff.push('errors')
  if (!diff.length) {
    pass++
    console.log(`✓ ${sc.name}  →  ${b.total} · kapora ${b.deposit}${b.message ? '' : '  · ' + b.warning}`)
  } else {
    fails.push(sc.name)
    console.log(`✗ ${sc.name}`)
    for (const k of diff) console.log(`    ${k}:\n      eski: ${JSON.stringify(k === 'href' ? a.message : a[k])}\n      yeni: ${JSON.stringify(k === 'href' ? b.message : b[k])}`)
  }
}
console.log(`\n${pass}/${S.length} senaryo birebir aynı.`)
if (process.env.PARITY_SAMPLE) {
  const r = await play(B.url, modern, S.find(s => s.name.startsWith('söz çikolatası + servisli')))
  console.log('\nÖrnek WhatsApp mesajı (yeni site):\n' + r.message)
}
await browser.close()
A.close(); B.close()
process.exit(fails.length ? 1 : 0)
