<script setup lang="ts">
import {
  nextTick,
  onMounted,
  onUnmounted,
  provide,
  reactive,
  ref,
  toRef,
  watch,
} from 'vue'
import { akomaLabels } from '../labels'
import { TAB_BAR_KEY } from './tab-bar-context'

const props = defineProps<{
  modelValue: string
  /** Expose items as page navigation (`aria-current`) instead of tabs */
  navigation?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const trackRef = ref<HTMLElement | null>(null)
const items = reactive(new Map<string, HTMLElement>())
const indicator = ref({ x: 0, y: 0, w: 0, h: 0, ready: false })

function updateIndicator() {
  const track = trackRef.value
  const el = items.get(props.modelValue)
  if (!track || !el) {
    indicator.value.ready = false
    return
  }

  const trackRect = track.getBoundingClientRect()
  const icon = el.querySelector('.ak-tab-bar__icon') as HTMLElement | null
  const targetRect = (icon ?? el).getBoundingClientRect()
  indicator.value = {
    x: targetRect.left - trackRect.left,
    y: targetRect.top - trackRect.top,
    w: targetRect.width,
    h: targetRect.height,
    ready: true,
  }
}

function register(value: string, el: HTMLElement) {
  items.set(value, el)
  void nextTick(updateIndicator)
}

function unregister(value: string) {
  items.delete(value)
  void nextTick(updateIndicator)
}

let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  void nextTick(updateIndicator)
  resizeObserver = new ResizeObserver(() => updateIndicator())
  if (trackRef.value) resizeObserver.observe(trackRef.value)
})

onUnmounted(() => resizeObserver?.disconnect())

watch(
  () => props.modelValue,
  () => void nextTick(updateIndicator),
)

provide(TAB_BAR_KEY, {
  active: toRef(props, 'modelValue'),
  navigation: toRef(props, 'navigation'),
  select: (value: string) => emit('update:modelValue', value),
  register,
  unregister,
})
</script>

<template>
  <nav class="ak-tab-bar" :aria-label="akomaLabels.primaryNav">
    <div ref="trackRef" class="ak-tab-bar__track" :role="navigation ? undefined : 'tablist'">
      <span
        class="ak-tab-bar__indicator"
        :class="{ 'ak-tab-bar__indicator--ready': indicator.ready }"
        :style="{
          transform: `translate(${indicator.x}px, ${indicator.y}px)`,
          width: `${indicator.w}px`,
          height: `${indicator.h}px`,
        }"
        aria-hidden="true"
      />
      <slot />
    </div>
  </nav>
</template>

<style scoped>
.ak-tab-bar {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 50;
  padding: 0 8px calc(8px + var(--safe-bottom));
  pointer-events: none;
  background: linear-gradient(transparent, var(--bg) 75%);
}

.ak-tab-bar__track {
  position: relative;
  display: flex;
  align-items: stretch;
  width: 100%;
  max-width: min(560px, var(--shell-max));
  min-height: var(--nav-height);
  margin: 0 auto;
  padding-inline: 4px;
  border: 1px solid var(--border);
  border-radius: 24px;
  background: var(--nav-glass);
  box-shadow: var(--shadow-nav);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  pointer-events: auto;
}

.ak-tab-bar__indicator {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: var(--radius-full);
  background: var(--accent-soft);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 340ms var(--ease-out-expo),
    width 340ms var(--ease-out-expo),
    height 340ms var(--ease-out-expo),
    opacity 220ms var(--ease-smooth);
}

.ak-tab-bar__indicator--ready {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .ak-tab-bar__indicator {
    transition: none;
  }
}
</style>
