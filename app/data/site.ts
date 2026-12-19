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

export interface GalleryPhoto { src: string, alt: string, title: string, caption: string }

/** Örn: { src: '/img/galeri/gun-tabagi.webp', alt: '...', title: 'Bugünün kutulu gün tabağı', caption: 'Sarma, ıspanaklı gül böreği, kısır ve kurabiye' } */
export const GALLERY: GalleryPhoto[] = []

/** Örn: { src: '/img/hikaye.webp', alt: 'Anne ve kızlarının Ayvacık mutfağından fotoğrafı' } */
export const STORY_PHOTO: { src: string, alt: string } | null = null
