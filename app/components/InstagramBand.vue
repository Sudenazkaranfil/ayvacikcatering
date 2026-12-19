<script setup lang="ts">
import { GALLERY, SITE } from '~/data/site'

/* Fotoğraflar gelene kadar: yalnızca Instagram çağrısı ve dekoratif kemer çizimleri.
   Stok fotoğraf "bizim ürünümüz" gibi gösterilmez. */
const band = ref<HTMLElement | null>(null)
onMounted(() => {
  const el = band.value
  if (!el || prefersReducedMotion()) return
  let raf = 0
  const onScroll = () => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height)
      el.style.setProperty('--sp', Math.max(0, Math.min(1, p)).toFixed(3))
    })
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <section id="bugunun-sunumu" ref="band" class="ig on-dark" aria-labelledby="ig-title">
    <div class="container-x ig-grid">
      <div v-reveal class="reveal-lines ig-copy">
        <p class="eyebrow eyebrow-light">Instagram · <span class="handle-tt">@{{ SITE.instagram }}</span></p>
        <h2 id="ig-title" class="display-lg">
          <span class="line"><span style="--i:0">Bugünün</span></span>
          <span class="line"><span style="--i:1"><em>sunumu</em></span></span>
        </h2>
        <p class="ig-text">
          Her gün sipariş veren ailelere hazırladığımız tabakları, kutu düzenimizi ve mutfaktan sıcak kareleri
          Instagram hesabımızda paylaşıyoruz.
        </p>
        <a :href="SITE.instagramUrl" target="_blank" rel="noopener noreferrer" class="btn btn-light ig-btn">
          <AppIcon name="instagram" :size="18" />@{{ SITE.instagram }}'i takip et<AppIcon name="arrow" class="icon-arrow" />
        </a>
      </div>

      <div v-if="GALLERY.length" class="gallery">
        <figure v-for="(g, i) in GALLERY" :key="g.src" v-reveal="i * 100" class="g-item reveal">
          <img :src="g.src" :alt="g.alt" loading="lazy" decoding="async" width="640" height="800">
          <figcaption><strong>{{ g.title }}</strong>{{ g.caption }}</figcaption>
        </figure>
      </div>
      <div v-else class="frames" aria-hidden="true">
        <div class="frame f1"><OliveBranch class="f-art" /></div>
        <div class="frame f2"><AppIcon name="cake" :size="56" class="f-art" /></div>
        <div class="frame f3"><AppIcon name="coffee" :size="48" class="f-art" /></div>
        <span class="handle">@{{ SITE.instagram }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ig { position: relative; overflow: hidden; padding: 96px 0; color: #F4EFE4; background: var(--color-zeytin-900); --sp: .5; }
.ig::before { content: ""; position: absolute; inset: 0; background: var(--linen); opacity: .5; mix-blend-mode: overlay; pointer-events: none; }
.ig::after { content: ""; position: absolute; width: 640px; height: 640px; right: -200px; top: -240px; border-radius: 50%; background: radial-gradient(closest-side, rgb(176 74 34 / .35), transparent); pointer-events: none; }
@media (min-width: 1024px) { .ig { padding: 128px 0; } }
.ig-grid { position: relative; z-index: 1; display: grid; gap: 56px; align-items: center; }
@media (min-width: 1024px) { .ig-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; } }
.ig h2 { margin-top: 16px; }
.handle-tt { text-transform: none; letter-spacing: .04em; }
.ig-text { margin-top: 24px; max-width: 30em; font-size: 17px; line-height: 28px; color: #D5DECB; }
.ig-btn { margin-top: 32px; }

.frames { position: relative; height: 380px; }
@media (min-width: 560px) { .frames { height: 440px; } }
.frame { position: absolute; display: grid; place-items: center; border-radius: 999px 999px 20px 20px; border: 1px solid rgb(242 203 174 / .35); background: linear-gradient(180deg, rgb(255 252 246 / .06), rgb(255 252 246 / .02)); color: var(--color-seftali); transition: transform .2s linear; }
.frame::after { content: ""; position: absolute; inset: 8px; border-radius: inherit; border: 1px dashed rgb(242 203 174 / .2); }
.f1 { left: 4%; top: 12%; width: 38%; height: 72%; transform: translateY(calc((var(--sp) - .5) * -60px)); }
.f2 { left: 46%; top: 0; width: 30%; height: 56%; background: var(--color-kiremit-600); border-color: transparent; color: #FFF4EA; transform: translateY(calc((var(--sp) - .5) * 40px)) rotate(4deg); }
.f3 { left: 54%; top: 60%; width: 34%; height: 36%; border-radius: 20px; transform: translateY(calc((var(--sp) - .5) * -30px)) rotate(-3deg); }
.f-art { width: 50%; height: auto; max-width: 120px; }
.f1 .f-art { width: 64%; }
.handle { position: absolute; left: 0; bottom: 0; font: italic 500 28px/1 var(--font-display); color: rgb(242 203 174 / .7); }

.gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.g-item img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: var(--radius-md); }
.g-item figcaption { margin-top: 8px; font-size: 13px; color: #D5DECB; }
.g-item strong { display: block; font: 500 17px/22px var(--font-display); color: #F4EFE4; }
</style>
