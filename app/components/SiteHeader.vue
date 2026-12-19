<script setup lang="ts">
import { GENERAL_GREETING, whatsAppHref } from '~/utils/pricing'

const NAV = [
  { href: '#paketler', label: 'Paketler' },
  { href: '#menuler', label: 'Örnek menüler' },
  { href: '#kendi-menun', label: 'Menünü oluştur' },
  { href: '#biz-kimiz', label: 'Hikâyemiz' },
  { href: '#siparis', label: 'Sipariş' },
]
const waHref = whatsAppHref(GENERAL_GREETING)

const scrolled = ref(false)
const progress = ref(0)
const open = ref(false)
const active = ref('')
const navEl = ref<HTMLElement | null>(null)
const pill = reactive({ x: 0, w: 0, show: false })
const hovering = ref<string | null>(null)

function movePill(href: string | null) {
  const nav = navEl.value
  if (!nav || !href) { pill.show = false; return }
  const a = nav.querySelector<HTMLElement>(`a[href="${href}"]`)
  if (!a) { pill.show = false; return }
  pill.x = a.offsetLeft
  pill.w = a.offsetWidth
  pill.show = true
}
watch([hovering, active], () => movePill(hovering.value || active.value))

let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const y = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    scrolled.value = y > 8
    progress.value = max > 0 ? y / max : 0
    ticking = false
  })
}

let spy: IntersectionObserver | null = null
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  // Bulunulan bölümü menüde işaretle
  spy = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) active.value = '#' + e.target.id
  }, { rootMargin: '-45% 0px -50% 0px' })
  for (const n of NAV) {
    const el = document.querySelector(n.href)
    if (el) spy.observe(el)
  }
  const top = document.getElementById('giris')
  if (top) {
    new IntersectionObserver(([e]) => { if (e?.isIntersecting) active.value = '' }, { rootMargin: '-45% 0px -50% 0px' }).observe(top)
  }
})
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); spy?.disconnect() })

// Çekmece açıkken sayfa kaymasın; Esc ile kapansın
watch(open, (v) => { if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : '' })
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') open.value = false }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="hdr" :class="{ scrolled, open }">
    <a class="sr-only-focusable skip" href="#icerik">İçeriğe geç</a>
    <div class="container-x hdr-inner">
      <a href="#giris" class="brand" aria-label="Ayvacık Catering, sayfanın başına dön" @click="open = false">
        <span class="brand-mark" aria-hidden="true"><OliveBranch /></span>
        <span class="brand-name">Ayvacık Catering<small>Ev yemekleri · İkram</small></span>
      </a>

      <nav ref="navEl" class="nav" aria-label="Ana menü" @mouseleave="hovering = null">
        <span class="nav-pill" aria-hidden="true" :style="{ transform: `translateX(${pill.x}px)`, width: pill.w + 'px', opacity: pill.show ? 1 : 0 }" />
        <a
          v-for="n in NAV" :key="n.href" :href="n.href" :aria-current="active === n.href ? 'location' : undefined"
          @mouseenter="hovering = n.href" @focus="hovering = n.href" @blur="hovering = null"
        >{{ n.label }}</a>
      </nav>

      <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm hdr-cta">
        <AppIcon name="wa" :size="16" />WhatsApp'tan yaz
      </a>

      <button
        type="button" class="menu-btn" :aria-expanded="open" aria-controls="mobil-menu"
        :aria-label="open ? 'Menüyü kapat' : 'Menüyü aç'" @click="open = !open"
      >
        <span class="burger" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </div>
    <div class="progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />

    <!-- Mobil çekmece -->
    <div id="mobil-menu" class="drawer" :class="{ show: open }" :inert="!open">
      <nav aria-label="Mobil menü" class="drawer-nav">
        <a v-for="(n, i) in NAV" :key="n.href" :href="n.href" :style="`--i:${i}`" @click="open = false">
          <span class="drawer-num num">0{{ i + 1 }}</span>{{ n.label }}
        </a>
      </nav>
      <div class="drawer-foot" style="--i:6">
        <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-block">
          <AppIcon name="wa" :size="18" />WhatsApp'tan yaz
        </a>
        <p class="drawer-meta">Ayvacık Merkez, Çanakkale · 0541 960 58 28</p>
      </div>
      <OliveBranch variant="long" class="drawer-branch" />
    </div>
  </header>
</template>

