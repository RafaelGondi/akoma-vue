<script setup lang="ts" generic="T extends string | number">
/**
 * Switch between 2–4 views of the same screen. Native radios underneath, so
 * arrow keys work. To filter a list use chips; for more options, AkSelect.
 */
import { useId } from 'vue'
import AkIcon from './AkIcon.vue'
import type { SelectOption } from '../types'

defineProps<{
  modelValue: T
  options: readonly SelectOption<T>[]
  /** Accessible name of the group */
  label: string
}>()

const emit = defineEmits<{ 'update:modelValue': [value: T] }>()

const name = `ak-segmented-${useId()}`
</script>

<template>
  <div class="ak-segmented" role="radiogroup" :aria-label="label">
    <label
      v-for="option in options"
      :key="option.value"
      class="ak-segmented__item"
    >
      <input
        class="ak-segmented__input"
        type="radio"
        :name="name"
        :value="option.value"
        :checked="option.value === modelValue"
        :disabled="option.disabled"
        @change="emit('update:modelValue', option.value)"
      >
      <span class="ak-segmented__face">
        <AkIcon v-if="option.icon" :name="option.icon" :size="16" />
        <span class="ak-segmented__label">{{ option.label }}</span>
      </span>
    </label>
  </div>
</template>

<style scoped>
.ak-segmented {
  display: flex;
  width: 100%;
  padding: 4px;
  border-radius: calc(var(--field-radius) + 4px);
  background: var(--bg-soft);
}

.ak-segmented__item {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  cursor: pointer;
}

/* Covers the whole control, padding included: 48px tall target. */
.ak-segmented__input {
  position: absolute;
  inset: -4px 0;
  width: 100%;
  height: calc(100% + 8px);
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

.ak-segmented__face {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 4px 8px;
  border-radius: var(--field-radius);
  color: var(--text-secondary);
  font-size: var(--text-sm);
  font-weight: 650;
  line-height: 1.2;
  text-align: center;
  transition:
    background-color var(--transition),
    color var(--transition);
}

.ak-segmented__label {
  min-width: 0;
  overflow-wrap: anywhere;
}

.ak-segmented__input:hover:not(:checked):not(:disabled) + .ak-segmented__face {
  color: var(--text);
}

.ak-segmented__input:checked + .ak-segmented__face {
  background: var(--bg-elevated);
  color: var(--accent-ink);
  box-shadow: 0 0 0 1px var(--border);
}

.ak-segmented__input:focus-visible + .ak-segmented__face {
  box-shadow: var(--focus-ring);
}

.ak-segmented__input:disabled {
  cursor: not-allowed;
}

.ak-segmented__input:disabled + .ak-segmented__face {
  opacity: 0.46;
}

@media (forced-colors: active) {
  .ak-segmented__input:checked + .ak-segmented__face {
    outline: 2px solid Highlight;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ak-segmented__face {
    transition: none;
  }
}
</style>
