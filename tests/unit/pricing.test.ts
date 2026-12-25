// Güncel menüyle (app/data/menu.json) testler: Aralık 2026 fiyatları ve sonradan eklenen kurallar.
import { describe, expect, it } from 'vitest'
import {
  SERVICE_LABEL, applySampleMenu, computeSummary, createState, dishById, setBoxQty,
  setVariant, toggleDish, toggleFlavor, typeBoxQty,
} from '~/utils/pricing'

function menu(ids: string[]) {
  const s = createState()
  for (const id of ids) toggleDish(s, id)
  return s
}

describe('güncel fiyatlar', () => {
  it('istenen fiyat ve porsiyonlar', () => {
    const exp: [string, number, string?][] = [
      ['yaprak-sarma', 120], ['mercimek-koftesi', 45, '3 adet'], ['cig-kofte', 45, '3 adet'],
      ['mini-sandvic', 60, '1 adet'], ['mini-hamburger', 99, '1 adet'], ['mini-pizza', 60, '1 adet'],
      ['pogaca', 60], ['rulo-borek', 80], ['tavuklu-sehriye', 60], ['kisir', 45], ['humus', 60], ['girit-ezme', 70],
      ['kurabiye-incirli', 25], ['tuzlu-kurabiye', 25, '2 adet · Medium'], ['tartolet', 70, '2 adet'],
      ['sutlac', 55], ['sut-helvasi', 65], ['magnolia', 75], ['lokum-tabagi', 45],
      ['ayran', 50], ['limonata', 50], ['cookie-kutusu', 299], ['brownie-kutusu', 349], ['karisik-kutu', 325], ['kahvalti-kutusu', 275], ['sandvic-kutusu', 279],
      ['kuruyemis-tabagi', 120], ['pure-kofte', 195],
    ]
    for (const [id, price, portion] of exp) {
      expect(dishById[id]?.price, id).toBe(price)
      if (portion) expect(dishById[id]!.portion).toBe(portion)
    }
    expect(dishById['gul-boregi']).toBeUndefined()
    expect(dishById['kurabiye-cesitleri']).toBeUndefined()
  })
  it('Klasik gün tabağı, 10 kişi', () => {
    const s = createState()
    applySampleMenu(s, 'klasik-gun')
    const r = computeSummary(s)
    expect(r.foodTotal).toBe(3100)
    expect(r.serviceTotal).toBe(450)
    expect(r.grandTotal).toBe(3550)
    expect(r.deposit).toBe(1070)
  })
})

describe('seçenekler', () => {
  it('kurabiye XL: 25 + 20 = 45 TL', () => {
    const s = menu(['kurabiye-portakalli', 'kisir', 'humus'])
    setVariant(s, 'kurabiye-portakalli', 1)
    const r = computeSummary(s)
    expect(r.foodTotal).toBe((45 + 45 + 60) * 10)
    expect(r.message).toContain('  - Portakallı kurabiye (XL) (1 adet · Medium; XL boy 45 TL · 45 TL)')
  })
  it('kremalı muffin +30, çeşit ve seçenek birlikte yazılır', () => {
    const s = menu(['muffin-cesitleri'])
    toggleFlavor(s, 'muffin-cesitleri', 'Limonlu')
    setVariant(s, 'muffin-cesitleri', 1)
    const r = computeSummary(s)
    expect(r.items[0]!.total).toBe(900)
    expect(r.message).toContain('  - Muffin çeşitleri (Limonlu, Kremalı) (')
  })
  it('geçersiz seçenek yok sayılır', () => {
    const s = menu(['kisir'])
    setVariant(s, 'kisir', 1)
    setVariant(s, 'kurabiye-cevizli', 5)
    expect(s.dishVariant).toEqual({})
  })
  it('en fazla 2 çeşit seçilir', () => {
    const s = menu(['mini-pizza'])
    for (const f of ['Kaşarlı', 'Sucuklu', 'Sebzeli']) toggleFlavor(s, 'mini-pizza', f)
    expect(s.dishFlavors['mini-pizza']).toEqual(['Kaşarlı', 'Sucuklu'])
  })
})