<style scoped>
.skip { position: absolute; left: 16px; top: 8px; z-index: 60; padding: 8px 16px; border-radius: 999px; background: var(--color-zeytin-700); color: #fff; font-weight: 600; }

.hdr { position: sticky; top: 0; z-index: 40; border-bottom: 1px solid transparent; transition: background-color var(--dur-2), border-color var(--dur-2); }
.hdr.scrolled { background: rgb(247 241 230 / .86); backdrop-filter: saturate(150%) blur(14px); -webkit-backdrop-filter: saturate(150%) blur(14px); border-bottom-color: var(--color-line); }
.hdr.open { background: var(--color-keten); border-bottom-color: transparent; }
.hdr-inner { position: relative; z-index: 2; height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 24px; transition: height var(--dur-2) var(--ease-out); }
@media (min-width: 1024px) { .hdr-inner { height: 88px; } .hdr.scrolled .hdr-inner { height: 72px; } }

.brand { display: flex; align-items: center; gap: 12px; }
.brand-mark { width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center; background: var(--color-zeytin-700); color: #EFE3CF; transition: transform var(--dur-3) var(--ease-out); }
.brand:hover .brand-mark { transform: rotate(-14deg) scale(1.05); }
.brand-mark svg { width: 28px; height: 28px; }
.brand-name { font: 600 19px/1 var(--font-display); letter-spacing: -.01em; }
.brand-name small { display: block; margin-top: 4px; font: 500 11px/1 var(--font-body); letter-spacing: .14em; text-transform: uppercase; color: var(--color-ink-muted); }

.nav { position: relative; display: none; gap: 4px; padding: 4px; font-size: 15px; font-weight: 500; color: var(--color-ink-muted); }
.nav a { position: relative; z-index: 1; padding: 8px 16px; border-radius: 999px; transition: color var(--dur-1); }
.nav a:hover, .nav a[aria-current] { color: var(--color-ink); }
.nav a[aria-current]::after { content: ""; position: absolute; left: 50%; bottom: 2px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--color-kiremit-600); }
.nav-pill { position: absolute; z-index: 0; top: 4px; left: 0; height: calc(100% - 8px); border-radius: 999px; background: var(--color-kaymak); box-shadow: var(--shadow-1); transition: transform var(--dur-2) var(--ease-out), width var(--dur-2) var(--ease-out), opacity var(--dur-1); }
.hdr-cta { display: none; }

.menu-btn { position: relative; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--color-line-strong); background: var(--color-kaymak); display: grid; place-items: center; cursor: pointer; }
.burger { position: relative; width: 18px; height: 12px; }
.burger i { position: absolute; left: 0; height: 1.75px; width: 100%; border-radius: 2px; background: currentColor; transition: transform var(--dur-2) var(--ease-out), opacity var(--dur-1), width var(--dur-2) var(--ease-out); }
.burger i:nth-child(1) { top: 0; }
.burger i:nth-child(2) { top: 5px; }
.burger i:nth-child(3) { top: 10px; width: 60%; }
.open .burger i:nth-child(1) { transform: translateY(5px) rotate(45deg); }
.open .burger i:nth-child(2) { opacity: 0; }
.open .burger i:nth-child(3) { width: 100%; transform: translateY(-5px) rotate(-45deg); }
@media (min-width: 1024px) { .nav, .hdr-cta { display: flex; } .menu-btn, .drawer { display: none; } }

.progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: linear-gradient(90deg, var(--color-zeytin-600), var(--color-kiremit-600)); transform-origin: left; transform: scaleX(0); opacity: 0; transition: opacity var(--dur-2); }
.scrolled .progress { opacity: 1; }
.open .progress { opacity: 0; }

/* Çekmece */
.drawer { position: fixed; inset: 64px 0 0; z-index: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; padding: 24px 24px max(24px, env(safe-area-inset-bottom)); overflow: hidden auto; background: var(--color-keten) var(--linen); visibility: hidden; clip-path: inset(0 0 100% 0); transition: clip-path .6s var(--ease-in-out), visibility 0s .6s; }
.drawer.show { visibility: visible; clip-path: inset(0 0 0 0); transition: clip-path .6s var(--ease-in-out), visibility 0s; }
.drawer-nav { display: grid; }
.drawer-nav a { display: flex; align-items: baseline; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--color-line); font: 500 32px/40px var(--font-display); letter-spacing: -.015em; }
.drawer-num { font: 600 12px/1 var(--font-body); color: var(--color-kiremit-700); letter-spacing: .08em; }
.drawer-nav a, .drawer-foot { opacity: 0; transform: translateY(24px); transition: opacity .5s var(--ease-out), transform .6s var(--ease-out); }
.drawer.show .drawer-nav a, .drawer.show .drawer-foot { opacity: 1; transform: none; transition-delay: calc(var(--i) * 60ms + 200ms); }
.drawer-meta { margin-top: 16px; text-align: center; font-size: 13px; color: var(--color-ink-muted); }
.drawer-branch { position: absolute; right: -40px; bottom: 120px; width: 260px; color: var(--color-zeytin-200); pointer-events: none; z-index: -1; }
</style>
