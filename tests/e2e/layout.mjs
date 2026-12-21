/**
 * Yerleşim kontrolü: 360/390/768/1280/1440 genişliklerde yatay taşma olmamalı.
 * Ekran görüntülerini tests/e2e/__out__/ içine yazar (SHOTS=docs/after ile docs'a).
 * Kullanım: npm run build && npm run test:layout
 */
import path from 'node:path'
import fs from 'node:fs'
import { chromium } from 'playwright'
import { serve } from './serve.mjs'

const root = path.resolve(import.meta.dirname, '../..')
const out = path.resolve(root, process.env.SHOTS || 'tests/e2e/__out__')
fs.mkdirSync(out, { recursive: true })
const { url, close } = await serve(path.join(root, '.output/public'))
const browser = await chromium.launch()
const WIDTHS = [360, 390, 768, 1280, 1440]
let failed = 0
for (const w of WIDTHS) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 768 ? 800 : 900 }, deviceScaleFactor: Number(process.env.DPR || 1), reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await page.goto(url + '/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  // tüm reveal öğelerini görünür yap (tam sayfa görüntüsü için)
  await page.evaluate(() => document.querySelectorAll('.reveal,.reveal-lines,.reveal-scale,.draw-on,.wordmark').forEach(e => e.classList.add('in')))
  const over = await page.evaluate(() => {
    const W = document.documentElement.clientWidth
    const bad = []
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect()
      if (r.width && (r.right > W + 1 || r.left < -1)) {
        let p = el, clipped = false
        while ((p = p.parentElement)) { const o = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(o.overflowX)) { clipped = true; break } }
        if (!clipped && getComputedStyle(el).position !== 'fixed') bad.push(el.tagName + '.' + el.className.toString().slice(0, 40))
      }
    }
    return { sw: document.documentElement.scrollWidth, W, bad: bad.slice(0, 8) }
  })
  const ok = over.sw <= over.W && over.bad.length === 0 && errors.length === 0
  if (!ok) failed++
  console.log(`${ok ? '✓' : '✗'} ${w}px  scrollWidth=${over.sw}/${over.W}${over.bad.length ? '  taşan: ' + over.bad.join(', ') : ''}${errors.length ? '  hatalar: ' + errors.join(' | ') : ''}`)
  const name = w < 768 ? `mobil-${w}` : w < 1024 ? `tablet-${w}` : `masaustu-${w}`
  await page.screenshot({ path: path.join(out, `${name}-ilk-ekran.png`) })
  // Chromium 16384 pikselden uzun görüntülerin altını boş çizer; o yüzden tam sayfa yalnızca sığarsa alınır.
  const fullH = await page.evaluate(() => document.documentElement.scrollHeight) * Number(process.env.DPR || 1)
  if (fullH <= 16000) await page.screenshot({ path: path.join(out, `${name}-tam.jpg`), fullPage: true, type: 'jpeg', quality: 80 })
  await page.close()
}
await browser.close()
close()
process.exit(failed ? 1 : 0)
