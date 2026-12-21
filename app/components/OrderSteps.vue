<script setup lang="ts">
const STEPS = [
  { icon: 'list', title: 'Menünü oluştur ya da örnek menüyü düzenle', text: 'En az 10 kişilik davetler için yemeklerini seç, kişi sayını ve teslim şeklini belirle.' },
  { icon: 'wa', title: "WhatsApp'tan gönder", text: 'Oluşan özet mesajını tek dokunuşla gönder veya kopyalayıp bize yaz.' },
  { icon: 'calendar', title: 'Tarihini ayırtalım', text: "Aynı gün içinde müsaitliği, kesin tutarı ve varsa merkez dışı teslimat ücretini netleştirelim. %30 kapora (elden ya da havale) ile tarihiniz size ayrılır, yazılı sipariş onayınızı WhatsApp'tan iletiriz." },
  { icon: 'truck', title: 'Teslim al ya da gel al', text: 'Her sipariş davetinize özel, taze hazırlanır; adresine teslim edilir veya Ayvacık merkezden gelip alabilirsin.' },
]

/* Adımları bağlayan çizgi, sayfa kaydıkça dolar */
const wrap = ref<HTMLElement | null>(null)
const progress = ref(1)
onMounted(() => {
  if (prefersReducedMotion() || !wrap.value) return
  progress.value = 0
  let raf = 0
  const onScroll = () => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      const r = wrap.value!.getBoundingClientRect()
      const start = window.innerHeight * 0.85
      const end = window.innerHeight * 0.35
      progress.value = Math.max(0, Math.min(1, (start - r.top) / (start - end + r.height * 0.6)))
    })
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <section id="siparis" class="section" aria-labelledby="siparis-title">
    <div class="container-x">
      <div class="section-head">
        <div v-reveal class="reveal-lines">
          <p class="eyebrow">Adım adım rezervasyon · Kolay ve doğrudan iletişim</p>
          <h2 id="siparis-title" class="display-lg">
            <span class="line"><span style="--i:0">Nasıl <em>sipariş</em></span></span>
            <span class="line"><span style="--i:1">verilir?</span></span>
          </h2>
        </div>
      </div>

      <div ref="wrap" class="steps-wrap" :style="{ '--p': progress }">
        <span class="rail" aria-hidden="true"><span /></span>
        <ol class="steps">
        <li v-for="(s, i) in STEPS" :key="s.title" v-reveal="i * 110" class="step reveal" :class="{ lit: progress >= i / (STEPS.length - 1) - 0.02 }">
          <span class="badge"><AppIcon :name="s.icon" :size="22" /><b class="num">0{{ i + 1 }}</b></span>
          <h3 class="step-title">{{ s.title }}</h3>
          <p class="step-text">{{ s.text }}</p>
        </li>
        </ol>
      </div>

    </div>
  </section>
</template>

<style scoped>
.steps-wrap { position: relative; margin-top: 56px; }
.steps { position: relative; display: grid; gap: 40px; padding-left: 72px; }
@media (min-width: 900px) { .steps { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; padding-left: 0; padding-top: 0; } }
.rail { position: absolute; left: 27px; top: 28px; bottom: 28px; width: 2px; background: var(--color-line); border-radius: 2px; }
.rail span { position: absolute; inset: 0; background: linear-gradient(180deg, var(--color-zeytin-600), var(--color-kiremit-600)); transform-origin: top; transform: scaleY(var(--p)); border-radius: inherit; }
@media (min-width: 900px) {
  .rail { left: 28px; right: calc(25% - 4px); top: 27px; bottom: auto; width: auto; height: 2px; }
  .rail span { background: linear-gradient(90deg, var(--color-zeytin-600), var(--color-kiremit-600)); transform-origin: left; transform: scaleX(var(--p)); }
}
.step { position: relative; }
.badge { position: absolute; left: -72px; top: 0; width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; background: var(--color-kaymak); border: 1px solid var(--color-line-strong); color: var(--color-ink-muted); transition: background-color .5s var(--ease-out), color .5s, border-color .5s, transform .6s var(--ease-spring), box-shadow .5s; }
@media (min-width: 900px) { .badge { position: relative; left: 0; } }
.badge b { position: absolute; right: -6px; top: -6px; min-width: 24px; height: 24px; padding: 0 6px; border-radius: 999px; display: grid; place-items: center; background: var(--color-keten); border: 1px solid var(--color-line-strong); font-size: 11px; font-weight: 700; color: var(--color-ink); }
.lit .badge { background: var(--color-zeytin-700); border-color: var(--color-zeytin-700); color: #fff; transform: scale(1.06); box-shadow: 0 0 0 6px rgb(61 90 51 / .12); }
.lit .badge b { background: var(--color-kiremit-600); border-color: var(--color-kiremit-600); color: #fff; }
.step-title { font: 500 22px/28px var(--font-display); letter-spacing: -.01em; }
@media (min-width: 900px) { .step-title { margin-top: 24px; } }
.step-text { margin-top: 8px; font-size: 15px; line-height: 24px; color: var(--color-ink-muted); }

</style>
