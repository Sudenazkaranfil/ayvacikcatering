# Ayvacık Catering

Çanakkale Ayvacık'taki ev yapımı catering mutfağımızın web sitesi.
Ziyaretçi menüsünü kendisi oluşturur, fiyatı anında görür ve siparişini hazır bir mesajla WhatsApp'tan gönderir.

**Canlı:** https://ayvacikcatering.com.tr

## Görünüm

Bölüm bölüm masaüstü (1440 px) ve mobil (390 px) görünüm.

<table>
  <tr><th></th><th>Masaüstü</th><th>Mobil</th></tr>
  <tr>
    <td><b>Giriş</b></td>
    <td valign="top"><img src="docs/ekran/masaustu-1-giris.jpg" alt="Giriş, masaüstü" width="560"></td>
    <td valign="top"><img src="docs/ekran/mobil-1-giris.jpg" alt="Giriş, mobil" width="200"></td>
  </tr>
  <tr>
    <td><b>Paketler</b></td>
    <td valign="top"><img src="docs/ekran/masaustu-2-paketler.jpg" alt="Paketler, masaüstü" width="560"></td>
    <td valign="top"><img src="docs/ekran/mobil-2-paketler.jpg" alt="Paketler, mobil" width="200"></td>
  </tr>
  <tr>
    <td><b>Örnek menüler</b></td>
    <td valign="top"><img src="docs/ekran/masaustu-3-ornek-menuler.jpg" alt="Örnek menüler, masaüstü" width="560"></td>
    <td valign="top"><img src="docs/ekran/mobil-3-ornek-menuler.jpg" alt="Örnek menüler, mobil" width="200"></td>
  </tr>
  <tr>
    <td><b>Menü oluşturucu ve sipariş özeti</b></td>
    <td valign="top"><img src="docs/ekran/masaustu-4-menu-olusturucu.jpg" alt="Menü oluşturucu ve sipariş özeti, masaüstü" width="560"></td>
    <td valign="top"><img src="docs/ekran/mobil-5-siparis-ozeti.jpg" alt="Menü oluşturucu ve sipariş özeti, mobil" width="200"></td>
  </tr>
  <tr>
    <td><b>Sık sorulanlar</b></td>
    <td valign="top"><img src="docs/ekran/masaustu-6-sss.jpg" alt="Sık sorulanlar, masaüstü" width="560"></td>
    <td valign="top"><img src="docs/ekran/mobil-6-sss.jpg" alt="Sık sorulanlar, mobil" width="200"></td>
  </tr>
</table>

Diğer genişliklerdeki (360 · 768 · 1280 px) ilk ekran görüntüleri: `docs/after/`.

## Neler yaptık

Ailemizin catering işi için siteyi baştan sona kurduk: fikirden canlı yayına ve Google'da görünmeye kadar.

- **Marka ve tasarım sistemi:** "Premium ama ulaşılabilir" bir kimlik. Renk, yazı tipi, 8px ızgara, kemer ve fiş metaforu, kendini çizen zeytin dalı.
- **Menü oluşturucu:** 61 ürün, 11 kategori, 9 hazır örnek menü. Kurabiyelerde boy (Medium/XL), muffinde krema, kutularda sos seçenekleri; 750 cc kutular 10 kişi sınırı olmadan tek başına sipariş edilebilir. Ziyaretçi menüsünü kurar, toplamı ve %30 kaporayı anında görür, siparişini hazır bir mesajla WhatsApp'tan gönderir.
- **Hesap motoru:** Tüm fiyat kuralları (kişi sayısı, servis, çikolata, teslimat, kapora, hediye) test edilen saf fonksiyonlarda.
- **Hareket tasarımı:** Kaydırınca beliren, anlamı olan animasyonlar. Hareket azaltma tercihine tam uyum.
- **Erişilebilirlik:** Klavyeyle tam kullanım, etiketli formlar, yeterli kontrast.
- **Canlı Instagram akışı:** Son 6 paylaşım her ziyarette otomatik gelir.
- **SEO ve yerel görünürlük:** Meta etiketleri, JSON-LD, site haritası, Google Search Console ve Google İşletme Profili kurulumu.
- **Kalite kanıtı:** 26 birim testi, ilk sürümle 26 senaryoluk eşdeğerlik testi, 5 ekran genişliğinde yerleşim testi, canlı sitede Lighthouse mobil 4 × 100.
- **Yayın:** Netlify'da statik site, kendi alan adımızla (`ayvacikcatering.com.tr`).

