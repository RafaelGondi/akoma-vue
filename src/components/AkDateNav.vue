<script setup lang="ts">
/** Steps through days, weeks or months. The slot replaces the label, e.g. with a “Today” button. */
import AkIconButton from './AkIconButton.vue'

defineProps<{
  label?: string
  /** Accessible names: “Previous month”, “Next month” */
  prevLabel: string
  nextLabel: string
  prevDisabled?: boolean
  nextDisabled?: boolean
}>()

const emit = defineEmits<{ prev: []; next: [] }>()

defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <div class="ak-date-nav">
    <AkIconButton
      variant="ghost"
      icon="caret-left-outline"
      :label="prevLabel"
      :disabled="prevDisabled"
      @click="emit('prev')"
    />
    <slot>
      <strong class="ak-date-nav__label" aria-live="polite">{{ label }}</strong>
    </slot>
    <AkIconButton
      variant="ghost"
      icon="caret-right-outline"
      :label="nextLabel"
      :disabled="nextDisabled"
      @click="emit('next')"
    />
  </div>
</template>

<style scoped>
.ak-date-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.ak-date-nav__label {
  min-width: 0;
  color: var(--text);
  font: 700 var(--text-lg) / 1.3 var(--font-display);
  letter-spacing: -0.02em;
  text-align: center;
}

.ak-date-nav__label::first-letter {
  text-transform: uppercase;
}
</style>
