<script setup lang="ts">
/** App pieces that work together, documented on one page per group. */
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  AkAccountCard,
  AkButton,
  AkConfirmHost,
  AkSearchField,
  AkSegmented,
  AkSelect,
  AkToastHost,
  useConfirm,
  useToast,
} from '@akoma'

const route = useRoute()
const topic = computed(() => String(route.name))
const toast = useToast()
const confirm = useConfirm()

const view = ref('week')
const size = ref<number | null>(null)
const query = ref('walk')
const signedIn = ref(true)
const answer = ref('')

const pages: Record<string, { title: string; lead: string; code: string }> = {
  'toast': {
    title: 'Toast',
    lead: 'Short feedback above the navigation. Reversible actions run at once and offer Undo for 5 seconds.',
    code: `<!-- once, at the app root -->
<AkToastHost />

const toast = useToast()
toast.success('Habit saved')
toast.undo('Habit archived', restore)
toast.show({ title: 'Could not sync', tone: 'danger', key: 'sync',
  action: { label: 'Try again', run: sync } })`,
  },
  'confirm': {
    title: 'Confirm',
    lead: 'For irreversible actions only. The title names the action, the message its consequence, the button repeats the verb.',
    code: `<!-- once, at the app root -->
<AkConfirmHost />

const confirm = useConfirm()
if (await confirm({
  title: 'Delete habit?',
  message: 'Its history is deleted too. This cannot be undone.',
  confirmLabel: 'Delete',
})) remove()`,
  },
  'segmented': {
    title: 'Segmented',
    lead: 'Switch between 2–4 views of the same screen, at most one per screen. Use chips to filter a list.',
    code: `<AkSegmented
  v-model="view"
  label="Period"
  :options="[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]"
/>`,
  },
  'select': {
    title: 'Select',
    lead: 'One choice among many, with the native picker. Values may be strings or numbers.',
    code: `<AkSelect
  v-model="minutes"
  label="Session length"
  placeholder="Choose…"
  :options="[{ value: 25, label: '25 minutes' }, { value: 50, label: '50 minutes' }]"
/>`,
  },
  'search-field': {
    title: 'SearchField',
    lead: 'Search with a clear button. Esc clears the text first. Enter emits `search`.',
    code: `<AkSearchField v-model="query" label="Search habits" @search="run" />`,
  },
  'app-nav': {
    title: 'AppNav',
    lead: 'Bottom bar on phones and tablets, side rail from 900px with a mouse or trackpad. A direct child of `.ak-app-root`.',
    code: `<div class="ak-app-root">
  <main class="ak-app-main">
    <div class="ak-app-page"><div class="ak-app-scroll">
      <AkPageHeader class="ak-content" title="Today" />
      <div class="ak-content">…</div>
    </div></div>
  </main>
  <AkAppNav v-model="route" :items="[
    { value: '/', label: 'Today', icon: 'home-outline' },
    { value: '/settings', label: 'Settings', icon: 'settings-outline',
      notice: updateReady ? 'Update available' : undefined },
  ]" />
</div>`,
  },
  'account-card': {
    title: 'AccountCard',
    lead: 'Opens Settings. It only shows data and emits `action`; sign-in stays in the app.',
    code: `<AkAccountCard
  :name="user?.name ?? 'Guest account'"
  :detail="user?.email ?? 'Sign in to sync your devices.'"
  :photo="user?.photo"
  :guest="!user"
  :action-label="user ? 'Sign out' : 'Sign in with Google'"
  @action="toggleAccount"
>
  <template v-if="!user" #avatar><img src="/icon.svg" alt=""></template>
</AkAccountCard>`,
  },
}

const page = computed(() => pages[topic.value])

async function ask() {
  const ok = await confirm({
    title: 'Delete habit?',
    message: 'Its history is deleted too. This cannot be undone.',
    confirmLabel: 'Delete',
  })
  answer.value = ok ? 'Deleted' : 'Kept'
}

function failSync() {
  toast.show({
    title: 'Could not sync',
    description: 'Your data is safe on this device.',
    tone: 'danger',
    key: 'sync',
    action: { label: 'Try again', run: () => toast.success('All synced') },
  })
}
</script>

<template>
  <div v-if="page" :key="topic">
    <header class="docs-page-header reveal">
      <span class="page-label">Components</span>
      <h1 class="page-title">{{ page.title }}</h1>
      <p class="docs-lead">{{ page.lead }}</p>
    </header>

    <section class="docs-section reveal reveal-d1">
      <h2 class="docs-section__title">Live preview</h2>
      <div class="docs-preview docs-preview--stack shared-preview">
        <template v-if="topic === 'toast'">
          <AkButton @click="toast.success('Habit saved')">Success</AkButton>
          <AkButton variant="secondary" @click="toast.undo('Habit archived', () => toast.neutral('Habit restored'))">
            With undo
          </AkButton>
          <AkButton variant="secondary" @click="failSync">Error with retry</AkButton>
        </template>
        <template v-else-if="topic === 'confirm'">
          <AkButton variant="danger" @click="ask">Delete habit</AkButton>
          <p role="status">{{ answer }}</p>
        </template>
        <AkSegmented
          v-else-if="topic === 'segmented'"
          v-model="view"
          label="Period"
          :options="[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' },
          ]"
        />
        <AkSelect
          v-else-if="topic === 'select'"
          v-model="size"
          label="Session length"
          placeholder="Choose…"
          :options="[
            { value: 25, label: '25 minutes' },
            { value: 50, label: '50 minutes' },
          ]"
        />
        <AkSearchField v-else-if="topic === 'search-field'" v-model="query" label="Search habits" />
        <AkAccountCard
          v-else-if="topic === 'account-card'"
          :guest="!signedIn"
          :name="signedIn ? 'Sample Person' : 'Guest account'"
          :detail="signedIn ? 'demo@example.com' : 'Sign in to sync your devices.'"
          :action-label="signedIn ? 'Sign out' : 'Sign in with Google'"
          @action="signedIn = !signedIn"
        />
        <RouterLink v-else to="/demo/app" class="shared-link">Open the full-screen sample app</RouterLink>
      </div>
    </section>

    <section class="docs-section reveal reveal-d2">
      <h2 class="docs-section__title">Usage</h2>
      <pre class="docs-code"><code>{{ page.code }}</code></pre>
    </section>

    <AkToastHost v-if="topic === 'toast'" />
    <AkConfirmHost v-if="topic === 'confirm'" />
  </div>
</template>

<style scoped>
.shared-preview {
  max-width: 420px;
}

.shared-link {
  color: var(--accent-ink);
  font-weight: 650;
}
</style>
