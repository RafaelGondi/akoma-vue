<script setup lang="ts">
/** Actions for one item, opened from its “more” button. */
import { nextTick } from 'vue'
import AkIcon from './AkIcon.vue'
import AkSheet from './AkSheet.vue'
import type { MenuItem } from '../types'

defineProps<{
  open: boolean
  /** Names the item the actions apply to */
  title: string
  items: readonly MenuItem[]
}>()

const emit = defineEmits<{
  'update:open': [open: boolean]
  select: [value: string]
}>()

defineSlots<{
  /** Above the actions: artwork or details of the item */
  default?: () => unknown
  /** Replaces the icon of every action; render by `item.value` */
  icon?: (props: { item: MenuItem }) => unknown
}>()

async function choose(item: MenuItem) {
  emit('update:open', false)
  // The menu gives focus back first, so a sheet opened by the action keeps it.
  await nextTick()
  emit('select', item.value)
}
</script>

<template>
  <AkSheet :open="open" :title="title" @update:open="emit('update:open', $event)">
    <div v-if="$slots.default" class="ak-menu__intro"><slot /></div>
    <ul class="ak-menu">
      <li v-for="item in items" :key="item.value">
        <button
          type="button"
          class="ak-menu__item"
          :class="{ 'ak-menu__item--danger': item.danger }"
          :disabled="item.disabled"
          @click="choose(item)"
        >
          <span v-if="item.icon || $slots.icon" class="ak-menu__icon" aria-hidden="true">
            <slot name="icon" :item="item">
              <AkIcon v-if="item.icon" :name="item.icon" :size="20" />
            </slot>
          </span>
          {{ item.label }}
        </button>
      </li>
    </ul>
  </AkSheet>
</template>

<style scoped>
.ak-menu__intro {
  padding: 0 var(--space-5) var(--space-3);
}

.ak-menu {
  padding: 0 var(--space-2) var(--space-4);
  list-style: none;
}

.ak-menu__item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 48px;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: 600;
  text-align: left;
  transition: background-color var(--transition);
}

.ak-menu__item:hover:not(:disabled) {
  background: var(--bg-soft);
}

.ak-menu__item:active:not(:disabled) {
  background: var(--bg-muted);
}

.ak-menu__item:focus-visible {
  outline-offset: -2px;
}

.ak-menu__item:disabled {
  opacity: 0.46;
  cursor: not-allowed;
}

.ak-menu__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  color: var(--text-secondary);
}

.ak-menu__item--danger,
.ak-menu__item--danger .ak-menu__icon {
  color: var(--danger);
}
</style>
