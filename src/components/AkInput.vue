<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import type { InputSize } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    type?: string
    disabled?: boolean
    required?: boolean
    size?: InputSize
    autocomplete?: string
    name?: string
    readonly?: boolean
    inputmode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'
    enterkeyhint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send'
    maxlength?: number
    pattern?: string
    /** Number and date limits (`type="number"`, `type="date"`…) */
    min?: string | number
    max?: string | number
    step?: string | number
  }>(),
  {
    modelValue: '',
    type: 'text',
    disabled: false,
    required: false,
    readonly: false,
    size: 'md',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const controlRef = ref<HTMLInputElement | null>(null)
const uid = useId()
const inputId = computed(() => `ak-input-${uid}`)
const hintId = computed(() => (props.hint || props.error ? `ak-input-hint-${uid}` : undefined))

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

defineExpose({
  focus: () => controlRef.value?.focus(),
  select: () => controlRef.value?.select(),
})
</script>

<template>
  <label class="ak-field" :class="{ 'ak-field--disabled': disabled, 'ak-field--error': !!error }">
    <span v-if="label" class="ak-field__label">
      {{ label }}
      <span v-if="required" class="ak-field__required" aria-hidden="true">*</span>
    </span>
    <input
      :id="inputId"
      ref="controlRef"
      class="ak-field__control"
      :class="`ak-field__control--${size}`"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :name="name"
      :autocomplete="autocomplete"
      :readonly="readonly"
      :inputmode="inputmode"
      :enterkeyhint="enterkeyhint"
      :maxlength="maxlength"
      :pattern="pattern"
      :min="min"
      :max="max"
      :step="step"
      :aria-invalid="!!error || undefined"
      :aria-describedby="hintId"
      @input="onInput"
    />
    <span v-if="error || hint" :id="hintId" class="ak-field__hint">
      {{ error || hint }}
    </span>
  </label>
</template>

<style scoped src="./field.css"></style>