describe('kutular', () => {
  it('tek başına sipariş edilebilir; kişi sayısı, hizmet ücreti ve yemek toplamı yazılmaz', () => {
    const s = menu(['cookie-kutusu'])
    setBoxQty(s, 'cookie-kutusu', 2)
    setVariant(s, 'cookie-kutusu', 1)
    s.allergenConfirmed = true
    const r = computeSummary(s)
    expect(r.boxTotal).toBe(2 * 379)
    expect(r.serviceTotal).toBe(0)
    expect(r.grandTotal).toBe(758)
    expect(r.deposit).toBe(230)
    expect(r.canSend).toBe(true)
    expect(r.message).toContain('  - Cookie kutusu (Çikolata soslu): 2 kutu (2 × 379 TL = 758 TL)')
    expect(r.message).toContain('• Kutular toplamı: 758 TL')
    expect(r.message).not.toContain('Toplam kişi sayısı')
    expect(r.message).not.toContain('Yemekler toplamı')
    expect(r.message).not.toContain(SERVICE_LABEL)
  })
  it('en az 1 kutu', () => {
    const s = menu(['brownie-kutusu'])
    setBoxQty(s, 'brownie-kutusu', 0)
    expect(s.boxQty['brownie-kutusu']).toBe(1)
    expect(typeBoxQty(s, 'brownie-kutusu', 0)).toBe(false)
    expect(typeBoxQty(s, 'brownie-kutusu', 4)).toBe(true)
    expect(computeSummary(s).boxTotal).toBe(4 * 349)
  })
  it('menüyle birlikte: menü yine en az 3 çeşit ister, kutu sayılmaz', () => {
    const s = menu(['karisik-kutu', 'kisir'])
    s.allergenConfirmed = true
    const r = computeSummary(s)
    expect(r.menuCount).toBe(1)
    expect(r.canSend).toBe(false)
    expect(r.warning).toBe('Gönder butonunun açılması için en az 3 çeşit seçmelisiniz (şu an 1/3). Kutuları menü olmadan tek başına da sipariş edebilirsiniz.')
    toggleDish(s, 'humus'); toggleDish(s, 'haydari')
    const r2 = computeSummary(s)
    expect(r2.canSend).toBe(true)
    expect(r2.grandTotal).toBe((45 + 60 + 60) * 10 + 450 + 325)
    expect(r2.message).toContain('• ' + SERVICE_LABEL + ' ücreti (10 kişi × 45 TL): 450 TL')
  })
  it('kahvaltı kutusu: kuru meyve veya kuruyemiş seçilir, sos seçenekleri fiyata eklenir', () => {
    const s = menu(['kahvalti-kutusu'])
    s.allergenConfirmed = true
    expect(computeSummary(s).canSend).toBe(false)
    toggleFlavor(s, 'kahvalti-kutusu', 'Kuru meyve')
    toggleFlavor(s, 'kahvalti-kutusu', 'Kuruyemiş')
    expect(s.dishFlavors['kahvalti-kutusu']).toEqual(['Kuru meyve'])
    setVariant(s, 'kahvalti-kutusu', 3)
    const r = computeSummary(s)
    expect(r.canSend).toBe(true)
    expect(r.grandTotal).toBe(275 + 90)
    expect(r.message).toContain('  - Kahvaltı kutusu (Kuru meyve, Salça sos + tahin & bal): 1 kutu (1 × 365 TL = 365 TL)')
  })
  it('hediye sayımına girmez', () => {
    const s = menu(['kisir', 'humus', 'haydari', 'havuc-tarator', 'girit-ezme', 'cookie-kutusu', 'brownie-kutusu'])
    expect(computeSummary(s).hasGift).toBe(false)
  })
})

describe('metin', () => {
  it('hizmet ücretinin adı', () => {
    expect(SERVICE_LABEL).toBe('Hazırlık ve paketleme')
  })
})
