<script setup lang="ts">
defineProps<{
  title?: string
}>()

defineSlots<{
  default?: () => unknown
  action?: () => unknown
}>()
</script>

<template>
  <header class="ak-section-header">
    <h2 class="ak-section-header__title">
      <slot>{{ title }}</slot>
    </h2>
    <div v-if="$slots.action" class="ak-section-header__action">
      <slot name="action" />
    </div>
  </header>
</template>

<style scoped>
.ak-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.ak-section-header__title {
  margin: 0;
  color: var(--section-title-color);
  font-family: var(--font-display);
  font-size: var(--section-title-size);
  font-weight: 700;
  letter-spacing: var(--section-title-tracking);
  line-height: 1.3;
  text-transform: var(--section-title-transform);
}

.ak-section-header__action {
  flex-shrink: 0;
}
</style>