### Nasıl yapıldı

Proje baştan sona yapay zekâ araçlarıyla, benim yönetimimde geliştirildi. Tasarım çalışmaları için **Google AI Studio**, kod için **Claude** ve **Claude Code** kullanıldı. İçerik, fiyatlar, tasarım yönü seçimi, geri bildirimler, testlerin doğrulanması, yayın ve Google kurulumları benim kararlarımla ilerledi.

## Tasarım kararları (Yön 1 — "Ege ev sofrası")

| Karar | Neden |
|---|---|
| **Renk:** keten `#F7F1E6` zemin, zeytin `#3D5A33`, kiremit `#B04A22` vurgu | Ayvacık'ın zeytinliği ve toprak tonları. Sıcak ama ciddi. Kardeş marka Laden Bal'dan bilinçli olarak farklı. |
| **Yazı:** Fraunces (başlık) + Figtree (metin) | Fraunces'in yumuşak "SOFT" ekseni ev sıcaklığı verir, Figtree okunaklı ve sade. İkisi de Türkçe karakterleri tam destekler. |
| **8px ızgara**, 8/16/24 köşe, sıcak kahve tonlu gölgeler | Tutarlı ritim; her ölçü token'dan gelir. |
| **Kemer (arch) formu** | Logoyu ve fotoğraf alanlarını Ege kapı/pencere kemerine oturtur. |
| **Fiş metaforu** | Hero'daki örnek hesap ve sipariş özeti tırtıklı kenarlı bir fiş gibi davranır. Fiyat şeffaflığını görselleştirir. |
| **Zeytin dalı** | Hero'da, hikâyede ve logoda kendini çizen tek imza öğe. Dönen mühür kullanıcı geri bildirimiyle kaldırıldı. |
| **Kontrast** | Tüm metin çiftleri WCAG AA ≥ 4.5:1 (ör. mürekkep/keten 13.6, beyaz/zeytin 7.75, kiremit metin 5.95). |

### Hareket
Hareket abartısız ve her zaman bir anlam taşıyor:

- Başlıklar satır satır maskeden yükselir.
- El yazısı alt çizgi ve zeytin dalı kendini çizer.
- Hero kemeri açılır; örnek fiş "yazıcıdan çıkar".
- Kartlarda imleci izleyen sıcak ışık, menüde kayan bir zemin.
- Yemek eklenince küçük bir **zeytin tanesi sepete uçar**. 6 çeşitte hediye çubuğu dolar ve küçük bir kutlama patlar.
- Toplamlar sayarak değişir; sipariş adımlarını bağlayan çizgi sayfa kaydıkça dolar.
- Alt bilgideki büyük yazı harf harf yükselir.
- Kutular bölümü masaüstünde ekrana sabitlenir; sayfa kaydıkça cookie'nin üstüne çikolata dökülür. 72 karelik WebP dizisi (~1,4 MB) yalnızca bölüme yaklaşınca yüklenir ve tuvale çizilir; mobilde sabitleme yerine kaydırma boyunca oynar. Görsel yapay zekâ ile üretildi, sitede "temsili görseldir" notuyla gösterilir.

Erişilebilirlik ve performans için:

- `prefers-reduced-motion` açıkken hareketlerin hepsi kapanır.
- JavaScript yoksa içerik gizlenmez (`html.js` kapısı).
- Hero animasyonları hidrasyonu beklemeden CSS ile başlar; LCP etkilenmez.

