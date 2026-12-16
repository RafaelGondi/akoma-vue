<script setup lang="ts">
/** The day in one card: what is left, a single action and the app's artwork. */
withDefaults(
  defineProps<{
    /** Short context above the title: “Today's review” */
    label?: string
    title: string
    meta?: string
    /** `brand` = dark brand surface · `soft` = light tint, for full scenes */
    tone?: 'brand' | 'soft'
  }>(),
  { label: undefined, meta: undefined, tone: 'brand' },
)

defineSlots<{
  /** Decorative artwork behind the text, hidden from screen readers */
  art?: () => unknown
  label?: () => unknown
  /** Progress or figures, below the title */
  default?: () => unknown
  action?: () => unknown
}>()
</script>

<template>
  <section class="ak-hero" :class="`ak-hero--${tone}`">
    <div v-if="$slots.art" class="ak-hero__art" aria-hidden="true"><slot name="art" /></div>
    <div v-if="label || $slots.label" class="ak-hero__label"><slot name="label">{{ label }}</slot></div>
    <h2 class="ak-hero__title">{{ title }}</h2>
    <p v-if="meta" class="ak-hero__meta">{{ meta }}</p>
    <div v-if="$slots.default" class="ak-hero__body"><slot /></div>
    <div v-if="$slots.action" class="ak-hero__action"><slot name="action" /></div>
  </section>
</template>

<style scoped>
.ak-hero {
  /* Room kept free for the artwork */
  --hero-text: 68%;
  position: relative;
  padding: clamp(18px, 3.2vw, 34px) clamp(18px, 3.6vw, 40px);
  overflow: hidden;
  border-radius: var(--card-radius);
  isolation: isolate;
}

.ak-hero--brand {
  background:
    radial-gradient(ellipse at 100% 0%, var(--brand-glow), transparent 66%),
    var(--brand);
  color: var(--on-brand);
}

.ak-hero--soft {
  background: var(--accent-soft);
  color: var(--text);
}

.ak-hero__art {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.ak-hero__label,
.ak-hero__title,
.ak-hero__meta {
  max-width: var(--hero-text);
  overflow-wrap: anywhere;
}

.ak-hero__label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-sm);
  font-weight: 650;
}

.ak-hero--soft .ak-hero__label {
  color: var(--accent-ink);
}

.ak-hero__title {
  margin-top: 6px;
  color: inherit;
  font-size: clamp(27px, 3.6vw, 42px);
  font-weight: 740;
  line-height: 1.1;
  letter-spacing: -0.035em;
}

.ak-hero__meta {
  margin-top: 8px;
  font-size: var(--text-md);
  line-height: 1.4;
  opacity: 0.86;
}

.ak-hero__body {
  margin-top: 16px;
}

.ak-hero__action {
  margin-top: 18px;
}
</style>
