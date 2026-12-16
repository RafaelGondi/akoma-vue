<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'
import AkIcon from './AkIcon.vue'
import { TAB_BAR_KEY } from './tab-bar-context'
import type { CuidaIconName } from '../icons/cuida-icon-map'

const props = withDefaults(
  defineProps<{
    value: string
    label: string
    icon?: CuidaIconName
    disabled?: boolean
    /** Shows a dot on the icon; the text describes it to screen readers */
    notice?: string
  }>(),
  {
    disabled: false,
  },
)

defineSlots<{
  icon?: () => unknown
}>()

const tabBar = inject(TAB_BAR_KEY)

if (!tabBar) {
  throw new Error('AkTabBarItem must be used inside AkTabBar')
}

const ctx = tabBar
const itemRef = ref<HTMLButtonElement | null>(null)
const active = computed(() => ctx.active.value === props.value)

onMounted(() => {
  if (itemRef.value) ctx.register(props.value, itemRef.value)
})

onUnmounted(() => {
  ctx.unregister(props.value)
})

function select() {
  if (props.disabled) return
  ctx.select(props.value)
}
</script>

<template>
  <button
    ref="itemRef"
    type="button"
    class="ak-tab-bar__item"
    :class="{ 'ak-tab-bar__item--active': active }"
    :role="ctx.navigation.value ? undefined : 'tab'"
    :aria-selected="ctx.navigation.value ? undefined : active"
    :aria-current="ctx.navigation.value && active ? 'page' : undefined"
    :aria-label="notice ? `${label}, ${notice}` : label"
    :disabled="disabled"
    @click="select"
  >
    <span class="ak-tab-bar__icon" aria-hidden="true">
      <slot name="icon">
        <AkIcon v-if="icon" :name="icon" :size="20" />
      </slot>
      <span v-if="notice" class="ak-tab-bar__notice" />
    </span>
    <span class="ak-tab-bar__label">{{ label }}</span>
  </button>
</template>

<style scoped>
.ak-tab-bar__item {
  position: relative;
  z-index: 1;
  display: flex;
  /* Longer labels take the room that short ones leave. */
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 0;
  padding: 8px 2px 7px;
  border: 0;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--text-2xs);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: 0.01em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--transition),
    transform 180ms var(--ease-spring);
}

.ak-tab-bar__item:hover:not(:disabled):not(.ak-tab-bar__item--active) {
  color: var(--text);
}

.ak-tab-bar__item:active:not(:disabled) {
  transform: scale(0.96);
}

.ak-tab-bar__item--active {
  color: var(--accent-ink);
}

.ak-tab-bar__item:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ak-tab-bar__item:focus-visible {
  outline: none;
  box-shadow: inset var(--focus-ring);
}

/* The icon slot dims when inactive; the dot must not. */
.ak-tab-bar__icon:has(.ak-tab-bar__notice) {
  opacity: 1;
}

.ak-tab-bar__notice {
  position: absolute;
  top: 2px;
  left: calc(50% + 8px);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 2px var(--bg-elevated);
}

/* Capsule slot — indicator snaps to this box (GitHub-style). */
.ak-tab-bar__icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  max-width: 100%;
  height: 28px;
  line-height: 0;
  opacity: 0.72;
  transition: opacity var(--transition);
}

.ak-tab-bar__item--active .ak-tab-bar__icon {
  opacity: 1;
}

.ak-tab-bar__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    color var(--transition),
    font-weight 280ms var(--ease-smooth);
}

.ak-tab-bar__item--active .ak-tab-bar__label {
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .ak-tab-bar__item:active:not(:disabled) {
    transform: none;
  }
}
</style>