## Teknoloji

- **Nuxt 4** (Vue 3.5), statik üretim (`nuxt generate`). Nuxt 3 bakım moduna geçtiği için güncel ana sürüm seçildi; API'si aynı, `app/` klasör yapısı yeni.
- **Tailwind CSS v4** (`@tailwindcss/vite`). Tasarım token'ları `app/assets/css/main.css` içinde `@theme` ile tanımlı.
- Fontlar kendi sunucumuzda: Türkçe alt kümeli değişken woff2, toplam ~130 KB, ön yüklemeli.
- Görseller `sharp` ile AVIF + WebP olarak 400/800 px üretiliyor (`npm run images`), `<picture>` + `srcset` ile sunuluyor.
- **SEO:**
  - başlık, açıklama, canonical, Open Graph / Twitter görseli;
  - `FoodEstablishment` JSON-LD (yalnızca sitede zaten yazan gerçek bilgiler);
  - `robots.txt`, `sitemap.xml`.

```
app/
  utils/pricing.ts        ← hesap motoru (saf fonksiyonlar; tüm fiyat kuralları burada)
  composables/useBuilder  ← paylaşılan durum (hero fişi, örnek menüler, oluşturucu, mobil çubuk)
  components/             ← her bölüm ayrı bileşen
  data/menu.json          ← 61 ürün, 11 kategori, 9 örnek menü, alerjenler (Aralık 2026 fiyatları)
tests/fixtures/menu.legacy.json ← ilk sürümün menüsü (eşdeğerlik testleri için sabit kopya)
  data/site.ts            ← iletişim bilgileri, galeri/hikâye fotoğrafları
legacy/                   ← sitenin ilk sürümü (değiştirilmedi; eşdeğerlik testinin referansı)
tests/unit                ← vitest
tests/e2e                 ← Playwright: eşdeğerlik + yerleşim
```

## Menü oluşturucu: hesap kuralları ilk sürümle birebir aynı

Site yeniden kurulurken hesap kuralları ilk sürümden birebir taşındı. Aralık 2026'da fiyatlar ve menü güncellendi (yeni ürünler, kurabiye boyları, kutular). Kuralların yine de değişmediğini kanıtlamak için eşdeğerlik testi yeni siteyi **ilk sürümün menü verisiyle** (`tests/fixtures/menu.legacy.json`) ayrı bir klasöre derler.

`npm run test:parity` bu derlemeyle aynı kullanıcı adımlarını gerçek tarayıcıda **ilk sürümde ve yeni sürümde** uygular. Sonra şunları karakter karakter karşılaştırır:

- tahmini toplam, kapora ve yemekler toplamı;
- uyarı metni;
- WhatsApp mesajının tamamı.

26 senaryo şunları kapsar:

- 9 örnek menü;
- çeşit seçimi ve çeşit sınırı;
- yemek başına kişi sayısı ve bu sayıların sınırlanması;
- söz çikolatası (50 adet alt sınırı, ±10);
- kurulum ve servisli teslim (saat sınırı);
- hediye eşiği;
- tarih, bölge, not ve tüm uyarı durumları.

```
26/26 senaryo birebir aynı.
```

Ayrıca hesap motoru için 26 birim testi var (`npm test`):

- 15 test ilk sürümün menüsüyle ölçülen değerleri doğrular (`vitest.legacy.config.ts`);
- 11 test güncel fiyatları ve sonradan eklenen kuralları doğrular: boy/krema/sos seçenekleri, en fazla 2 çeşit, tek başına kutu siparişi.

## Kalite

Canlı sitede [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fayvacikcatering.com.tr%2F) ile ölçüldü (21 Aralık 2026, mobil: Moto G Power emülasyonu, yavaş 4G, Lighthouse 13.8).

