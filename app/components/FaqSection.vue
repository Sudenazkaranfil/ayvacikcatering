<script setup lang="ts">
/* Sık sorulanlar: sipariş süresi, kapora, iptal ve alerjen bilgileri tek yerde.
   Yerel <details> kullanılır: JS olmadan da çalışır, klavye ve ekran okuyucu dostudur. */
const open = ref<string | null>('sure')
function toggle(id: string, e: Event) {
  const el = e.currentTarget as HTMLDetailsElement
  // yalnızca kullanıcı etkileşimiyle gelen toggle olayları
  if (el.open) open.value = id
  else if (open.value === id) open.value = null
}
onMounted(() => {
  // #kapora / #alerjen bağlantısıyla gelinirse ilgili soruyu aç
  const h = location.hash.slice(1)
  if (['kapora', 'iptal', 'alerjen', 'sure'].includes(h)) open.value = h
})
</script>

<template>
  <section id="sss" class="section faq" aria-labelledby="sss-title">
    <div class="container-x faq-grid">
      <div v-reveal class="reveal-lines faq-head">
        <p class="eyebrow">Sipariş öncesi bilmeniz gerekenler</p>
        <h2 id="sss-title" class="display-lg">
          <span class="line"><span style="--i:0">Sık</span></span>
          <span class="line"><span style="--i:1"><em>sorulanlar</em></span></span>
        </h2>
      </div>

      <div v-reveal="120" class="list reveal">
        <details id="sure" class="item" :open="open === 'sure'" @toggle="toggle('sure', $event)">
          <summary><span class="q">En az kaç gün önceden haber vermelisiniz?</span><span class="pm" aria-hidden="true" /></summary>
          <div class="a">
            <p>
              Günde yalnızca bir davete hazırlanıyor, her şeyi davetinize özel ve taze hazırlıyoruz. Bu yüzden takvimimiz
              çabuk doluyor, ne kadar erken yazarsanız yer bulma şansınız o kadar artar.
            </p>
            <p class="strong">Davetiniz yakın mı? Yine de yazın, müsait bir günümüz varsa memnuniyetle hazırlarız.</p>
          </div>
        </details>

        <details id="kapora" class="item" :open="open === 'kapora'" @toggle="toggle('kapora', $event)">
          <summary><span class="q">Kapora nasıl ödenir, tarihim nasıl ayrılır?</span><span class="pm" aria-hidden="true" /></summary>
          <div class="a">
            <p>
              Günde yalnızca bir davet aldığımız için tarihiniz, kesin tutarın %30'u kapora olarak ödendiğinde size ayrılır.
              Kalan tutar teslimde ödenir. Ödemeyi Ayvacık'ta elden ya da havale ile yapabilirsiniz; kapora alındığında menü,
              tarih, tutar ve kalan ödemeyi içeren yazılı sipariş onayınızı WhatsApp'tan iletiriz.
            </p>
            <p>Yeni kurulmuş bir ev mutfağı girişimi olduğumuz için faturalandırma sürecimiz henüz başlamamıştır.</p>
          </div>
        </details>

        <details id="iptal" class="item" :open="open === 'iptal'" @toggle="toggle('iptal', $event)">
          <summary><span class="q">İptal ve tarih değişikliği nasıl işler?</span><span class="pm" aria-hidden="true" /></summary>
          <div class="a">
            <ul class="checks">
              <li>Etkinlikten <strong>48 saat öncesine kadar</strong> yapılan iptallerde kaporanın tamamı iade edilir.</li>
              <li>Etkinliğe <strong>48 saatten az</strong> kala yapılan iptallerde, o gün yalnızca size ayrılmış olduğundan kapora iade edilmez.</li>
              <li>Tarih değişikliğinde, yeni tarihte müsaitliğimiz varsa kaporanız aynen geçerlidir.</li>
            </ul>
          </div>
        </details>

        <details id="alerjen" class="item" :open="open === 'alerjen'" @toggle="toggle('alerjen', $event)">
          <summary><span class="q">Alerjen bilgisini nereden görebilirim?</span><span class="pm" aria-hidden="true" /></summary>
          <div class="a">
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
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { padding-top: 0; }
.faq-grid { display: grid; gap: 40px; }
@media (min-width: 1024px) { .faq-grid { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 80px; align-items: start; } .faq-head { position: sticky; top: calc(var(--header-h) + 48px); } }
.faq-head h2 { margin-top: 16px; }
.list { border-top: 1px solid var(--color-line-strong); }
.item { border-bottom: 1px solid var(--color-line-strong); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 24px 0; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
.q { font: 500 22px/28px var(--font-display); letter-spacing: -.01em; transition: color var(--dur-2); }
@media (min-width: 768px) { .q { font-size: 26px; line-height: 32px; } }
summary:hover .q { color: var(--color-zeytin-700); }
.pm { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--color-line-strong); transition: background-color var(--dur-2), border-color var(--dur-2), transform var(--dur-2) var(--ease-out); }
.pm::before, .pm::after { content: ""; position: absolute; left: 50%; top: 50%; width: 14px; height: 1.75px; margin: -1px 0 0 -7px; border-radius: 2px; background: var(--color-ink); transition: transform var(--dur-2) var(--ease-out), background-color var(--dur-2); }
.pm::after { transform: rotate(90deg); }
.item[open] .pm { background: var(--color-zeytin-700); border-color: var(--color-zeytin-700); transform: rotate(180deg); }
.item[open] .pm::before, .item[open] .pm::after { background: #fff; }
.item[open] .pm::after { transform: rotate(0deg); }
.a { padding: 0 64px 24px 0; display: grid; gap: 12px; font-size: 16px; line-height: 26px; color: var(--color-ink-muted); }
@media (max-width: 559px) { .a { padding-right: 0; } }
.a .strong { color: var(--color-ink); font-weight: 500; }
.checks { display: grid; gap: 12px; }
.checks li { position: relative; padding-left: 28px; color: var(--color-ink); }
.checks li::before { content: ""; position: absolute; left: 0; top: 5px; width: 16px; height: 16px; border-radius: 50%; background: var(--color-zeytin-600) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center / 10px no-repeat; }
@media (prefers-reduced-motion: no-preference) {
  .item[open] .a { animation: fade-up .45s var(--ease-out); }
}
</style>
