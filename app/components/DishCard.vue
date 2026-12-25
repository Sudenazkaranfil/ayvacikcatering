<script setup lang="ts">
import type { Dish } from '~/utils/pricing'

const props = defineProps<{ dish: Dish }>()
const { state, toggle, P } = useBuilder()

const selected = computed(() => state.value.selectedIds.includes(props.dish.id))
const flavors = computed(() => state.value.dishFlavors[props.dish.id] || [])
const maxF = computed(() => props.dish.maxFlavors || P.DEFAULT_MAX_FLAVORS)
const variantIdx = computed(() => state.value.dishVariant[props.dish.id] ?? 0)
const boxQty = computed(() => P.getBoxQty(state.value, props.dish.id))
const allergens = computed(() => P.allergenText(props.dish.id))
const dishGuests = computed(() => P.getDishGuests(state.value, props.dish.id))
const priceText = computed(() => props.dish.perPiece ? "Adeti 30 TL'den" : props.dish.box ? props.dish.price + ' TL / kutu' : props.dish.price + ' TL')

function onToggle(e: MouseEvent) {
  const adding = !selected.value
  toggle(props.dish.id)
  if (adding) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    flyToSummary(e.detail === 0 ? r : { x: e.clientX, y: e.clientY })
  }
}
</script>

