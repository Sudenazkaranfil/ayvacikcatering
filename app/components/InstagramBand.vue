<script setup lang="ts">
import { INSTAGRAM_FEED_URL, INSTAGRAM_POST_COUNT, SITE } from '~/data/site'

/**
 * Instagram'dan son paylaşımlar — her ziyarette canlı çekilir.
 * Kaynak: Behold.so JSON akışı (Instagram'ın resmî API'si üzerinden, erişim anahtarı sitede tutulmaz).
 * Akış ayarlı değilse ya da okunamazsa bölüm hiç çizilmez.
 */
interface Post { id: string, href: string, img: string, alt: string, video: boolean }

const posts = ref<Post[]>([])
const root = ref<HTMLElement | null>(null)

function normalize(raw: any): Post[] {
  const list: any[] = Array.isArray(raw) ? raw : (raw?.posts ?? [])
  return list.slice(0, INSTAGRAM_POST_COUNT).map((p) => {
    const video = p.mediaType === 'VIDEO'
    const img = p.sizes?.medium?.mediaUrl || p.sizes?.small?.mediaUrl || (video ? p.thumbnailUrl : p.mediaUrl) || p.mediaUrl
    const cap = (p.prunedCaption || p.caption || '').replace(/\s+/g, ' ').trim()
    return { id: String(p.id), href: p.permalink, img, video, alt: cap ? cap.slice(0, 140) : 'Ayvacık Catering Instagram paylaşımı' }
  }).filter(p => p.img && p.href)
}

onMounted(async () => {
  if (!INSTAGRAM_FEED_URL) return
  try {
    const res = await fetch(INSTAGRAM_FEED_URL, { cache: 'no-cache' })
    if (res.ok) posts.value = normalize(await res.json())
  }
  catch { /* akış okunamazsa bölüm gizli kalır */ }
})
</script>

<template>
  <section v-if="posts.length" id="bugunun-sunumu" ref="root" class="ig on-dark" aria-labelledby="ig-title">
    <div class="container-x ig-wrap">
      <div class="ig-head">
        <div v-reveal class="reveal-lines">
          <p class="eyebrow eyebrow-light">Instagram · <span class="handle-tt">@{{ SITE.instagram }}</span></p>
          <h2 id="ig-title" class="display-lg">
            <span class="line"><span style="--i:0">Mutfağımızdan</span></span>
            <span class="line"><span style="--i:1"><em>son paylaşımlar</em></span></span>
          </h2>
        </div>
        <a :href="SITE.instagramUrl" target="_blank" rel="noopener noreferrer" class="btn btn-light">
          <AppIcon name="instagram" :size="18" />@{{ SITE.instagram }}'i takip et<AppIcon name="arrow" class="icon-arrow" />
        </a>
      </div>

      <ul class="grid">
        <li v-for="(p, i) in posts" :key="p.id" class="cell" :style="`--k:${i}`">
          <a :href="p.href" target="_blank" rel="noopener noreferrer" class="tile">
            <img :src="p.img" :alt="p.alt" loading="lazy" decoding="async" width="600" height="600">
            <span v-if="p.video" class="badge" aria-label="Video">▶</span>
            <span class="over" aria-hidden="true"><AppIcon name="instagram" :size="28" /></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ig { position: relative; overflow: hidden; padding: 96px 0; color: #F4EFE4; background: var(--color-zeytin-900); }
.ig::after { content: ""; position: absolute; width: 640px; height: 640px; right: -200px; top: -240px; border-radius: 50%; background: radial-gradient(closest-side, rgb(176 74 34 / .35), transparent); pointer-events: none; }
@media (min-width: 1024px) { .ig { padding: 128px 0; } }
.ig .container-x { position: relative; z-index: 1; }
.ig-head { display: grid; gap: 24px; align-items: end; }
@media (min-width: 900px) and (max-width: 1023px) { .ig-head { grid-template-columns: 1fr auto; } }
@media (min-width: 1024px) {
  .ig-wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: center; }
  .ig-head { justify-items: start; gap: 32px; }
  .grid { margin-top: 0; }
}
.ig h2 { margin-top: 16px; }
.handle-tt { text-transform: none; letter-spacing: .04em; }
.grid { margin-top: 40px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
@media (min-width: 640px) { .grid { gap: 12px; } }
@media (max-width: 639px) { .tile { border-radius: 8px; } }
.tile { position: relative; display: block; overflow: hidden; aspect-ratio: 1; border-radius: var(--radius-md); background: var(--color-zeytin-700); }
.tile img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease-out); }
.tile:hover img { transform: scale(1.06); }
.over { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; background: rgb(34 52 30 / .45); opacity: 0; transition: opacity var(--dur-2); }
.tile:hover .over, .tile:focus-visible .over { opacity: 1; }
.badge { position: absolute; right: 10px; top: 10px; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: rgb(0 0 0 / .45); color: #fff; font-size: 11px; }
@media (prefers-reduced-motion: no-preference) {
  .cell { animation: fade-up .7s var(--ease-out) backwards; animation-delay: calc(var(--k) * 60ms); }
}
</style>
