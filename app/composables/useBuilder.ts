/**
 * Menü oluşturucunun paylaşılan durumu.
 * Hesap kuralları app/utils/pricing.ts içindedir; burası yalnızca Vue'ya bağlar.
 * Hero fişi, örnek menüler, oluşturucu ve mobil çubuk aynı durumu kullanır.
 */
import * as P from '~/utils/pricing'

export function useBuilder() {
  const state = useState<P.BuilderState>('builder', P.createState)
  const activeCategory = useState<string>('builder-cat', () => 'Tümü')
  /** Seçim değiştikçe artar; "ekle" animasyonlarını tetiklemek için */
  const pulse = useState<number>('builder-pulse', () => 0)

  const summary = computed(() => P.computeSummary(state.value))
  const sendHref = computed(() => summary.value.canSend ? P.whatsAppHref(summary.value.message) : '#kendi-menun')
  const availabilityHref = computed(() => P.whatsAppHref(P.availabilityText(state.value.eventDate)))

  function scrollToBuilder() {
    if (import.meta.server) return
    document.getElementById('kendi-menun')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  function editSample(menuId: string, guests?: number) {
    if (guests) P.setGuests(state.value, guests)
    if (P.applySampleMenu(state.value, menuId)) {
      activeCategory.value = 'Tümü'
      pulse.value++
      scrollToBuilder()
    }
  }

  function toggle(id: string) {
    const adding = !P.isSelected(state.value, id)
    P.toggleDish(state.value, id)
    if (adding) pulse.value++
  }

  return { state, summary, activeCategory, pulse, sendHref, availabilityHref, editSample, toggle, scrollToBuilder, P }
}
