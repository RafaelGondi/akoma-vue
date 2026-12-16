<script setup lang="ts">
import { provide } from 'vue'
import type { ListVariant } from '../types'

withDefaults(
  defineProps<{
    /**
     * `framed` = card of rows · `plain` = no frame, for lists already
     * inside a card or sheet
     */
    variant?: ListVariant
  }>(),
  { variant: 'framed' },
)

provide('ak-list', true)
</script>

<template>
  <ul class="ak-list" :class="`ak-list--${variant}`">
    <slot />
  </ul>
</template>

<style scoped>
.ak-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--card-border);
  border-radius: var(--card-radius);
  background: var(--list-bg, var(--bg));
  overflow: hidden;
}

/* Rows read these; each variant resets them so nested lists don't inherit. */
.ak-list--framed {
  --list-bg: var(--list-surface);
  --list-divider-inset: var(--list-inset);
  --list-row-pad-x: var(--space-4);
  padding-block: var(--list-pad-block);
}

.ak-list--plain {
  --list-bg: transparent;
  --list-divider-inset: 0px;
  --list-row-pad-x: 0px;
  border: 0;
  border-radius: 0;
}
</style>
