# Ayvacık Catering: inceleme ve tasarım yönleri

## 1. Mevcut durum

| Konu | Bulgu |
|---|---|
| Yapı | Tek dosya: `index.html` (3.245 satır, ~140 KB). CSS `<style>` içinde (~1.300 satır), JS `<script>` içinde (~980 satır, vanilla, IIFE). Build adımı yok. |
| Varlıklar | `img/` içinde yalnızca logo (`logo-yesil.webp` 900×900), OG görseli (`paylasim.jpg` 1200×630), favicon ve apple-touch-icon. **Hiç yemek fotoğrafı yok.** |
| Fontlar | Google Fonts: Cormorant Garamond + Plus Jakarta Sans |
| Hosting | Zip'te deploy dosyası yok (CNAME, netlify.toml, vercel.json, .htaccess yok). Mutlak `/img/...` yolları sitenin alan adının kökünden sunulduğunu gösteriyor. **Hosting sağlayıcısı belirsiz.** |
| Bölümler | Üst menü → Hero → Güven şeridi (3 madde) → Paketler (3) → Örnek menüler (9, filtreli) → Kendi menünü oluştur (50 yemek, 10 kategori, canlı hesap) → Bugünün sunumu (**gizli**) → Biz kimiz → Sipariş adımları + müsaitlik + kapora/iptal + alerjen → Footer → Mobil yapışkan özet çubuğu |

## 2. Zayıf noktalar

**Tipografi**
- Cormorant Garamond'un rakamları eski stil (old-style). Fiyatlarda "0 TL" "o TL" gibi, "300" de "3oo" gibi okunuyor. Fiyat şeffaflığını öne çıkaran bir sitede bu ciddi bir sorun.
- Başlıklar gövdenin `line-height: 1.65` değerini miras alıyor. İki satırlık başlıklar dağınık duruyor (güven şeridindeki "Her sipariş davetinize özel, taze / hazırlanır").
- Font boyutları gelişigüzel: 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 24, 26, 27, 28, 32 px. Bir tip ölçeği yok.

**Renk**
- Altı ayrı zemin tonu var (canvas, olive, apricot, lemon, white ve gradyanlar). Bölümler birbirinden renkle ayrılıyor ama bu bir sistem oluşturmuyor.
- Turuncu vurgu rengi kicker, link, uyarı ve hediye mesajlarında aynı anda kullanılıyor, bu yüzden hiyerarşi kayboluyor.

**Boşluk, ritim ve hizalama**
- 8px ızgara yok. 9, 10, 14, 18, 22, 26, 34, 38 px gibi değerler var.
- Container padding'i 18/28 px. Kartların iç boşluğu 22/24/26 px arasında değişiyor.
- Paket kartlarında madde sayısı farklı olduğu için butonlar farklı yüksekliklerde kalıyor.

**Görsel hiyerarşi**
- Hero'nun yarısını logo kaplıyor ve marka adı ekranda iki kez görünüyor (header + logo). Sitenin asıl gücü olan şeffaf fiyatlandırma ilk ekranda görünmüyor.
- Paket kartlarında fiyat, başlık ve etiketler birbirine yakın ağırlıkta.

**Fotoğraf**
- Hiç ürün fotoğrafı yok. Galeri `display:none` ile gizlenmiş ama "Bugünün sunumu" menü linki hâlâ bu gizli bölüme gidiyor. "Biz kimiz" fotoğraf alanı da gizli.

**Mobil**
- Yapışkan özet çubuğu sayfa açılır açılmaz "0 çeşit · 0 TL" gösteriyor ve hero'yu kapatıyor.
- Mobil sayfa ~20.600 px uzunluğunda (390px genişlikte).

**Tutarlılık ve tekrar eden içerik**
- "Her sipariş davetinize özel, taze hazırlanır" cümlesi 5+ yerde geçiyor.
- "Ayvacık merkez dışı … ek ücret" açıklaması güven şeridinde, teslim şeklinde, özet panelinde ve footer'da tekrar ediyor.
- Kapora/fatura metni iki yerde birebir aynı.
- Desktop menüde "Paketler" linki yok, mobil menüde var.

**Hız**
- Sabit katmanda 9 SVG süs sürekli (infinite) animasyonla hareket ediyor. "Açılış fiyatları" kutusu da sürekli parlıyor; bu ikisi pil ve dikkat tüketiyor.
- Her etkileşimde tüm yemek listesi `innerHTML` ile baştan çiziliyor ve dinleyiciler yeniden bağlanıyor (50 kart).
- Fontlar render'ı engelleyen bir stylesheet ile yükleniyor, preload yok.

