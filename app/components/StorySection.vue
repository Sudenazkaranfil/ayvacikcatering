<script setup lang="ts">
import { STORY_PHOTO } from '~/data/site'
</script>

<template>
  <section id="biz-kimiz" class="section story" aria-labelledby="story-title">
    <OliveBranch v-reveal variant="long" :leaves="11" class="story-branch draw-on" />
    <div class="container-x story-grid" :class="{ 'has-photo': STORY_PHOTO }">
      <div v-if="STORY_PHOTO" v-reveal class="story-photo reveal-scale">
        <img :src="STORY_PHOTO.src" :alt="STORY_PHOTO.alt" loading="lazy" decoding="async" width="800" height="960">
      </div>
      <div v-reveal class="reveal-lines story-head">
        <p class="eyebrow">Hikâyemiz · Ayvacık mutfağımızdan sofranıza</p>
        <h2 id="story-title" class="display-lg">
          <span class="line"><span style="--i:0">Ayvacık’ta bir anne</span></span>
          <span class="line"><span style="--i:1">ve kızlarının kurduğu</span></span>
          <span class="line"><span style="--i:2"><em>ev mutfağı</em></span></span>
        </h2>
      </div>
      <div class="story-body">
        <p v-reveal class="reveal drop">
          Ayvacık Catering, kendi evimizin mutfağında misafir ağırlamayı seven bir anne ve kızlarının ortak emeğiyle doğdu.
          Bizim için iyi yemek; gösterişten uzak, malzemesi temiz, elde açılmış ve gönülden hazırlanmış olandır.
        </p>
        <p v-reveal="100" class="reveal">
          Yılların mutfak tecrübesiyle, en taze malzemeleri seçerek tüm ürünleri özenli ve taze bir şekilde hazırlıyoruz.
          Evimizdeki sofraya ne koyuyorsak, misafirlerinize de aynı özenle sunuyoruz.
        </p>
        <p v-reveal="200" class="reveal">
          Gün düzenleyen kadınlar, kız isteme ve nişan heyecanı yaşayan aileler, baby shower veya doğum günü hazırlığındaki
          anneler ve özellikle yoğun iş temposunda misafirine özenli bir sofra kurmaya vakit bulamayanlar için buradayız.
        </p>
        <p v-reveal="300" class="sign draw-on reveal">
          — Sevgi ve özenle, Ayvacık mutfağımızdan
          <svg viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 9 C 50 3, 110 3, 150 7 S 220 12, 238 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke" style="--d:500ms" /></svg>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story { overflow: hidden; background: linear-gradient(180deg, transparent, rgb(245 226 212 / .6) 15%, rgb(245 226 212 / .6) 85%, transparent); }
.story-branch { position: absolute; right: -60px; top: 64px; width: min(520px, 90vw); color: var(--color-kiremit-600); opacity: .35; pointer-events: none; transform: rotate(8deg); }
.story-grid { position: relative; display: grid; gap: 40px; }
@media (min-width: 1024px) { .story-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 80px; align-items: start; } .story-head { position: sticky; top: calc(var(--header-h) + 48px); } }
.story-head h2 { margin-top: 16px; }
.story-photo img { width: 100%; border-radius: 999px 999px 24px 24px; aspect-ratio: 5 / 6; object-fit: cover; box-shadow: var(--shadow-3); }
.story-body { display: grid; gap: 24px; font-size: 17px; line-height: 30px; color: var(--color-ink-muted); max-width: 36em; }
.drop { color: var(--color-ink); font-size: 19px; line-height: 32px; }
.drop::first-letter { float: left; margin: 6px 12px 0 0; font: 500 76px/.8 var(--font-display); color: var(--color-kiremit-600); }
.sign { position: relative; justify-self: start; margin-top: 8px; font: italic 500 22px/32px var(--font-display); color: var(--color-kiremit-700); }
.sign svg { position: absolute; left: 0; bottom: -10px; width: 100%; height: 12px; color: var(--color-kiremit-600); }
</style>
