<script setup lang="ts">
/** One emoji from a list chosen by the app. Long lists scroll inside the field. */
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    options: readonly string[]
    label: string
    /** Keep the label for screen readers only */
    hideLabel?: boolean
    disabled?: boolean
  }>(),
  { modelValue: '' },
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const choices = computed(() => [...new Set(props.options)])
</script>

<template>
  <div class="ak-field" :class="{ 'ak-field--disabled': disabled }">
    <span v-if="!hideLabel" :id="`ak-emoji-label-${id}`" class="ak-field__label">{{ label }}</span>
    <div
      class="ak-emoji-picker"
      role="radiogroup"
      :aria-label="hideLabel ? label : undefined"
      :aria-labelledby="hideLabel ? undefined : `ak-emoji-label-${id}`"
    >
      <label v-for="emoji in choices" :key="emoji" class="ak-emoji-picker__item">
        <input
          class="ak-emoji-picker__input"
          type="radio"
          :name="`ak-emoji-${id}`"
          :value="emoji"
          :checked="emoji === modelValue"
          :disabled="disabled"
          :aria-label="emoji"
          @change="emit('update:modelValue', emoji)"
        >
        <span class="ak-emoji-picker__face" aria-hidden="true">{{ emoji }}</span>
      </label>
    </div>
  </div>
</template>

<style scoped src="./field.css"></style>

<style scoped>
.ak-emoji-picker {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 4px;
  max-height: 216px;
  padding: var(--space-2);
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: var(--field-radius);
  background: var(--bg-soft);
}

.ak-emoji-picker__item {
  position: relative;
  cursor: pointer;
}

.ak-emoji-picker__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}

.ak-emoji-picker__face {
  display: grid;
  place-items: center;
  min-height: 44px;
  border-radius: var(--radius-md);
  font-size: 22px;
  line-height: 1;
}

.ak-emoji-picker__input:checked + .ak-emoji-picker__face {
  background: var(--accent-soft);
  box-shadow: inset 0 0 0 2px var(--accent);
}

.ak-emoji-picker__input:focus-visible + .ak-emoji-picker__face {
  outline: 2px solid var(--accent-ink);
  outline-offset: -2px;
}

.ak-emoji-picker__input:disabled {
  cursor: not-allowed;
}

@media (forced-colors: active) {
  .ak-emoji-picker__input:checked + .ak-emoji-picker__face {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}
</style>
