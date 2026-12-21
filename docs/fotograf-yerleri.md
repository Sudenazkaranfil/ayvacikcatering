# Fotoğraf yerleri

Sitede şu an **hiç ürün fotoğrafı yok**: projede yalnızca logo vardı, Instagram'a da bu ortamdan erişilemedi.
Stok fotoğraf "bizim ürünümüz" gibi gösterilmedi. Fotoğraflar geldiğinde aşağıdaki yerler kendiliğinden fotoğraflı düzene geçer.

| Yer | Dosya / ayar | Önerilen kare | Ölçü |
|---|---|---|---|
| Instagram bölümü | `app/data/site.ts` → `INSTAGRAM_FEED_URL` | Instagram'daki son 6 gönderi, canlı (README → Instagram akışı) | — |
| Hikâyemiz | `app/data/site.ts` → `STORY_PHOTO` | Anne ve kızlarının mutfaktan fotoğrafı | 5:6, en az 800 px |
| Hero kemeri | `app/components/HeroSection.vue` (şu an logo) | Masaya kurulmuş bir sofra, dikey | 1:1.1 |
| Örnek menü kartları (isteğe bağlı) | `app/components/SampleMenus.vue` | Her menünün sunumu | 4:3 |

## Nasıl eklenir
1. Orijinal fotoğrafları `public/img/kaynak/` klasörüne koyun.
2. `npm run images` → `public/img/galeri/` altına 640 ve 1280 px AVIF + WebP üretilir.
3. Hikâye fotoğrafı için `app/data/site.ts` → `STORY_PHOTO` alanına yolunu ve açıklamasını yazın.
4. `npm run build`.
