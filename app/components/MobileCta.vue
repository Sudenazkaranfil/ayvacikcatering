<script setup lang="ts">
import { GENERAL_GREETING, formatTL, whatsAppHref } from '~/utils/pricing'

/* Mobil sabit çubuk:
   - seçim yokken: "Menünü oluştur" + WhatsApp
   - seçim varken: canlı özet (çeşit · kişi · hediye) + toplam + "Özeti gör & Gönder" (eski sitedeki çubuk)
   Hero geçilince belirir; özet paneli ekrandayken çekilir (üstünü kapatmasın). */
const { state, summary } = useBuilder()
const waHref = whatsAppHref(GENERAL_GREETING)
const total = useTween(() => summary.value.grandTotal)

const pastHero = ref(false)
const panelVisible = ref(false)
const footerVisible = ref(false)
onMounted(() => {
  const hero = document.getElementById('giris')
  const panel = document.getElementById('ozet-paneli')
  const footer = document.querySelector('footer')
  const onScroll = () => { pastHero.value = !!hero && window.scrollY > hero.offsetHeight * 0.55 }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === panel) panelVisible.value = e.isIntersecting
      if (e.target === footer) footerVisible.value = e.isIntersecting
    }
  }, { rootMargin: '0px 0px -30% 0px' })
  if (panel) io.observe(panel)
  if (footer) io.observe(footer)
  onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); io.disconnect() })
})
const show = computed(() => pastHero.value && !panelVisible.value && !footerVisible.value)
</script>

<template>
  <div class="mcta" :class="{ show, has: summary.count > 0 }" :inert="!show" :aria-hidden="!show" data-fly-target>
    <template v-if="summary.count > 0">
      <div class="m-info">
        <p class="m-meta num">
          <template v-if="summary.menuCount">{{ summary.menuCount }} çeşit · {{ state.guests }} kişi</template><template v-if="summary.boxCount">{{ summary.menuCount ? ' · ' : '' }}{{ summary.boxCount }} kutu</template><span v-if="summary.hasGift" class="m-gift"> · <AppIcon name="gift" :size="12" /> Hediye</span><span v-else-if="summary.showGiftHint" class="m-gift"> · Kurabiyeye {{ summary.giftLeft }} çeşit</span>
        </p>
        <p class="m-total num">{{ formatTL(total) }}</p>
      </div>
      <a href="#ozet-paneli" class="btn btn-primary btn-sm">Özeti gör &amp; Gönder</a>
    </template>
    <template v-else>
      <a href="#kendi-menun" class="btn btn-primary btn-sm m-grow">Menünü oluştur</a>
      <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm m-grow"><AppIcon name="wa" :size="16" class="icon-wa" />WhatsApp</a>
    </template>
  </div>
</template>

<style scoped>
.mcta { position: fixed; left: 12px; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); z-index: 30; display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: 999px; background: rgb(255 252 246 / .94); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid var(--color-line); box-shadow: var(--shadow-3); transform: translateY(calc(100% + 32px)); opacity: 0; transition: transform var(--dur-2) var(--ease-out), opacity var(--dur-2); }
.mcta.show { transform: none; opacity: 1; }
.mcta.has { padding-left: 20px; border-radius: 24px; }
.m-grow { flex: 1; padding-inline: 12px; }
.m-info { flex: 1; min-width: 0; }
.m-meta { font-size: 12px; line-height: 16px; color: var(--color-ink-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.m-gift .icon { display: inline; vertical-align: -1px; }
.m-gift { color: var(--color-kiremit-700); font-weight: 600; }
.m-total { font: 600 20px/24px var(--font-display); color: var(--color-zeytin-700); }
@media (min-width: 1100px) { .mcta { display: none; } }
</style>
