<script setup lang="ts">
/** Account summary that opens Settings. Auth stays in the app. */
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  /** Person's name, or “Guest account” */
  name: string
  /** E-mail, or why signing in is worth it */
  detail?: string
  photo?: string | null
  /** No account yet: square avatar, meant for the app's own logo */
  guest?: boolean
  actionLabel?: string
  actionDisabled?: boolean
}>()

const emit = defineEmits<{ action: [] }>()

defineSlots<{
  /** Avatar artwork when there is no photo (e.g. the app logo for guests) */
  avatar?: () => unknown
  /** Extra line: sync status or error */
  default?: () => unknown
}>()

const failed = ref(false)
watch(
  () => props.photo,
  () => {
    failed.value = false
  },
)
const initial = computed(() => [...props.name.trim()][0]?.toUpperCase() ?? '?')
</script>

<template>
  <section class="ak-account">
    <div
      class="ak-account__avatar"
      :class="{ 'ak-account__avatar--guest': guest }"
      aria-hidden="true"
    >
      <img
        v-if="photo && !failed"
        :src="photo"
        alt=""
        referrerpolicy="no-referrer"
        @error="failed = true"
      >
      <slot v-else name="avatar">{{ initial }}</slot>
    </div>
    <div class="ak-account__body">
      <h2 class="ak-account__name">{{ name }}</h2>
      <p v-if="detail" class="ak-account__detail">{{ detail }}</p>
      <div v-if="$slots.default" class="ak-account__detail"><slot /></div>
      <button
        v-if="actionLabel"
        type="button"
        class="ak-account__action"
        :disabled="actionDisabled"
        @click="emit('action')"
      >
        {{ actionLabel }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.ak-account {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 18px;
  border-radius: var(--card-radius);
  background:
    radial-gradient(ellipse at 100% 0%, var(--brand-glow), transparent 66%),
    var(--brand);
  color: var(--on-brand);
  overflow-wrap: anywhere;
}

.ak-account__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 54px;
  height: 54px;
  overflow: hidden;
  border-radius: 50%;
  background: var(--brand-mark);
  color: var(--brand);
  font: 700 24px/1 var(--font-display);
}

.ak-account__avatar--guest {
  border: 1px solid color-mix(in srgb, var(--on-brand) 22%, transparent);
  border-radius: 16px;
  background: var(--brand);
  color: var(--on-brand);
}

.ak-account__avatar img,
.ak-account__avatar :slotted(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ak-account__body {
  flex: 1;
  min-width: 0;
}

.ak-account__name {
  color: inherit;
  font-size: var(--text-xl);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.ak-account__detail {
  margin-top: 4px;
  font-size: var(--text-sm);
  line-height: 1.45;
  opacity: 0.88;
}

.ak-account__action {
  min-height: 44px;
  margin: 3px 0 -10px;
  color: var(--brand-mark);
  font-size: var(--text-md);
  font-weight: 650;
  text-align: left;
}

.ak-account__action:hover:not(:disabled) {
  text-decoration: underline;
}

.ak-account__action:focus-visible {
  outline: 2px solid var(--brand-mark);
  outline-offset: 2px;
  border-radius: 4px;
}

.ak-account__action:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
