<script setup lang="ts">
import { SITE } from '~/data/site'
import { GENERAL_GREETING, whatsAppHref } from '~/utils/pricing'

const waHref = whatsAppHref(GENERAL_GREETING)
const WORD = 'Ayvacık Catering'.split('')
function toTop() { window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }) }
</script>

<template>
  <footer class="ftr on-dark">
    <div class="container-x">
      <div class="ftr-cta">
        <p class="ftr-cta-text">Sofranızı birlikte kuralım.</p>
        <div class="ftr-cta-actions">
          <a href="#kendi-menun" class="btn btn-light">Menünü oluştur<AppIcon name="arrow" class="icon-arrow" /></a>
          <a :href="waHref" target="_blank" rel="noopener noreferrer" class="btn btn-wa"><AppIcon name="wa" :size="18" />WhatsApp'tan yaz</a>
        </div>
      </div>

      <div class="ftr-grid">
        <div>
          <p class="ftr-brand"><span class="ftr-mark" aria-hidden="true"><OliveBranch /></span>Ayvacık Catering</p>
          <p class="ftr-about">
            Çanakkale Ayvacık’ta anne ve kızları tarafından kurulan; her siparişi davetinize özel, taze ve özenli bir
            şekilde hazırlayan ev yapımı catering mutfağı.
          </p>
        </div>
        <div>
          <h2 class="ftr-h">İletişim</h2>
          <ul class="ftr-links">
            <li><a :href="waHref" target="_blank" rel="noopener noreferrer" class="link-u"><AppIcon name="wa" :size="16" />WhatsApp Sipariş Hattı · {{ SITE.phoneDisplay }}</a></li>
            <li><a :href="SITE.instagramUrl" target="_blank" rel="noopener noreferrer" class="link-u"><AppIcon name="instagram" :size="16" />@{{ SITE.instagram }}</a></li>
            <li><a :href="`mailto:${SITE.email}`" class="link-u"><AppIcon name="mail" :size="16" />{{ SITE.email }}</a></li>
            <li><span><AppIcon name="pin" :size="16" />Ayvacık Merkez, Çanakkale</span></li>
          </ul>
        </div>
        <div>
          <h2 class="ftr-h">Teslimat ve Gel-Al</h2>
          <p class="ftr-about">
            Ayvacık ve çevresine teslimat. Ayvacık merkez dışındaki adresler için mesafeye göre ek ücret uygulanır,
            WhatsApp'tan bilgi alabilirsiniz. Ayvacık merkezden gel-al da mümkündür.
          </p>
        </div>
      </div>

      <p v-reveal class="wordmark" aria-hidden="true">
        <span v-for="(ch, i) in WORD" :key="i" :style="`--i:${i}`">{{ ch === ' ' ? '\u00A0' : ch }}</span>
      </p>

      <div class="ftr-bottom">
        <p>© 2026 Ayvacık Catering · Tüm hakları saklıdır.</p>
        <nav aria-label="Alt menü" class="ftr-nav">
          <a href="#paketler" class="link-u">Paketler</a>
          <a href="#menuler" class="link-u">Örnek Menüler</a>
          <a href="#kendi-menun" class="link-u">Kendi Menünü Oluştur</a>
        </nav>
        <button type="button" class="to-top" aria-label="Sayfanın başına dön" @click="toTop"><AppIcon name="up" :size="18" /></button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ftr { position: relative; overflow: hidden; padding: 80px 0 112px; background: var(--color-zeytin-950); color: #E9E3D6; }
@media (min-width: 1024px) { .ftr { padding: 96px 0 40px; } }
.ftr::before { content: ""; position: absolute; inset: 0; background: var(--linen); opacity: .4; mix-blend-mode: overlay; pointer-events: none; }
.ftr > * { position: relative; }
.ftr-cta { display: grid; gap: 24px; padding-bottom: 56px; border-bottom: 1px solid rgb(233 227 214 / .14); }
@media (min-width: 900px) { .ftr-cta { grid-template-columns: 1fr auto; align-items: center; } }
.ftr-cta-text { font: italic 500 40px/44px var(--font-display); letter-spacing: -.02em; color: #fff; }
@media (min-width: 768px) { .ftr-cta-text { font-size: 56px; line-height: 60px; } }
.ftr-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.btn-wa { background: transparent; color: #fff; border-color: rgb(233 227 214 / .35); }
.btn-wa::before { background: var(--color-wa); }
.btn-wa:hover { border-color: var(--color-wa); }
.ftr-grid { display: grid; gap: 40px; padding-top: 56px; }
@media (min-width: 900px) { .ftr-grid { grid-template-columns: 1.2fr 1fr 1fr; gap: 48px; } }
.ftr-brand { display: flex; align-items: center; gap: 12px; font: 500 28px/32px var(--font-display); color: #fff; }
.ftr-mark { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--color-zeytin-700); color: #EFE3CF; }
.ftr-mark svg { width: 30px; height: 30px; }
.ftr-about { margin-top: 16px; max-width: 40ch; font-size: 14px; line-height: 22px; color: #C9C2B3; }
.ftr-h { font: 500 20px/24px var(--font-display); color: #fff; }
.ftr-links { margin-top: 16px; display: grid; gap: 12px; font-size: 14px; line-height: 20px; }
.ftr-links a, .ftr-links span { display: inline-flex; align-items: center; gap: 10px; color: #E9E3D6; padding-block: 2px; }
.ftr-links .icon { color: var(--color-seftali); }
.wordmark { margin-top: 72px; display: flex; justify-content: center; overflow: hidden; font: 500 clamp(44px, 13.2vw, 184px)/1 var(--font-display); letter-spacing: -.04em; color: rgb(242 203 174 / .16); white-space: nowrap; user-select: none; }
.wordmark span { display: inline-block; transition: color .6s; }
.wordmark:hover span { color: rgb(242 203 174 / .32); }
.ftr-bottom { margin-top: 40px; padding-top: 24px; border-top: 1px solid rgb(233 227 214 / .14); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; font-size: 13px; color: #C9C2B3; }
.ftr-nav { display: flex; flex-wrap: wrap; gap: 8px 20px; }
.ftr-nav a { padding-block: 4px; }
.to-top { width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgb(233 227 214 / .3); background: transparent; color: #fff; display: grid; place-items: center; cursor: pointer; transition: background-color var(--dur-2), transform var(--dur-2) var(--ease-out); }
.to-top:hover { background: var(--color-zeytin-700); transform: translateY(-4px); }
@media (prefers-reduced-motion: no-preference) {
  .js .wordmark span { transform: translateY(105%); transition: transform 1s var(--ease-out), color .6s; transition-delay: calc(var(--i) * 40ms); }
  .js .wordmark.in span { transform: none; }
}
</style>