| Ölçüm | Sonuç |
|---|---|
| Lighthouse mobil: Performans | **100** |
| Lighthouse mobil: Erişilebilirlik | **100** |
| Lighthouse mobil: En iyi uygulamalar | **100** |
| Lighthouse mobil: SEO | **100** |
| FCP / LCP | 1,0 s / 1,0 s |
| TBT / CLS | 0 ms / 0,004 |
| Speed Index | 2,1 s |
| Yatay taşma (360 · 390 · 768 · 1280 · 1440) | yok, konsol hatası yok |

Erişilebilirlik:

- Klavye ile tam kullanım: "İçeriğe geç" bağlantısı, görünür odak halkası, Esc ile kapanan mobil menü (`inert`).
- Gerçek `button`, `aria-pressed`, `fieldset` ve `legend` kullanımı.
- Etiketli form alanları; canlı toplamlar `aria-live` ile duyurulur.

Yerel ölçüm raporu (`npm run lighthouse`): `docs/lighthouse-mobil.html`.

İnceleme notları ve üç tasarım yönü: `docs/01-inceleme-ve-yonler.md`, `preview/`.

## Geliştirme

```bash
npm install
```

```bash
npm run dev          # http://localhost:3000
```

```bash
npm run build        # statik çıktı: .output/public
```

```bash
npm test && npm run test:parity && npm run test:layout
```

```bash
npm run lighthouse
```

## Yayına alma

Çıktı tamamen statiktir: `.output/public` klasörü herhangi bir statik barındırmaya yüklenebilir.

- **Netlify:**
  1. Depoyu bağlayın. `netlify.toml` hazır: build komutu `npm run build`, yayın klasörü `dist` (Netlify ortamında Nuxt çıktıyı `dist` klasörüne yazar), önbellek başlıkları dahil.
  2. Alan adı ayarlarından `ayvacikcatering.com.tr` alan adını ekleyin.
- **Vercel:** "Nuxt" ön ayarını seçin. Vercel bunu otomatik algılar.
- **cPanel / klasik hosting:**
  1. `npm run build` komutunu çalıştırın.
  2. `.output/public` içeriğini `public_html/` klasörüne yükleyin.
  3. Sunucuda gzip/brotli sıkıştırmanın açık olduğundan emin olun.
  4. Mümkünse `/_nuxt/` ve `/fonts/` için uzun süreli önbellek tanımlayın.
- **GitHub Pages:** Pages ayarında GitHub Actions ile `npm run build` çalıştırın ve `.output/public` klasörünü yayınlayın.

Her yayından sonra kısa kontrol listesi:

- https://ayvacikcatering.com.tr/sitemap.xml açılıyor mu?
- Paylaşım önizlemesi `paylasim.jpg` görselini gösteriyor mu?
- WhatsApp bağlantıları 0541 960 58 28 numarasına gidiyor mu?

## Instagram akışı (son paylaşımlar)

"Mutfağımızdan son paylaşımlar" bölümü Instagram'daki son 6 gönderiyi her ziyarette canlı çeker. Akış bağlı ve çalışıyor.
Kaynak [Behold.so](https://behold.so) (ücretsiz plan): Instagram'ın resmî API'sini kullanır, erişim anahtarını kendisi yeniler, anahtar sitede görünmez.

Akışı değiştirmek veya başka bir hesap bağlamak için:

1. behold.so'da hesap açın, **Instagram hesabını bağlayın**.
2. **New feed → JSON** seçin, gönderi sayısını 6 yapın.
3. Verilen adresi (`https://feeds.behold.so/...`) `app/data/site.ts` içindeki `INSTAGRAM_FEED_URL` alanına yazın, `npm run build` ile yeniden derleyin.

Adres boşsa veya akış okunamazsa bölüm **hiç gösterilmez**, böylece yarım kalmış boş bir bölüm görünmez.

## Bekleyen içerik

- **Ürün fotoğrafları:** yerleri ve ekleme adımları `docs/fotograf-yerleri.md` içinde. Stok fotoğraf kullanılmadı.

---

Sudenaz Karanfil · Google AI Studio, Claude ve [Claude Code](https://claude.com/claude-code) ile geliştirildi.
