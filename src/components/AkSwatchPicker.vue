<script setup lang="ts">
/** One color among a fixed palette. Native radios underneath, so arrow keys work. */
import { useId } from 'vue'
import type { SwatchOption } from '../types'

withDefaults(
  defineProps<{
    modelValue?: string
    options: readonly SwatchOption[]
    label: string
    /** Keep the label for screen readers only */
    hideLabel?: boolean
    disabled?: boolean
  }>(),
  { modelValue: '' },
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
</script>

<template>
  <div class="ak-field" :class="{ 'ak-field--disabled': disabled }">
    <span v-if="!hideLabel" :id="`ak-swatch-label-${id}`" class="ak-field__label">{{ label }}</span>
    <div
      class="ak-swatch-picker"
      role="radiogroup"
      :aria-label="hideLabel ? label : undefined"
      :aria-labelledby="hideLabel ? undefined : `ak-swatch-label-${id}`"
    >
      <label v-for="option in options" :key="option.value" class="ak-swatch-picker__item">
        <input
          class="ak-swatch-picker__input"
          type="radio"
          :name="`ak-swatch-${id}`"
          :value="option.value"
          :checked="option.value === modelValue"
          :disabled="disabled"
          :aria-label="option.label"
          @change="emit('update:modelValue', option.value)"
        >
        <span class="ak-swatch-picker__face" :style="{ background: option.color }" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg>
        </span>
      </label>
    </div>
  </div>
</template>

<style scoped src="./field.css"></style>

<style scoped>
.ak-swatch-picker {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 4px;
}

.ak-swatch-picker__item {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 44px;
  cursor: pointer;
}

.ak-swatch-picker__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

.ak-swatch-picker__face {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

/* The check sits on its own disc, so it reads on light and dark colors alike. */
.ak-swatch-picker__face svg {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--bg-elevated);
  fill: none;
  stroke: var(--text);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
}

.ak-swatch-picker__input:checked + .ak-swatch-picker__face svg {
  opacity: 1;
}

.ak-swatch-picker__input:focus-visible + .ak-swatch-picker__face {
  outline: 2px solid var(--accent-ink);
  outline-offset: 2px;
}

.ak-swatch-picker__input:disabled {
  cursor: not-allowed;
}

@media (forced-colors: active) {
  .ak-swatch-picker__face {
    forced-color-adjust: none;
  }
}
</style>
