<script setup lang="ts">
/** A whole number in a settings list. Emits when the field is left, already within the limits. */
import { useId } from 'vue'
import AkListRow from './AkListRow.vue'

const props = defineProps<{
  modelValue: number
  label: string
  hint?: string
  /** Text around the field: “1 /”, “min” */
  prefix?: string
  unit?: string
  min: number
  max: number
  disabled?: boolean
}>()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

defineSlots<{ leading?: () => unknown }>()

const id = `ak-number-${useId()}`

function commit(event: Event) {
  const input = event.target as HTMLInputElement
  const typed = input.valueAsNumber
  const value = Number.isFinite(typed)
    ? Math.min(props.max, Math.max(props.min, Math.round(typed)))
    : props.modelValue
  input.value = String(value)
  if (value !== props.modelValue) emit('update:modelValue', value)
}
</script>

<template>
  <AkListRow>
    <template v-if="$slots.leading" #leading><slot name="leading" /></template>
    <label :for="id">{{ label }}</label>
    <template v-if="hint" #subtitle><span :id="`${id}-hint`">{{ hint }}</span></template>
    <template #trailing>
      <span class="ak-number-row">
        <span v-if="prefix">{{ prefix }}</span>
        <input
          :id="id"
          class="ak-number-row__input"
          type="number"
          inputmode="numeric"
          :min="min"
          :max="max"
          :value="modelValue"
          :disabled="disabled"
          :aria-describedby="hint ? `${id}-hint` : undefined"
          @change="commit"
          @keydown.enter="($event.target as HTMLInputElement).blur()"
        >
        <span v-if="unit">{{ unit }}</span>
      </span>
    </template>
  </AkListRow>
</template>

<style scoped>
.ak-number-row {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
}

.ak-number-row__input {
  width: 72px;
  min-height: 44px;
  padding: 4px;
  border: 1px solid var(--field-border);
  border-radius: var(--field-radius);
  background: var(--field-bg);
  color: var(--text);
  font-size: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
  -moz-appearance: textfield;
  appearance: textfield;
}

.ak-number-row__input::-webkit-inner-spin-button,
.ak-number-row__input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  appearance: none;
}

.ak-number-row__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
