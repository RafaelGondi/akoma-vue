<script setup lang="ts">
import AkEmptyScene, { type AkEmptySceneName } from './AkEmptyScene.vue'

withDefaults(
  defineProps<{
    title: string
    description?: string
    /** Illustration. The `icon` slot, when used, takes its place. */
    scene?: AkEmptySceneName
    /** In a row, for panels, lists and charts. */
    compact?: boolean
    /** No background or border, for containers that already have them. */
    plain?: boolean
  }>(),
  { description: undefined, scene: 'sprout' }
)

defineSlots<{
  icon?: () => unknown
  action?: () => unknown
}>()
</script>

<template>
  <div class="ak-empty" :class="{ 'ak-empty--compact': compact, 'ak-empty--plain': plain }">
    <div class="ak-empty__view" aria-hidden="true">
      <template v-if="!compact">
        <i class="ak-empty__orb" />
        <!-- The ground has the card colour, so the text rests on the landscape. -->
        <svg class="ak-empty__hills" viewBox="0 0 400 140" preserveAspectRatio="none">
          <path class="far" d="M0 92c48-26 84-34 128-10 40-38 84-44 132-8 46-22 92-20 140 8v58H0z" />
          <path class="near" d="M0 116c70-28 130-22 190-6 70-26 140-24 210 2v28H0z" />
          <path class="ground" d="M0 136c90-24 310-24 400 0v5H0z" />
        </svg>
      </template>
      <span v-if="$slots.icon" class="ak-empty__icon">
        <slot name="icon" />
      </span>
      <AkEmptyScene v-else class="ak-empty__scene" :scene="scene" />
    </div>
    <div class="ak-empty__copy">
      <component :is="compact ? 'p' : 'h3'" class="ak-empty__title">{{ title }}</component>
      <p v-if="description" class="ak-empty__description">{{ description }}</p>
      <div v-if="$slots.action" class="ak-empty__action">
        <slot name="action" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ak-empty {
  /* Inside flex columns the card would shrink and cut the text. */
  flex-shrink: 0;
  overflow: hidden;
  border: 1px solid var(--card-border);
  border-radius: var(--card-radius);
  background: var(--card-bg);
  text-align: center;
  overflow-wrap: anywhere;
}

.ak-empty__view {
  position: relative;
  height: 168px;
  background: linear-gradient(
    color-mix(in srgb, var(--accent-soft) 70%, var(--bg-elevated)),
    color-mix(in srgb, #f6e3b4 45%, var(--bg-elevated))
  );
}

.ak-empty__orb {
  position: absolute;
  top: 26px;
  left: calc(50% + 80px);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #f3c767;
  box-shadow: 0 0 0 12px #f3c7672e;
}

.ak-empty__hills {
  position: absolute;
  inset: auto 0 -1px;
  width: 100%;
  height: 130px;
}

.far {
  fill: color-mix(in srgb, var(--accent) 15%, var(--bg-elevated));
}

.near {
  fill: color-mix(in srgb, var(--accent) 27%, var(--bg-elevated));
}

.ground {
  fill: var(--card-bg);
}

.ak-empty__scene {
  position: absolute;
  bottom: 4px;
  left: 50%;
  width: 160px;
  height: 128px;
  margin-left: -80px;
}

.ak-empty__icon {
  position: absolute;
  bottom: 24px;
  left: 50%;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-left: -36px;
  border-radius: 24px;
  background: var(--card-bg);
  color: var(--accent-ink);
  box-shadow: var(--shadow-md);
}

/* Over the icon's own inline size. */
.ak-empty__icon :deep(:is(svg, .ak-icon)) {
  width: 32px !important;
  height: 32px !important;
}

.ak-empty__copy {
  padding: 10px 24px 28px;
}

.ak-empty__title {
  margin: 0;
  color: var(--text);
  font: 700 19px/1.3 var(--font-display);
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.ak-empty__description {
  max-width: 34ch;
  margin: 6px auto 0;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.5;
  text-wrap: balance;
}

.ak-empty__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

.ak-empty--compact {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  text-align: left;
}

.ak-empty--plain {
  border: 0;
  border-radius: 0;
  background: none;
}

.ak-empty--plain.ak-empty--compact {
  padding: 8px 0;
}

.ak-empty--plain .ak-empty__view {
  border-radius: 18px;
}

.ak-empty--compact .ak-empty__view {
  flex: none;
  width: 68px;
  height: 68px;
  overflow: hidden;
  border-radius: 18px;
  background: linear-gradient(
    var(--accent-soft) 78%,
    color-mix(in srgb, var(--accent) 27%, var(--bg-elevated)) 78%
  );
}

.ak-empty--compact .ak-empty__scene {
  bottom: 7px;
  width: 70px;
  height: 56px;
  margin-left: -35px;
}

.ak-empty--compact .ak-empty__icon {
  inset: 0;
  width: auto;
  height: auto;
  margin: 0;
  background: none;
  box-shadow: none;
}

.ak-empty--compact .ak-empty__icon :deep(:is(svg, .ak-icon)) {
  width: 26px !important;
  height: 26px !important;
}

.ak-empty--compact .ak-empty__copy {
  min-width: 0;
  padding: 0;
}

.ak-empty--compact .ak-empty__title {
  font-size: 15px;
}

.ak-empty--compact .ak-empty__description {
  margin: 2px 0 0;
  font-size: 13px;
}

.ak-empty--compact .ak-empty__action {
  justify-content: flex-start;
  margin-top: 6px;
}

[data-theme='dark'] .ak-empty:not(.ak-empty--compact) .ak-empty__view {
  background: linear-gradient(#0f1e2b, #23464c);
}

[data-theme='dark'] .ak-empty__orb {
  background: #f1efd2;
  box-shadow: 0 0 0 12px #f1efd21c;
}

@media (prefers-reduced-motion: no-preference) {
  .ak-empty:not(.ak-empty--compact) :is(.ak-empty__scene, .ak-empty__icon) {
    transform-origin: 50% 94%;
    animation: ak-empty-settle 0.6s cubic-bezier(0.2, 1.3, 0.4, 1) both;
  }

  .ak-empty__orb {
    animation: ak-empty-rise 0.9s ease-out both;
  }
}

@keyframes ak-empty-settle {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.9);
  }
}

@keyframes ak-empty-rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
</style>
