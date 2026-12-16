<script setup lang="ts">
/** Renders the `useToast` queue above the navigation. Mount once, at the root. */
import AkIcon from './AkIcon.vue'
import {
  pauseToasts,
  resumeToasts,
  useToast,
  type ToastAction,
  type ToastItem,
  type ToastTone,
} from '../composables/use-toast'
import { akomaLabels } from '../labels'
import type { CuidaIconName } from '../icons/cuida-icon-map'

defineSlots<{
  /** Custom artwork; falls back to the tone icon */
  icon?: (props: { toast: ToastItem }) => unknown
}>()

const { toasts, dismiss } = useToast()

const icons: Record<ToastTone, CuidaIconName> = {
  neutral: 'info-outline',
  success: 'check-circle-outline',
  danger: 'alert-outline',
}

function runAction(toast: ToastItem, action: ToastAction) {
  dismiss(toast.id)
  action.run()
}

function onFocusOut(event: FocusEvent) {
  const host = event.currentTarget as HTMLElement
  if (!host.contains(event.relatedTarget as Node | null)) resumeToasts()
}
</script>

<template>
  <Teleport to="body">
    <div
      class="ak-toast-host"
      role="status"
      aria-live="polite"
      aria-atomic="false"
      @pointerenter="pauseToasts"
      @pointerleave="resumeToasts"
      @focusin="pauseToasts"
      @focusout="onFocusOut"
    >
      <TransitionGroup name="ak-toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="ak-toast"
          :class="`ak-toast--${toast.tone}`"
        >
          <span class="ak-toast__icon" aria-hidden="true">
            <slot name="icon" :toast="toast">
              <AkIcon :name="toast.icon ?? icons[toast.tone]" :size="20" />
            </slot>
          </span>
          <div class="ak-toast__body">
            <p class="ak-toast__title">{{ toast.title }}</p>
            <p v-if="toast.description" class="ak-toast__description">{{ toast.description }}</p>
          </div>
          <button
            v-for="action in [toast.action, toast.secondary].filter((item) => !!item)"
            :key="action.label"
            type="button"
            class="ak-toast__action"
            @click="runAction(toast, action)"
          >
            {{ action.label }}
          </button>
          <button
            type="button"
            class="ak-toast__close"
            :aria-label="akomaLabels.close"
            @click="dismiss(toast.id)"
          >
            <AkIcon name="x-outline" :size="16" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.ak-toast-host {
  position: fixed;
  bottom: calc(var(--safe-bottom) + var(--nav-height) + var(--space-5));
  left: 50%;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: min(440px, calc(100% - var(--space-8)));
  transform: translateX(-50%);
  pointer-events: none;
}

.ak-toast {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 52px;
  padding: 4px 4px 4px var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--toast-bg);
  color: var(--toast-fg);
  box-shadow: var(--shadow-md);
  pointer-events: auto;
}

.ak-toast__icon {
  flex-shrink: 0;
  opacity: 0.7;
}

.ak-toast--success .ak-toast__icon {
  color: color-mix(in srgb, var(--success) 55%, var(--toast-fg));
  opacity: 1;
}

.ak-toast--danger .ak-toast__icon {
  color: color-mix(in srgb, var(--danger) 55%, var(--toast-fg));
  opacity: 1;
}

.ak-toast__body {
  flex: 1;
  min-width: 0;
  padding-block: 8px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.ak-toast__title {
  font-size: var(--text-md);
  font-weight: 600;
}

.ak-toast__description {
  margin-top: 2px;
  font-size: var(--text-sm);
  opacity: 0.8;
}

.ak-toast__action,
.ak-toast__close {
  flex-shrink: 0;
  min-width: 44px;
  min-height: 44px;
  border-radius: var(--radius-md);
  color: inherit;
}

.ak-toast__action {
  padding-inline: var(--space-3);
  font-size: var(--text-md);
  font-weight: 700;
}

.ak-toast__close {
  display: grid;
  place-items: center;
  opacity: 0.7;
}

.ak-toast__action + .ak-toast__action,
.ak-toast__action + .ak-toast__close {
  margin-left: calc(var(--space-3) * -1);
}

.ak-toast__action:hover,
.ak-toast__close:hover {
  background: color-mix(in srgb, currentColor 12%, transparent);
  opacity: 1;
}

.ak-toast__action:focus-visible,
.ak-toast__close:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
  opacity: 1;
}

.ak-toast-enter-active,
.ak-toast-leave-active,
.ak-toast-move {
  transition:
    opacity 0.2s ease,
    transform 0.24s var(--ease-out-expo);
}

.ak-toast-enter-from,
.ak-toast-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}

.ak-toast-leave-active {
  position: absolute;
  bottom: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ak-toast-enter-active,
  .ak-toast-leave-active,
  .ak-toast-move {
    transition: none;
  }
}
</style>
