import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://ayvacikcatering.com.tr'

// Eşdeğerlik testi için: MENU_DATA=legacy ile site, ilk sürümün menüsüyle ayrı bir klasöre derlenir
// (tests/fixtures/menu.legacy.json → .output-legacy/public). Yayınlanan site bundan etkilenmez.
const LEGACY = process.env.MENU_DATA === 'legacy'
const LEGACY_MENU = new URL('./tests/fixtures/menu.legacy.json', import.meta.url).pathname

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  ...(LEGACY ? { buildDir: '.nuxt-legacy' } : {}),
  hooks: {
    'vite:extendConfig'(config) {
      if (!LEGACY) return
      const resolve = (config.resolve ||= {}) as { alias?: unknown }
      const cur = resolve.alias
      const list = Array.isArray(cur) ? cur : Object.entries((cur || {}) as Record<string, string>).map(([find, replacement]) => ({ find, replacement }))
      resolve.alias = [{ find: /^~\/data\/menu\.json$/, replacement: LEGACY_MENU }, { find: /\/app\/data\/menu\.json$/, replacement: LEGACY_MENU }, ...list]
    },
  },
  // Tüm CSS'i HTML'e göm: tek sayfalık site için ek istek yok, ilk boyama hızlanır
  features: { inlineStyles: true },
  nitro: { prerender: { routes: ['/'], crawlLinks: false }, ...(LEGACY ? { output: { dir: '.output-legacy' } } : {}) },
  runtimeConfig: { public: { siteUrl: SITE_URL } },
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      link: [
        { rel: 'icon', type: 'image/png', href: '/img/favicon.png' },
        { rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/fraunces.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/figtree.woff2', crossorigin: '' },
      ],
      meta: [{ name: 'theme-color', content: '#F7F1E6' }],
      // Hareket kuralları yalnızca JS çalışıyorsa devreye girer (JS yoksa içerik hep görünür)
      script: [{ innerHTML: 'document.documentElement.classList.add("js")', tagPosition: 'head' }],
    },
  },
})
