<script setup lang="ts">
/**
 * A line between two blocks, with an optional label: “or”, “Yesterday”.
 * Between the items of one block, use the `.ak-divided` class on the parent.
 */
defineProps<{
  label?: string
  /** On a brand surface, such as a hero */
  onBrand?: boolean
}>()
</script>

<template>
  <div v-if="label" class="ak-divider ak-divider--label" :class="{ 'ak-divider--on-brand': onBrand }">{{ label }}</div>
  <hr v-else class="ak-divider" :class="{ 'ak-divider--on-brand': onBrand }">
</template>

<style scoped>
.ak-divider {
  --divider: var(--border);
  width: 100%;
  margin: 0;
  border: 0;
}

hr.ak-divider,
.ak-divider--label::before,
.ak-divider--label::after {
  height: 1px;
  background: var(--divider);
}

.ak-divider--label {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-secondary);
  font-size: var(--text-xs);
  font-weight: 600;
}

.ak-divider--label::before,
.ak-divider--label::after {
  content: '';
  flex: 1;
}

.ak-divider--on-brand {
  --divider: color-mix(in srgb, var(--on-brand) 20%, transparent);
  color: color-mix(in srgb, var(--on-brand) 84%, transparent);
}
</style>