**Erişilebilirlik**
- Yemek kartları `div[role=button]` ile yapılmış. İçlerinde de button ve input var (iç içe etkileşimli öğe).
- Kategori sekmelerinde `role="tablist"` var ama `role="tab"` / `aria-selected` yok.
- Menü butonu ikonu "☰" metin karakteri. Toplam tutar değiştiğinde ekran okuyuculara duyurulmuyor (`aria-live` yok).
- Satır içi `style` sayısı çok fazla, bakımı zor.

**SEO**
- `canonical` yok, LocalBusiness yapılandırılmış verisi yok, `theme-color` yok.
- Başlık hiyerarşisi kırık: güven şeridi maddeleri `h2`, footer başlıkları `h2`.

## 3. Korunacaklar (birebir)

- **Paketler:** Gün tabağı 300 TL'den, Kutlama masası 385 TL'den, Aile sofrası 475 TL'den (kişi başı, en az 10 kişi), madde listeleriyle birlikte.
- **Açılış notu:** fiyatlar 31 Ocak 2027'ye kadar geçerli.
- **9 örnek menü:** ön seçili çeşitleriyle ve "Bu menüyü düzenle" davranışıyla.
- **Menü oluşturucu:** 50 yemek, fiyatları, porsiyonları, çeşit seçimi (en fazla N), alerjenler; yemek başına kişi sayısı (en az 10, en fazla toplamın 2 katı); söz çikolatası (en az 50 adet, 10'ar artış, 30 TL).
- **Hesap kuralları:**
  - Sunum ve servis: 45 TL × kişi (yalnız kişi başı ürün varsa).
  - Teslim: Kutulu 0 TL, Kurulum 750 TL, Servisli 2.000 TL (2 saat) + saat başı 500 TL.
  - Kapora: toplamın %30'u, 10 TL'ye yuvarlanır.
  - Kurabiye hediyesi: içecekler hariç 6 ve üzeri çeşit.
  - Gönderim için en az 3 çeşit, her ürün için çeşit seçimi ve alerjen onayı gerekli.
- **WhatsApp:** 0541 960 58 28 (`905419605828`). Genel selamlama, müsaitlik sorma ve rezervasyon mesajı metinleri; "Mesajı kopyala" butonu.
- **Sipariş:** 4 sipariş adımı, "en az kaç gün önceden" notu, kapora ve iptal kuralları (2 gün), alerjen bilgisi, fatura notu.
- **İletişim:** WhatsApp, Instagram `@ayvacikcatering`, e-posta `ayvacikcatering@gmail.com`, Ayvacık Merkez / Çanakkale.

## 4. Üç tasarım yönü

Önizlemeler: `preview/index.html` (yan yana karşılaştırma), `preview/yon-1.html`, `preview/yon-2.html`, `preview/yon-3.html`. Ekran görüntüleri `preview/ekran/` klasöründe. Hero'daki "örnek hesap" kartının rakamları, mevcut hesaplama koduyla "Klasik gün tabağı · 10 kişi" için birebir hesaplandı: 2.950 + 450 + 0 = 3.400 TL, kapora 1.020 TL.

### Yön 1 · Ege ev sofrası (sıcak ve zanaatkâr)
- **Renk:**
  - keten `#F7F1E6` · kaymak `#FFFCF6` · zeytin `#3D5A33` / `#22341E` / `#E6ECDC`
  - kiremit `#B04A22` / `#9C3F1B` / `#F5E2D4` · metin `#2B241E` / `#66584C` · çizgi `#E4D9C6`
- **Font:** Fraunces (yumuşak serif, `SOFT` ekseni) + Figtree
- **Form:** köşe 8/16/24 px ve kemer; sıcak, yumuşak iki katmanlı gölge
- **Bileşenler:** hap (pill) butonlar; kâğıt fişi görünümünde örnek hesap; logodaki zeytin dalı motifi ayraç olarak kullanılıyor. İkonlar Lucide (1.75 çizgi).
- **Neden:** Mevcut logo ve yeşil kimlikle uyumlu, yani en düşük riskli seçenek. "Anne mutfağı" sıcaklığını korurken düzenli bir sunum sağlıyor. Ayvacık'taki aileler için tanıdık ve güven veren bir his.

### Yön 2 · Modern editoryal (dergi sayfası)
- **Renk:** kâğıt `#F2EEE6` / `#E7E0D2` · mürekkep `#1A1815` / `#57514A` · çizgi `#D3CABA` · nar `#B3362A` / `#8F2A20` · adaçayı `#5D6D51`
- **Font:** Instrument Serif + Inter Tight
- **Form:** köşe 0–2 px, gölge yok; ince çizgiler, 12 sütunlu ızgara, büyük tipografi
- **Bileşenler:** fiyatlar defter satırı gibi listeleniyor; numaralı paketler; ok ikonlu kare butonlar
- **Neden:** Fiyat şeffaflığını en net gösteren yön; menü bir fiyat listesi gibi okunuyor. Ajans portfolyosunda tipografi ve ızgara becerisini en iyi bu yön gösterir. Ancak **gerçek fotoğrafla güçlenir**; fotoğraf olmadan biraz serin kalabilir. Logo da yeni bir yazı markasına (wordmark) geçmeli.

### Yön 3 · Akşam daveti (sıcak koyu tonlar)
- **Renk:** mürdüm `#2A1D1F` / `#36262A` · kaymak `#F4EBDD` / `#D2C2AF` · bakır `#CF9063` / `#8E5230` · gül kurusu `#E2B3A8`
- **Font:** Bodoni Moda + Manrope
- **Form:** köşe 4 px ve kemer; çift çerçeveli davetiye kartları; büyük harfli hap butonlar
- **Neden:** Kız isteme ve nişan gibi törensel anlara çok yakışıyor. Ancak markanın "mesafeli olmayan" ilkesine en uzak yön bu: Bodoni'nin ince çizgileri küçük boyutta zor okunuyor ve bakır tonlar bal kimliğine yaklaşabilir.

Tüm metin/zemin çiftleri WCAG AA (≥ 4.5) değerini geçiyor. 360, 390, 768, 1280 ve 1440 px genişliklerde yatay taşma yok.

## 5. v2: Yön 1 ve Yön 3 (geri bildirim: "daha kaliteli, animasyon ve tasarım")

Her iki yöne eklenenler:

- **Canlı örnek hesap.** Hero'daki fişte kişi sayısı değiştirilebiliyor ve tutarlar yumuşak bir sayaçla güncelleniyor. Formül menü oluşturucuyla aynı. Orijinal siteyle Playwright üzerinden karşılaştırıldı: "Klasik gün tabağı" menüsü 10, 15 ve 37 kişide yemekler, sunum, toplam ve kapora birebir aynı çıktı.
- **Giriş koreografisi.** Fontlar yüklenince başlıyor:
  - Yön 1: başlık satırları maskeden yukarı kayıyor, "kutlamalarınız" altına el yazısı çizgi çiziliyor, kemer aşağıdan açılıyor, mühür dönerek geliyor, fiş yukarıdan aşağı "basılıyor" ve satırları sırayla beliriyor.
  - Yön 3: kelimeler bulanıktan netleşiyor, italik kelimede tek seferlik bakır parıltı geçiyor, davetiye kartı hafif açıyla oturuyor ve noktalı satırları uzuyor.
- **Mikro etkileşimler:**
  - Butonlarda hover'da dolan zemin ve ok kayması.
  - Paket kartlarında kalkma; Yön 1'de imleci izleyen sıcak ışık, Yön 3'te içeri daralan bakır çerçeve.
  - Yön 1 menüsünde imleci izleyen hap şeklinde vurgu.
  - Yön 3'te koyu bölgede imleci yumuşakça izleyen "mum ışığı" (yalnızca fareli cihazlarda).
  - Zeytin dalı ayracı ve süs çizgileri kaydırınca çiziliyor.
- **Üst menü ve mobil buton.** Kaydırınca menü buzlu cama dönüyor ve inceliyor. Mobil sabit buton hero geçildikten sonra aşağıdan beliriyor; açılışta içeriği kapatmıyor.
- **Erişilebilirlik ve hız:**
  - `prefers-reduced-motion` açıksa tüm hareketler kapanıyor.
  - JavaScript yoksa içerik görünür kalıyor (animasyon stilleri `.js` sınıfına bağlı).
  - Kişi sayısı `aria-live` ile duyuruluyor.
  - Animasyonlar yalnızca `transform`, `opacity` ve `clip-path` kullanıyor; sürekli çalışan tek animasyon mühürdeki yavaş dönüş.
- **Yön 3'e özel.** Daha sıcak ve samimi olması için butonlar büyük harften cümle düzenine geçti; Bodoni yalnızca büyük boyutlarda kullanılıyor.

Hareket kayıtları: `preview/hareket/yon-1-hareket.mp4`, `preview/hareket/yon-3-hareket.mp4`.
