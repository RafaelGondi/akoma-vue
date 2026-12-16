<script setup lang="ts" generic="T extends string | number">
/** Native select: one choice among many, with the platform's own picker. */
import { computed, useId } from 'vue'
import type { InputSize, SelectOption } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue?: T | null
    options: readonly SelectOption<T>[]
    label?: string
    /** Keep the label for screen readers only (toolbars, headers) */
    hideLabel?: boolean
    /** Shown while nothing is selected */
    placeholder?: string
    hint?: string
    error?: string
    disabled?: boolean
    required?: boolean
    size?: InputSize
    name?: string
  }>(),
  {
    modelValue: null,
    size: 'md',
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: T] }>()

const uid = useId()
const hintId = computed(() => (props.hint || props.error ? `ak-select-hint-${uid}` : undefined))

/** v-model keeps the choice right when `options` changes after mount. */
const selected = computed({
  get: () => props.modelValue as T | null,
  set: (value) => {
    if (value !== null) emit('update:modelValue', value as T)
  },
})
</script>

<template>
  <label class="ak-field" :class="{ 'ak-field--disabled': disabled, 'ak-field--error': !!error }">
    <span v-if="label" :class="hideLabel ? 'ak-select__sr' : 'ak-field__label'">
      {{ label }}
      <span v-if="required" class="ak-field__required" aria-hidden="true">*</span>
    </span>
    <span class="ak-select">
      <select
        v-model="selected"
        class="ak-field__control ak-select__control"
        :class="[`ak-field__control--${size}`, { 'ak-select__control--toolbar': hideLabel }]"
        :disabled="disabled"
        :required="required"
        :name="name"
        :aria-invalid="!!error || undefined"
        :aria-describedby="hintId"
      >
        <option v-if="placeholder" :value="null" disabled>{{ placeholder }}</option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
      </select>
      <svg class="ak-select__chevron" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
    <span v-if="error || hint" :id="hintId" class="ak-field__hint">
      {{ error || hint }}
    </span>
  </label>
</template>

<style scoped src="./field.css"></style>

<style scoped>
.ak-select {
  position: relative;
  display: block;
}

.ak-select__control {
  -webkit-appearance: none;
  appearance: none;
  padding-right: 38px;
  text-overflow: ellipsis;
  cursor: pointer;
}

.ak-select__control:not(:focus, [aria-invalid]),
.ak-select__control:not(:focus, [aria-invalid]):hover:not(:disabled) {
  border-color: var(--picker-border);
  background: var(--picker-bg);
}

.ak-select__control:not(:focus, [aria-invalid]):hover:not(:disabled) {
  border-color: var(--control-border);
}

.ak-select__control--toolbar {
  color: var(--accent-ink);
  font-weight: 600;
}

.ak-select__control option {
  background: var(--bg-elevated);
  color: var(--text);
}

.ak-select__chevron {
  position: absolute;
  top: 50%;
  right: 12px;
  color: var(--text-secondary);
  transform: translateY(-50%);
  pointer-events: none;
}

.ak-select__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
