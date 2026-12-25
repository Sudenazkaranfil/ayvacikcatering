// İlk sürümün menüsüyle (tests/fixtures/menu.legacy.json) ölçülen değerler.
// vitest.legacy.config.ts ile çalışır: npm test ikisini de çalıştırır.
import { describe, expect, it } from 'vitest'
import {
  applySampleMenu, computeSummary, createState, formatTL, setChocQty, setDishQty,
  setGuests, setServisHours, toggleDish, toggleFlavor, typeGuests, typeDishQty, whatsAppHref,
} from '~/utils/pricing'

function klasik(guests: number) {
  const s = createState()
  setGuests(s, guests)
  applySampleMenu(s, 'klasik-gun')
  return s
}

describe('formatTL', () => {
  it('Türkçe binlik ayırıcı kullanır', () => {
    expect(formatTL(3400)).toBe('3.400 TL')
    expect(formatTL(12580)).toBe('12.580 TL')
    expect(formatTL(0)).toBe('0 TL')
  })
})

describe('Klasik gün tabağı (eski siteden ölçülen değerler)', () => {
  it.each([
    [10, 2950, 450, 3400, 1020],
    [15, 4425, 675, 5100, 1530],
    [37, 10915, 1665, 12580, 3770],
  ])('%i kişi', (g, food, service, total, deposit) => {
    const r = computeSummary(klasik(g))
    expect(r.foodTotal).toBe(food)
    expect(r.serviceTotal).toBe(service)
    expect(r.grandTotal).toBe(total)
    expect(r.deposit).toBe(deposit)
  })
})

describe('kişi sayısı', () => {
  it('en az 10 kişiye sabitlenir', () => {
    const s = createState()
    setGuests(s, 3); expect(s.guests).toBe(10)
    setGuests(s, 'abc'); expect(s.guests).toBe(10)
    expect(typeGuests(s, 9)).toBe(false)
    expect(typeGuests(s, 24)).toBe(true); expect(s.guests).toBe(24)
  })
  it('yemek başı kişi: 10 ile toplamın 2 katı arası, özel değer korunur', () => {
    const s = klasik(10)
    setDishQty(s, 'kisir', 99)
    expect(s.dishGuests.kisir).toBe(20)
    expect(s.dishCustom.kisir).toBe(true)
    expect(typeDishQty(s, 'kisir', 21)).toBe(false)
    setGuests(s, 20) // özel değer toplama eşitlendi → artık toplamı izler
    expect(s.dishCustom.kisir).toBe(false)
    setGuests(s, 30)
    expect(s.dishGuests.kisir).toBe(30)
  })
  it('özel kişi sayısı mesajda çarpımla yazılır', () => {
    const s = klasik(10)
    setDishQty(s, 'kisir', 12)
    const r = computeSummary(s)
    expect(r.foodTotal).toBe(2950 + 2 * 35)
    expect(r.message).toContain('  - Kısır (12 kişilik) (')
    expect(r.message).toContain(' · 35 TL × 12 = 420 TL)')
  })
})

describe('teslim şekli', () => {
  it('kurulum 750 TL', () => {
    const s = klasik(10); s.deliveryType = 'kurulum'
    const r = computeSummary(s)
    expect(r.deliveryFee).toBe(750)
    expect(r.grandTotal).toBe(4150)
    expect(r.deposit).toBe(1250)
  })
  it('servisli: 2 saat 2.000, sonraki her saat +500, en az 2 saat', () => {
    const s = klasik(10); s.deliveryType = 'servisli'
    setServisHours(s, 1)
    expect(computeSummary(s).deliveryFee).toBe(2000)
    setServisHours(s, 5)
    const r = computeSummary(s)
    expect(r.deliveryFee).toBe(3500)
    expect(r.deliveryLabel).toBe('Servisli — Servis: 5 saat (tahmini)')
    expect(r.message).toContain('• Teslim şekli: Servisli — Servis: 5 saat (tahmini) (3.500 TL)')
  })
})

describe('söz çikolatası', () => {
  it('adet × 30, en az 50; servis ücreti yalnızca kişi başı ürün varsa', () => {
    const s = createState()
    toggleDish(s, 'soz-cikolatasi')
    setChocQty(s, 20)
    let r = computeSummary(s)
    expect(s.chocQty).toBe(50)
    expect(r.chocTotal).toBe(1500)
    expect(r.serviceTotal).toBe(0)
    expect(r.message).toContain('  - Söz çikolatası: 50 adet (1.500 TL)')
    expect(r.message).toContain('• Etikete yazılacak isimler ve tarih: ')
    expect(r.message).not.toContain('Sunum ve servis ücreti')
    setChocQty(s, 120)
    r = computeSummary(s)
    expect(r.grandTotal).toBe(3600)
  })
})

describe('çeşit seçimi ve gönderme koşulları', () => {
  it('çeşit sınırı aşılamaz', () => {
    const s = createState()
    toggleDish(s, 'pasta') // en fazla 2
    toggleFlavor(s, 'pasta', 'Vanilyalı')
    toggleFlavor(s, 'pasta', 'Çikolatalı')
    toggleFlavor(s, 'pasta', 'Beyaz çikolatalı')
    expect(s.dishFlavors.pasta).toEqual(['Vanilyalı', 'Çikolatalı'])
  })
  it('uyarılar sırayla: çeşit sayısı → eksik çeşit → alerjen', () => {
    const s = createState()
    toggleDish(s, 'kisir'); toggleDish(s, 'gul-boregi')
    expect(computeSummary(s).warning).toBe('Gönder butonunun açılması için en az 3 çeşit seçmelisiniz (şu an 2/3).')
    toggleDish(s, 'yaprak-sarma')
    expect(computeSummary(s).warning).toBe('Gül böreği için lütfen en az bir çeşit seçin.')
    toggleFlavor(s, 'gul-boregi', 'Peynirli')
    expect(computeSummary(s).warning).toBe('Göndermeden önce lütfen alerjen onay kutusunu işaretleyin.')
    s.allergenConfirmed = true
    const r = computeSummary(s)
    expect(r.canSend).toBe(true)
    expect(r.warning).toBe('')
  })
  it('içecekler hariç 6 çeşitte kurabiye hediyesi', () => {
    const s = klasik(10) // 5 çeşit
    let r = computeSummary(s)
    expect(r.hasGift).toBe(false)
    expect(r.giftLeft).toBe(1)
    toggleDish(s, 'ayran')
    r = computeSummary(s)
    expect(r.hasGift).toBe(false)
    toggleDish(s, 'mercimek-corbasi')
    r = computeSummary(s)
    expect(r.hasGift).toBe(true)
    expect(r.message).toContain('• Hediye: Bir kutu kurabiye bizden (0 TL)')
  })
})

describe('WhatsApp', () => {
  it('bağlantı numarayı ve kodlanmış metni içerir', () => {
    expect(whatsAppHref('a b')).toBe('https://wa.me/905419605828?text=a%20b')
  })
  it('mesaj başlığı ve kapanışı', () => {
    const r = computeSummary(klasik(10))
    expect(r.message.startsWith('Merhaba Ayvacık Catering, rezervasyon talebim aşağıdadır:\n\n• Etkinlik: Gün\n• Toplam kişi sayısı: 10 kişi\n• Tarih: Henüz belirlenmedi')).toBe(true)
    expect(r.message.endsWith('• Rezervasyon kaporası (%30): 1.020 TL\n\nMüsaitlik ve kesin tutar için dönüşünüzü rica ederim.')).toBe(true)
  })
})
