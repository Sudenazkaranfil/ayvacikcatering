<script setup lang="ts">
import { SITE } from '~/data/site'

const title = 'Ayvacık Catering · Ev yapımı catering, Ayvacık / Çanakkale'
const description = 'Ayvacık’ta ev yapımı catering: gün, doğum günü, baby shower, kız isteme ve nişan davetlerine taze hazırlanan ikramlar. Menünüzü oluşturun, fiyatı anında görün, WhatsApp’tan gönderin.'

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogLocale: 'tr_TR',
  ogSiteName: SITE.name,
  ogTitle: title,
  ogDescription: description,
  ogUrl: SITE.url + '/',
  ogImage: SITE.url + '/img/paylasim.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Ayvacık Catering logosu',
  twitterCard: 'summary_large_image',
})

// Yerel işletme bilgisi — yalnızca sitede zaten yazan gerçek bilgiler
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  '@id': SITE.url + '/#isletme',
  'name': SITE.name,
  'description': description,
  'url': SITE.url + '/',
  'image': SITE.url + '/img/paylasim.jpg',
  'logo': SITE.url + '/img/logo-800.webp',
  'telephone': SITE.phoneE164,
  'email': SITE.email,
  'servesCuisine': ['Türk mutfağı', 'Ev yemekleri'],
  'priceRange': '₺₺',
  'currenciesAccepted': 'TRY',
  'address': { '@type': 'PostalAddress', 'addressLocality': SITE.locality, 'addressRegion': SITE.region, 'addressCountry': 'TR' },
  'areaServed': [{ '@type': 'City', 'name': 'Ayvacık' }],
  'sameAs': [SITE.instagramUrl],
}

useHead({
  link: [{ rel: 'canonical', href: SITE.url + '/' }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
})
</script>

<template>
  <div>
    <SiteHeader />
    <main id="icerik">
      <HeroSection />
      <OccasionMarquee />
      <ValuesStrip />
      <PackagesSection />
      <SampleMenus />
      <CookieDrip />
      <MenuBuilder />
      <InstagramBand />
      <StorySection />
      <OrderSteps />
      <FaqSection />
    </main>
    <SiteFooter />
    <MobileCta />
  </div>
</template>
