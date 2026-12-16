<script setup lang="ts">
/** Renders the `useConfirm` question in a sheet. Mount once, at the root. */
import AkButton from './AkButton.vue'
import AkSheet from './AkSheet.vue'
import { confirmState, settleConfirm } from '../composables/use-confirm'
import { akomaLabels } from '../labels'

function onOpenChange(open: boolean) {
  if (!open) settleConfirm(false)
}
</script>

<template>
  <AkSheet
    :open="confirmState.open"
    :title="confirmState.options.title"
    role="alertdialog"
    @update:open="onOpenChange"
  >
    <template #header>
      <h2 class="ak-confirm__title">{{ confirmState.options.title }}</h2>
    </template>
    <div class="ak-confirm">
      <p v-if="confirmState.options.message" class="ak-confirm__message">
        {{ confirmState.options.message }}
      </p>
      <AkButton
        block
        size="lg"
        :variant="confirmState.options.variant ?? 'danger'"
        @click="settleConfirm(true)"
      >
        {{ confirmState.options.confirmLabel ?? akomaLabels.confirm }}
      </AkButton>
      <AkButton block size="lg" variant="secondary" data-autofocus @click="settleConfirm(false)">
        {{ confirmState.options.cancelLabel ?? akomaLabels.cancel }}
      </AkButton>
    </div>
  </AkSheet>
</template>

<style scoped>
.ak-confirm__title {
  font-size: var(--text-xl);
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.ak-confirm {
  display: grid;
  gap: var(--space-3);
  padding: 0 var(--space-5) var(--space-5);
}

.ak-confirm__message {
  margin-bottom: var(--space-2);
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: 1.5;
  overflow-wrap: anywhere;
}
</style>
