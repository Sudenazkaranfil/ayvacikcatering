<script setup lang="ts">
/**
 * − [sayı] + adımlayıcı. Kurallar üst bileşende (pricing.ts) uygulanır:
 *  type   → yazarken (yalnızca geçerli değerleri kabul eder)
 *  commit → alan bırakılınca (sınırlara sabitler)
 *  step   → +/− düğmeleri
 * Bırakınca alanın görünen değeri her zaman gerçek değere eşitlenir.
 */
const props = withDefaults(defineProps<{
  value: number
  inputId: string
  label: string
  min?: number
  max?: number
  step?: number
  size?: 'md' | 'sm'
}>(), { min: undefined, max: undefined, step: 1, size: 'md' })
const emit = defineEmits<{ type: [raw: string], commit: [raw: string], step: [delta: number] }>()
const input = ref<HTMLInputElement | null>(null)

function onBlur(e: Event) {
  emit('commit', (e.target as HTMLInputElement).value)
  nextTick(() => { if (input.value) input.value.value = String(props.value) })
}
watch(() => props.value, (v) => {
  if (input.value && document.activeElement !== input.value) input.value.value = String(v)
})
</script>

<template>
  <div class="stepper" :class="{ 'stepper-sm': size === 'sm' }" @click.stop>
    <button type="button" :aria-label="`${label} azalt`" :aria-controls="inputId" @click="emit('step', -step)">
      <AppIcon name="minus" :size="16" />
    </button>
    <input
      :id="inputId" ref="input" type="number" inputmode="numeric" class="num"
      :min="min" :max="max" :step="step" :value="value" :aria-label="label"
      @input="emit('type', ($event.target as HTMLInputElement).value)" @blur="onBlur"
      @keydown.enter="($event.target as HTMLInputElement).blur()"
    >
    <button type="button" :aria-label="`${label} artır`" :aria-controls="inputId" @click="emit('step', step)">
      <AppIcon name="plus" :size="16" />
    </button>
  </div>
</template>
