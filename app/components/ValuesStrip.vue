<script setup lang="ts">
/* Mutfağımızın temel ilkeleri — eski sitedeki güven şeridi metinleri */
const ITEMS = [
  { icon: 'hand', title: 'El emeği ve özenli malzemeler', text: 'Doğal malzemeler, yılların tecrübesi ve kendi el emeğimizle her lezzeti özenle hazırlıyoruz.' },
  { icon: 'sparkles', title: 'Her sipariş davetinize özel, taze hazırlanır', text: 'Beklemiş ürün değil; tüm ikramlar davetinize özel, taze ve özenli bir şekilde hazırlanır.' },
  { icon: 'truck', title: 'Ayvacık ve çevresine teslimat', text: "Ayvacık merkez dışındaki adresler için mesafeye göre ek ücret uygulanır, WhatsApp'tan bilgi alabilirsiniz. Ayvacık merkezden gel-al da mümkündür." },
]
</script>

<template>
  <section class="values" aria-label="Mutfağımızın temel ilkeleri">
    <div class="container-x grid-3">
      <article v-for="(it, i) in ITEMS" :key="it.title" v-reveal="i * 120" class="value reveal">
        <span class="value-num num" aria-hidden="true">0{{ i + 1 }}</span>
        <span class="value-icon"><AppIcon :name="it.icon" :size="22" /></span>
        <h2 class="value-title">{{ it.title }}</h2>
        <p class="value-text">{{ it.text }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.values { padding: 80px 0 40px; }
@media (min-width: 1024px) { .values { padding: 112px 0 48px; } }
.grid-3 { display: grid; gap: 48px; }
@media (min-width: 900px) { .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; } }
.value { position: relative; padding-top: 24px; border-top: 1px solid var(--color-line-strong); }
.value::before { content: ""; position: absolute; left: 0; top: -1px; height: 2px; width: 100%; background: var(--color-kiremit-600); transform: scaleX(0); transform-origin: left; transition: transform 1.2s var(--ease-out) .3s; }
.value.in::before, html:not(.js) .value::before { transform: scaleX(.25); }
.value:hover::before { transform: scaleX(1); transition-delay: 0s; }
.value-num { position: absolute; right: 0; top: 16px; font: 500 64px/1 var(--font-display); color: var(--color-line); transition: color var(--dur-3) var(--ease-out); }
.value:hover .value-num { color: var(--color-zeytin-200); }
.value-icon { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--color-zeytin-100); color: var(--color-zeytin-700); transition: transform var(--dur-3) var(--ease-spring); }
.value:hover .value-icon { transform: rotate(-12deg) scale(1.08); }
.value-title { margin-top: 24px; max-width: 16em; font: 500 24px/30px var(--font-display); letter-spacing: -.01em; }
.value-text { margin-top: 12px; font-size: 15px; line-height: 24px; color: var(--color-ink-muted); max-width: 34em; }
</style>
