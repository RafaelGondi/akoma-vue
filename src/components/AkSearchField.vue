<script setup lang="ts">
/** Search box with clear button. Esc clears first, then reaches the page. */
import { ref } from 'vue'
import AkIcon from './AkIcon.vue'
import { akomaLabels } from '../labels'

withDefaults(
  defineProps<{
    modelValue?: string
    /** Accessible name: “Search habits” */
    label: string
    placeholder?: string
    disabled?: boolean
  }>(),
  { modelValue: '' },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  /** Enter pressed, for searches that only run on submit */
  search: [value: string]
}>()

const inputRef = ref<HTMLInputElement | null>(null)

function clear() {
  emit('update:modelValue', '')
  inputRef.value?.focus()
}

function onEscape(event: KeyboardEvent) {
  if (!inputRef.value?.value) return
  event.preventDefault()
  event.stopPropagation()
  clear()
}

defineExpose({ focus: () => inputRef.value?.focus() })
</script>

<template>
  <div class="ak-search" :class="{ 'ak-search--disabled': disabled }">
    <AkIcon class="ak-search__icon" name="search-outline" :size="18" />
    <input
      ref="inputRef"
      class="ak-search__input"
      type="search"
      enterkeyhint="search"
      autocomplete="off"
      :value="modelValue"
      :aria-label="label"
      :placeholder="placeholder ?? label"
      :disabled="disabled"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @keydown.esc="onEscape"
      @keydown.enter="emit('search', ($event.target as HTMLInputElement).value)"
    >
    <button
      v-if="modelValue && !disabled"
      type="button"
      class="ak-search__clear"
      :aria-label="akomaLabels.clearSearch"
      @click="clear"
    >
      <AkIcon name="x-outline" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.ak-search {
  position: relative;
  width: 100%;
}

.ak-search__icon {
  position: absolute;
  top: 50%;
  left: 14px;
  color: var(--text-secondary);
  transform: translateY(-50%);
  pointer-events: none;
}

.ak-search__input {
  width: 100%;
  min-height: 46px;
  padding: 10px 46px 10px 42px;
  border: 1px solid var(--picker-border);
  border-radius: var(--field-radius);
  background: var(--picker-bg);
  font-size: 16px;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  transition:
    border-color var(--transition),
    background-color var(--transition);
}

.ak-search__input::-webkit-search-cancel-button {
  display: none;
}

.ak-search__input::placeholder {
  color: var(--text-tertiary);
}

.ak-search__input:focus {
  border-color: var(--accent);
  background: var(--bg-elevated);
  box-shadow: var(--focus-ring);
}

.ak-search__clear {
  position: absolute;
  top: 1px;
  right: 1px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--field-radius);
  color: var(--text-secondary);
}

.ak-search__clear:hover {
  color: var(--text);
}

.ak-search--disabled {
  opacity: 0.6;
}
</style>
