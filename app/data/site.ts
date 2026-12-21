/**
 * Sitenin sabit bilgileri — hepsi eski siteden alınmıştır, uydurma bilgi yoktur.
 * Fotoğraflar: gerçek ürün fotoğrafları gelene kadar boş. Dolduğunda galeri ve
 * hikâye bölümü kendiliğinden fotoğraflı düzene geçer (bkz. docs/fotograf-yerleri.md).
 */
export const SITE = {
  name: 'Ayvacık Catering',
  url: 'https://ayvacikcatering.com.tr',
  phoneDisplay: '0541 960 58 28',
  phoneE164: '+905419605828',
  email: 'ayvacikcatering@gmail.com',
  instagram: 'ayvacikcatering',
  instagramUrl: 'https://instagram.com/ayvacikcatering',
  locality: 'Ayvacık',
  region: 'Çanakkale',
  priceValidUntil: "31 Ocak 2027",
}

/**
 * Instagram'dan son paylaşımlar (canlı akış).
 * Behold.so ücretsiz planı: Instagram hesabını bağlayın → "JSON feed" oluşturun → verilen adresi buraya yazın.
 * Örn: 'https://feeds.behold.so/AbCdEf123456'
 * Boş bırakılırsa veya akış okunamazsa Instagram bölümü hiç gösterilmez (yarım bölüm görünmez).
 */
export const INSTAGRAM_FEED_URL = 'https://feeds.behold.so/ltDuUHFsyytagV7kIItq'
export const INSTAGRAM_POST_COUNT = 6

/** Örn: { src: '/img/hikaye.webp', alt: 'Anne ve kızlarının Ayvacık mutfağından fotoğrafı' } */
export const STORY_PHOTO: { src: string, alt: string } | null = null
