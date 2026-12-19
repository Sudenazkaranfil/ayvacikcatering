/**
 * Lighthouse (mobil) ölçümü: derlenmiş siteyi yerelde sunar ve 4 kategoriyi ölçer.
 * Kullanım: npm run build && npm run lighthouse
 * Rapor: docs/lighthouse-mobil.html
 */
import path from 'node:path'
import fs from 'node:fs'
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { serve } from '../tests/e2e/serve.mjs'

const root = path.resolve(import.meta.dirname, '..')
const { url, close } = await serve(path.join(root, '.output/public'))
const chromePath = process.env.CHROME_PATH || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'
const chrome = await launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox'] })
const runs = Number(process.env.RUNS || 5)
const scores = []
let last
for (let i = 0; i < runs; i++) {
  last = await lighthouse(url + '/', { port: chrome.port, output: 'html', logLevel: 'error', formFactor: 'mobile', screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75 } })
  const c = last.lhr.categories
  scores.push(Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round(v.score * 100)])))
}
const med = k => scores.map(s => s[k]).sort((a, b) => a - b)[Math.floor(runs / 2)]
const keys = Object.keys(scores[0])
console.log('Çalıştırmalar:', scores.map(s => keys.map(k => s[k]).join('/')).join('  '))
console.log('Ortanca:', keys.map(k => `${k} ${med(k)}`).join(' · '))
const a = last.lhr.audits
console.log(`LCP ${a['largest-contentful-paint'].displayValue} · TBT ${a['total-blocking-time'].displayValue} · CLS ${a['cumulative-layout-shift'].displayValue} · FCP ${a['first-contentful-paint'].displayValue}`)
for (const [k, v] of Object.entries(a)) if (v.score !== null && v.score < 0.9 && v.scoreDisplayMode !== 'informative' && v.scoreDisplayMode !== 'notApplicable') console.log('  ⚠', k, v.score, v.displayValue || '')
fs.mkdirSync(path.join(root, 'docs'), { recursive: true })
fs.writeFileSync(path.join(root, 'docs/lighthouse-mobil.html'), last.report)
await chrome.kill()
close()
