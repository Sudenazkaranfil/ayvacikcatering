import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://ayvacikcatering.com.tr'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  // Tüm CSS'i HTML'e göm: tek sayfalık site için ek istek yok, ilk boyama hızlanır
  features: { inlineStyles: true },
  nitro: { prerender: { routes: ['/'], crawlLinks: false } },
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