<template>
  <article class="dish" :class="{ on: selected }" :data-dish="dish.id">
    <button type="button" class="dish-main" :aria-pressed="selected" @click="onToggle">
      <span class="dish-name">{{ dish.name }}</span>
      <span class="dish-portion">{{ dish.portion }}</span>
      <span v-if="allergens" class="dish-alg">Alerjen: {{ allergens }}</span>
      <span class="dish-bottom">
        <span class="dish-price num">{{ priceText }}</span>
        <span class="dish-pill">
          <span class="pill-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path class="p-plus" d="M12 6v12M6 12h12" /><path class="p-check" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <span class="pill-text">{{ selected ? 'Seçildi' : 'Ekle' }}</span>
        </span>
      </span>
    </button>

    <div class="dish-extra" :class="{ open: selected }">
      <div class="dish-extra-inner">
        <div v-if="dish.flavors && selected" class="flavors" role="group" :aria-label="`${dish.name} çeşitleri`">
          <p class="flavors-head">
            <span>Çeşit seçin (en fazla {{ maxF }})</span>
            <span class="flavors-status num" :class="{ warn: !flavors.length }">{{ flavors.length ? `${flavors.length}/${maxF} seçili` : 'En az 1 çeşit' }}</span>
          </p>
          <div class="chips">
            <span v-for="fl in dish.flavors" :key="fl" class="chip-wrap">
              <button
                type="button" class="chip" :aria-pressed="flavors.includes(fl)"
                :disabled="!flavors.includes(fl) && flavors.length >= maxF"
                @click="P.toggleFlavor(state, dish.id, fl)"
              >{{ fl }}</button>
              <span v-if="dish.flavorNotes?.[fl]" class="chip-note">{{ dish.flavorNotes[fl] }}</span>
            </span>
          </div>
          <p v-if="!flavors.length" class="flavor-warn">Lütfen en az bir çeşit seçin</p>
        </div>

        <div v-if="dish.variants && selected" class="flavors" role="radiogroup" :aria-label="`${dish.name} seçeneği`">
          <p class="flavors-head"><span>{{ dish.box ? 'Sos' : 'Seçenek' }}</span></p>
          <div class="chips">
            <button
              v-for="(v, i) in dish.variants" :key="v.label" type="button" class="chip" role="radio"
              :aria-checked="variantIdx === i" :aria-pressed="variantIdx === i"
              @click="P.setVariant(state, dish.id, i)"
            >{{ v.label }}<template v-if="v.add"> +{{ v.add }} TL</template></button>
          </div>
        </div>

        <div v-if="selected && dish.box" class="qty">
          <label :for="`qty-${dish.id}`">Kaç kutu?</label>
          <NumberStepper
            :input-id="`qty-${dish.id}`" :label="`${dish.name} adedi`" size="sm" :value="boxQty" :min="1" :step="1"
            @type="P.typeBoxQty(state, dish.id, $event)" @commit="P.setBoxQty(state, dish.id, $event)"
            @step="P.setBoxQty(state, dish.id, boxQty + $event)"
          />
        </div>
        <div v-else-if="selected && dish.perPiece" class="qty">
          <label :for="`qty-${dish.id}`">Adet:</label>
          <NumberStepper
            :input-id="`qty-${dish.id}`" label="Adet" size="sm" :value="state.chocQty" :min="50" :step="10"
            @type="P.typeChocQty(state, $event)" @commit="P.setChocQty(state, $event)"
            @step="P.setChocQty(state, state.chocQty + $event)"
          />
        </div>
        <div v-else-if="selected" class="qty">
          <label :for="`qty-${dish.id}`">Kaç kişilik?</label>
          <NumberStepper
            :input-id="`qty-${dish.id}`" :label="`${dish.name} kişi sayısı`" size="sm" :value="dishGuests"
            :min="10" :max="state.guests * 2"
            @type="P.typeDishQty(state, dish.id, $event)" @commit="P.setDishQty(state, dish.id, $event)"
            @step="P.setDishQty(state, dish.id, dishGuests + $event)"
          />
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.dish { position: relative; display: flex; flex-direction: column; border-radius: var(--radius-md); background: var(--color-kaymak); border: 1px solid var(--color-line); transition: border-color var(--dur-2), box-shadow var(--dur-2) var(--ease-out), transform var(--dur-2) var(--ease-out), background-color var(--dur-2); }
.dish:hover { border-color: var(--color-line-strong); box-shadow: var(--shadow-1); transform: translateY(-2px); }
.dish.on { border-color: var(--color-zeytin-600); background: #FBFCF6; box-shadow: 0 0 0 1px var(--color-zeytin-600), var(--shadow-1); }
.dish-main { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; flex: 1; width: 100%; padding: 16px 16px 16px; border: 0; background: none; text-align: left; cursor: pointer; border-radius: inherit; }
.dish-name { font: 600 18px/24px var(--font-display); letter-spacing: -.005em; }
.dish-portion { font-size: 13px; line-height: 18px; color: var(--color-ink-muted); }
.dish-alg { font-size: 12px; line-height: 16px; color: var(--color-kiremit-700); }
.dish-bottom { margin-top: auto; padding-top: 12px; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dish-price { font-weight: 700; font-size: 15px; color: var(--color-zeytin-900); }
.dish-pill { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px 0 6px; border-radius: 999px; background: var(--color-zeytin-100); color: var(--color-zeytin-700); font-size: 13px; font-weight: 600; transition: background-color var(--dur-2), color var(--dur-2); }
.dish-main:hover .dish-pill { background: var(--color-zeytin-200); }
.on .dish-pill { background: var(--color-zeytin-700); color: #fff; }
.pill-mark { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; background: var(--color-kaymak); color: var(--color-zeytin-700); }
.pill-mark svg { width: 12px; height: 12px; overflow: visible; }
.p-plus { transition: transform var(--dur-2) var(--ease-spring), opacity var(--dur-1); transform-origin: center; transform-box: fill-box; }
.p-check { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .4s var(--ease-out) .1s; }
.on .p-plus { transform: rotate(90deg) scale(0); opacity: 0; }
.on .p-check { stroke-dashoffset: 0; }

.dish-extra { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--dur-2) var(--ease-out); }
.dish-extra.open { grid-template-rows: 1fr; }
.dish-extra-inner { min-height: 0; overflow: hidden; }
.dish-extra.open .dish-extra-inner > * { margin: 0 16px 16px; }
.flavors { padding-top: 12px; border-top: 1px dashed var(--color-line-strong); }
.flavors-head { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 600; }
.flavors-status { color: var(--color-zeytin-700); }
.flavors-status.warn { color: var(--color-kiremit-700); }
.chips { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 8px; }
.chip-wrap { display: inline-flex; flex-direction: column; gap: 2px; }
.chip { min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--color-line-strong); background: var(--color-kaymak); font-size: 13px; font-weight: 500; cursor: pointer; transition: background-color var(--dur-1), border-color var(--dur-1), color var(--dur-1), transform var(--dur-1) var(--ease-out); }
.chip:hover:not(:disabled) { border-color: var(--color-zeytin-600); }
.chip:active:not(:disabled) { transform: scale(.94); }
.chip[aria-pressed="true"] { background: var(--color-kiremit-600); border-color: var(--color-kiremit-600); color: #fff; }
.chip:disabled { opacity: .45; cursor: not-allowed; }
.chip-note { font-size: 11px; line-height: 14px; color: var(--color-ink-muted); padding-left: 4px; }
.flavor-warn { margin-top: 8px; font-size: 12px; font-weight: 600; color: var(--color-kiremit-700); }
.qty { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 12px; border-top: 1px dashed var(--color-line-strong); font-size: 13px; font-weight: 600; }
.flavors + .qty { border-top: 0; padding-top: 0; }
</style>
