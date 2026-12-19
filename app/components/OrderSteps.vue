<script setup lang="ts">
const { availabilityHref } = useBuilder()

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

      <div v-reveal class="notice reveal">
        <div class="notice-icon" aria-hidden="true"><AppIcon name="clock" :size="28" /></div>
        <div class="notice-body">
          <h3 class="notice-title">En az kaç gün önceden haber vermelisiniz?</h3>
          <p>
            Günde yalnızca bir davete hazırlanıyor, her şeyi davetinize özel ve taze hazırlıyoruz. Bu yüzden takvimimiz
            çabuk doluyor, ne kadar erken yazarsanız yer bulma şansınız o kadar artar.
          </p>
          <p class="notice-strong">Davetiniz yakın mı? Yine de yazın, müsait bir günümüz varsa memnuniyetle hazırlarız.</p>
        </div>
        <a id="availability-wa-btn" :href="availabilityHref" target="_blank" rel="noopener noreferrer" class="btn btn-accent notice-btn">
          Müsaitlik sor<AppIcon name="arrow" class="icon-arrow" />
        </a>
      </div>

      <div class="info">
        <article id="kapora" v-reveal class="info-card reveal">
          <span class="info-icon"><AppIcon name="shield" :size="22" /></span>
          <h3 class="info-title">Kapora ve iptal</h3>
          <p>
            Günde yalnızca bir davet aldığımız için tarihiniz, kesin tutarın %30'u kapora olarak ödendiğinde size ayrılır.
            Kalan tutar teslimde ödenir. Ödemeyi Ayvacık'ta elden ya da havale ile yapabilirsiniz; kapora alındığında menü,
            tarih, tutar ve kalan ödemeyi içeren yazılı sipariş onayınızı WhatsApp'tan iletiriz. Yeni kurulmuş bir ev mutfağı
            girişimi olduğumuz için faturalandırma sürecimiz henüz başlamamıştır.
          </p>
          <ul class="info-list">
            <li>Davetinize 2 günden fazla varken yapılan iptallerde kaporanın tamamı iade edilir.</li>
            <li>Son 2 gün içindeki iptallerde, o gün yalnızca size ayrılmış olduğundan kapora iade edilmez.</li>
            <li>Tarih değişikliğinde, yeni tarihte müsaitliğimiz varsa kaporanız aynen geçerlidir.</li>
          </ul>
        </article>
        <article id="alerjen" v-reveal="120" class="info-card reveal">
          <span class="info-icon"><AppIcon name="info" :size="22" /></span>
          <h3 class="info-title">Alerjen bilgisi</h3>
          <p>
            Her yemeğin altında içerdiği alerjenleri (gluten, süt, yumurta, kuruyemiş ve yer fıstığı, susam, soya, hardal,
            kereviz, sülfit) yazdık. Sipariş vermeden önce lütfen bunları okuyun ve misafirlerinizde gıda alerjisi olup
            olmadığını kontrol edin.
          </p>
          <p>
            Ev mutfağımızda bu malzemelerin hepsi kullanıldığı için eser miktarda bulaşma olabilir; tarifler mevsime göre
            küçük farklılıklar gösterebilir. Alerjisi olan bir misafiriniz varsa sipariş vermeden önce WhatsApp'tan bize yazın,
            siparişinizi birlikte değerlendirelim.
          </p>
        </article>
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

.notice { margin-top: 72px; display: grid; gap: 24px; padding: 32px; border-radius: var(--radius-lg); background: var(--color-kaymak); border: 1px solid var(--color-line); box-shadow: var(--shadow-1); }
@media (min-width: 900px) { .notice { grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 32px; padding: 40px; } }
.notice-icon { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; background: var(--color-kiremit-100); color: var(--color-kiremit-700); }
.notice-title { font: 500 26px/32px var(--font-display); letter-spacing: -.01em; }
.notice-body p { margin-top: 8px; font-size: 15px; line-height: 24px; color: var(--color-ink-muted); }
.notice-body .notice-strong { color: var(--color-ink); font-weight: 500; }
.notice-btn { justify-self: start; }

.info { margin-top: 24px; display: grid; gap: 24px; }
@media (min-width: 900px) { .info { grid-template-columns: 1fr 1fr; } }
.info-card { padding: 32px; border-radius: var(--radius-lg); background: var(--color-kaymak); border: 1px solid var(--color-line); font-size: 15px; line-height: 24px; color: var(--color-ink-muted); }
.info-card p + p { margin-top: 12px; }
.info-icon { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--color-zeytin-100); color: var(--color-zeytin-700); }
.info-title { margin: 16px 0 8px; font: 500 26px/32px var(--font-display); letter-spacing: -.01em; color: var(--color-ink); }
.info-list { margin-top: 16px; display: grid; gap: 12px; }
.info-list li { position: relative; padding-left: 28px; color: var(--color-ink); }
.info-list li::before { content: ""; position: absolute; left: 0; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--color-zeytin-600) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center / 10px no-repeat; }
</style>
