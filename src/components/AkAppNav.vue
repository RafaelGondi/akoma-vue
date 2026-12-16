<script setup lang="ts">
/**
 * Primary navigation of an app: bottom bar on phones and tablets, side rail
 * from 900px with a mouse or trackpad.
 * Place it as a direct child of `.ak-app-root`; the rail then reserves its
 * own space in `.ak-app-main`. Router-agnostic: bind `v-model` to the route.
 */
import AkIcon from './AkIcon.vue'
import AkTabBar from './AkTabBar.vue'
import AkTabBarItem from './AkTabBarItem.vue'
import type { AppNavItem } from '../types'

defineProps<{
  modelValue: string
  items: readonly AppNavItem[]
}>()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

defineSlots<{
  /** Replaces the icon of every item; render by `item.value` */
  icon?: (props: { item: AppNavItem; active: boolean }) => unknown
}>()
</script>

<template>
  <AkTabBar
    class="ak-app-nav"
    navigation
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <AkTabBarItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :label="item.label"
      :notice="item.notice"
    >
      <template #icon>
        <slot name="icon" :item="item" :active="item.value === modelValue">
          <AkIcon v-if="item.icon" :name="item.icon" :size="20" />
        </slot>
      </template>
    </AkTabBarItem>
  </AkTabBar>
</template>

<!-- Not scoped: reaches the bar's parts and the shell. The repeated class
     outranks the bar's own scoped styles. -->
<style>
@media (min-width: 900px) {
  .ak-app-root:has(> .ak-app-nav) {
    --shell-max: none;
  }

  .ak-app-nav.ak-tab-bar.ak-app-nav .ak-tab-bar__track {
    max-width: 560px;
  }
}

@media (min-width: 900px) and (hover: hover) and (pointer: fine) {
  .ak-app-root:has(> .ak-app-nav) {
    --nav-height: 24px;
    --fab-bottom: calc(var(--safe-bottom) + var(--space-6));
  }

  .ak-app-root:has(> .ak-app-nav) > .ak-app-main {
    margin-left: calc(104px + env(safe-area-inset-left, 0px));
  }

  .ak-app-nav.ak-tab-bar.ak-app-nav {
    inset: 0 auto 0 0;
    width: calc(104px + env(safe-area-inset-left, 0px));
    padding: calc(24px + var(--safe-top)) 8px 24px calc(8px + env(safe-area-inset-left, 0px));
    border: 0;
    border-right: 1px solid var(--border);
    background: var(--bg-elevated);
    overflow-y: auto;
    pointer-events: auto;
  }

  .ak-app-nav.ak-tab-bar.ak-app-nav .ak-tab-bar__track {
    flex-direction: column;
    justify-content: flex-start;
    gap: 8px;
    max-width: none;
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .ak-app-nav.ak-tab-bar.ak-app-nav .ak-tab-bar__item {
    flex: 0 0 64px;
    border-radius: var(--radius-md);
  }

  /* Center toasts on the content, not on the window. */
  body:has(.ak-app-nav) .ak-toast-host {
    bottom: calc(var(--safe-bottom) + var(--space-8));
    left: calc(50% + 52px);
  }
}
</style>
