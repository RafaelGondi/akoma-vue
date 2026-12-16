<script setup lang="ts">
/** Progress bar: one fill, or one segment per step when the steps are few. */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    /** Accessible name. Omit it only when the text beside the bar says the same. */
    label?: string
    /** One segment per unit of `max`, up to 8; a single fill beyond that */
    segmented?: boolean
    size?: 'sm' | 'md'
    /** Fill color, for categories. Defaults to the accent. */
    color?: string
    /** On a brand surface, such as a hero */
    onBrand?: boolean
  }>(),
  { max: 100, label: undefined, size: 'md', color: undefined },
)

const amount = computed(() => Math.min(Math.max(props.value || 0, 0), Math.max(props.max, 0)))
const percent = computed(() => (props.max > 0 ? (amount.value / props.max) * 100 : 0))
const steps = computed(() =>
  props.segmented && props.max >= 1 && props.max <= 8 ? Math.round(props.max) : 0,
)
</script>

<template>
  <div
    class="ak-progress"
    :class="[`ak-progress--${size}`, { 'ak-progress--steps': steps, 'ak-progress--on-brand': onBrand }]"
    :style="color ? { '--progress-fill': color } : undefined"
    :role="label ? 'progressbar' : undefined"
    :aria-hidden="label ? undefined : true"
    :aria-label="label"
    :aria-valuenow="label ? amount : undefined"
    :aria-valuemin="label ? 0 : undefined"
    :aria-valuemax="label ? max : undefined"
  >
    <template v-if="steps">
      <i v-for="step in steps" :key="step" :class="{ 'is-filled': step <= amount }" />
    </template>
    <i v-else class="is-filled" :style="{ width: `${percent}%` }" />
  </div>
</template>

<style scoped>
.ak-progress {
  --progress-fill: var(--accent);
  --progress-track: var(--bg-muted);
  display: flex;
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--progress-track);
}

.ak-progress--sm {
  height: 6px;
}

.ak-progress--on-brand {
  --progress-fill: var(--brand-mark);
  --progress-track: color-mix(in srgb, var(--on-brand) 26%, transparent);
}

.ak-progress i {
  border-radius: inherit;
  transition: width 280ms var(--ease-smooth);
}

.ak-progress--steps {
  gap: 4px;
  overflow: visible;
  background: none;
}

.ak-progress--steps i {
  flex: 1;
  background: var(--progress-track);
  transition: background-color var(--transition);
}

.ak-progress i.is-filled {
  background: var(--progress-fill);
}

@media (prefers-reduced-motion: no-preference) {
  .ak-progress--steps .is-filled {
    animation: ak-progress-step 250ms ease-out;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ak-progress i {
    transition: none;
  }
}

@keyframes ak-progress-step {
  0% {
    transform: scale(0.8);
  }

  60% {
    transform: scale(1.06);
  }
}
</style>
