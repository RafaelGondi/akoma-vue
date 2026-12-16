<script setup lang="ts">
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    disabled?: boolean
    required?: boolean
    rows?: number
    maxlength?: number
    name?: string
  }>(),
  {
    modelValue: '',
    disabled: false,
    required: false,
    rows: 4,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const uid = useId()
const inputId = computed(() => `ak-textarea-${uid}`)
const hintId = computed(() => (props.hint || props.error ? `ak-textarea-hint-${uid}` : undefined))

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <label class="ak-field" :class="{ 'ak-field--disabled': disabled, 'ak-field--error': !!error }">
    <span v-if="label" class="ak-field__label">
      {{ label }}
      <span v-if="required" class="ak-field__required" aria-hidden="true">*</span>
    </span>
    <textarea
      :id="inputId"
      class="ak-field__control"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :name="name"
      :rows="rows"
      :maxlength="maxlength"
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

<style scoped>
.ak-field__control {
  min-height: 100px;
  padding: 12px 15px;
  font-size: var(--text-base);
  line-height: 1.6;
  resize: vertical;
}

/* iOS Safari zooms the viewport on focus of any field under 16px */
@media (max-width: 640px) {
  .ak-field__control {
    font-size: 16px;
  }
}
</style>
