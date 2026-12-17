<script setup lang="ts">
/** App pieces that work together, documented on one page per group. */
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  AkAccountCard,
  AkButton,
  AkCalendar,
  AkConfirmHost,
  AkDateNav,
  AkDivider,
  AkEmojiPicker,
  AkHero,
  AkList,
  AkListRow,
  AkMenuSheet,
  AkNumberRow,
  AkProgress,
  AkSearchField,
  AkSegmented,
  AkSelect,
  AkSwatchPicker,
  AkToastHost,
  AkWeekStrip,
  useConfirm,
  usePwaUpdate,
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
const color = ref('3')
const emoji = ref('📚')
const minutes = ref(25)
const colors = ['Blue', 'Violet', 'Amber', 'Teal', 'Rose', 'Slate'].map((label, i) => ({
  value: String(i + 1), label, color: `var(--cat-${i + 1})`,
}))
const emojis = ['📚', '🔬', '🧮', '🌍', '💻', '🎨', '🎵', '⚽', '🧬', '📝', '🧪', '📐', '🧠', '🎯']
const menuOpen = ref(false)
const pwa = reactive(usePwaUpdate({ enabled: false }))

const isoDay = (offset: number) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}
const today = isoDay(0)
const day = ref(today)
const step = ref(0)
const rates = [1, 0.67, 0.2, 0.83, 0, 0.45, 1, 0.5]
const history = Object.fromEntries(
  Array.from({ length: 70 }, (_, i) => {
    const level = rates[i % rates.length]!
    return [isoDay(-i), { level, text: `${Math.round(level * 100)}%` }]
  }),
)
const schedule = Object.fromEntries([0, 2, 4, 7, 9, 11, 14].map((i) => [isoDay(i), { marked: true, label: 'scheduled' }]))
const week = Array.from({ length: 7 }, (_, i) => ({ date: isoDay(i - 6) }))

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
  'calendar': {
    title: 'Calendar',
    lead: 'One month of history or schedule. Swipe or use the arrows to change month; arrow keys move between days.',
    code: `<AkCalendar
  v-model="day"
  :days="{ '2026-12-15': { level: 0.67, text: '67%' } }"
  :min="firstDay"
  :max="today"
  :scale="['0%', '100%']"
/>

<!-- Schedule: marked days, nothing to pick -->
<AkCalendar readonly :days="{ '2026-12-18': { marked: true, label: 'scheduled' } }" :min="today" />`,
  },
  'date-nav': {
    title: 'DateNav',
    lead: 'Steps through days, weeks or months. The slot replaces the label.',
    code: `<AkDateNav
  label="Today"
  prev-label="Previous day"
  next-label="Next day"
  :next-disabled="isToday"
  @prev="move(-1)"
  @next="move(1)"
/>`,
  },
  'week-strip': {
    title: 'WeekStrip',
    lead: 'A row of days to pick from. Today has a dot; each day may carry a short text.',
    code: `<AkWeekStrip
  v-model="day"
  label="Choose a day"
  :days="[{ date: '2026-12-15', text: '1:20' }, { date: '2026-12-16', name: 'Today' }]"
/>`,
  },
  'swatch-picker': {
    title: 'SwatchPicker',
    lead: 'The color of an entity, such as a subject or a habit. Values are up to the app; colors may be any CSS color.',
    code: `<AkSwatchPicker
  v-model="color"
  label="Color"
  :options="[{ value: 'blue', label: 'Blue', color: 'var(--cat-1)' }]"
/>`,
  },
  'emoji-picker': {
    title: 'EmojiPicker',
    lead: 'One emoji from a list the app chooses. Long lists scroll inside the field.',
    code: `<AkEmojiPicker v-model="icon" label="Icon" :options="['📚', '🔬', '🎯']" />`,
  },
  'number-row': {
    title: 'NumberRow',
    lead: 'A whole number in Settings. It is saved when the field is left, already within the limits.',
    code: `<AkList>
  <AkNumberRow v-model="minutes" label="Focus" unit="min" :min="5" :max="90" />
</AkList>`,
  },
  'hero': {
    title: 'Hero',
    lead: 'The day in one card: what is left, one action and the artwork of the app. One per screen, at the top.',
    code: `<AkHero
  tone="soft"
  label="Today's review"
  title="36 cards to review"
  meta="About 9 min · 6 decks"
>
  <template #art><img src="/trail.svg" alt=""></template>
  <template #action><AkButton @click="start">Start review</AkButton></template>
</AkHero>`,
  },
  'menu-sheet': {
    title: 'MenuSheet',
    lead: 'Actions for one item, opened from its “more” button. It closes before the choice is reported.',
    code: `<AkMenuSheet
  v-model:open="open"
  title="Everyday English"
  :items="[
    { value: 'edit', label: 'Edit deck', icon: 'edit-outline' },
    { value: 'remove', label: 'Delete deck', icon: 'trash-outline', danger: true },
  ]"
  @select="run"
/>`,
  },
  'pwa-update': {
    title: 'PwaUpdate',
    lead: 'Finds and applies new versions. Only the tab that asked reloads, so an update never interrupts a session in another tab.',
    code: `// vite-plugin-pwa: registerType: 'prompt'
const pwa = reactive(usePwaUpdate({ enabled: import.meta.env.PROD }))

// Navigation: a dot on Settings
{ value: 'settings', label: 'Settings', notice: pwa.available ? 'Update available' : undefined }

<AkListRow interactive :disabled="!pwa.supported || pwa.busy" @click="pwa.update()">
  {{ pwa.label }}
  <template #subtitle><span role="status">{{ pwa.status }}</span></template>
</AkListRow>`,
  },
  'progress': {
    title: 'Progress',
    lead: 'One fill, or one segment per step for small goals. Use `on-brand` on dark brand surfaces.',
    code: `<AkProgress :value="60" label="Course progress" />
<AkProgress :value="3" :max="5" segmented label="Goals" />
<AkProgress :value="3" :max="5" segmented on-brand />`,
  },
  'divider': {
    title: 'Divider',
    lead: 'AkDivider separates two blocks. For the items of one block, put `.ak-divided` on the parent.',
    code: `<AkDivider />
<AkDivider label="or" />

<div class="ak-divided">
  <p>First</p>
  <p>Second</p>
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
        <template v-else-if="topic === 'calendar'">
          <AkCalendar v-model="day" :days="history" :min="isoDay(-69)" :max="today" :scale="['0%', '100%']" />
          <AkDivider label="readonly" />
          <AkCalendar readonly :days="schedule" :min="today" />
        </template>
        <AkSwatchPicker v-else-if="topic === 'swatch-picker'" v-model="color" label="Color" :options="colors" />
        <AkEmojiPicker v-else-if="topic === 'emoji-picker'" v-model="emoji" label="Icon" :options="emojis" />
        <AkList v-else-if="topic === 'number-row'">
          <AkNumberRow v-model="minutes" label="Focus" hint="From 5 to 90" unit="min" :min="5" :max="90" />
        </AkList>
        <AkDateNav
          v-else-if="topic === 'date-nav'"
          :label="`Day ${step}`"
          prev-label="Previous day"
          next-label="Next day"
          :next-disabled="step === 0"
          @prev="step--"
          @next="step++"
        />
        <AkWeekStrip v-else-if="topic === 'week-strip'" v-model="day" label="Choose a day" :days="week" />
        <template v-else-if="topic === 'hero'">
          <AkHero tone="soft" label="Today's review" title="36 cards to review" meta="About 9 min · 6 decks">
            <template #action><AkButton>Start review</AkButton></template>
          </AkHero>
          <AkHero label="2 of 5 goals" title="3 habits left">
            <AkProgress segmented on-brand :value="2" :max="5" />
          </AkHero>
        </template>
        <template v-else-if="topic === 'menu-sheet'">
          <AkButton variant="secondary" @click="menuOpen = true">Deck options</AkButton>
          <p role="status">{{ answer }}</p>
          <AkMenuSheet
            v-model:open="menuOpen"
            title="Everyday English"
            :items="[
              { value: 'Edit', label: 'Edit deck', icon: 'edit-outline' },
              { value: 'Delete', label: 'Delete deck', icon: 'trash-outline', danger: true },
            ]"
            @select="answer = $event"
          />
        </template>
        <AkList v-else-if="topic === 'pwa-update'">
          <AkListRow interactive :disabled="!pwa.supported || pwa.busy" @click="pwa.update()">
            {{ pwa.label }}
            <template #subtitle>{{ pwa.status }}</template>
          </AkListRow>
        </AkList>
        <template v-else-if="topic === 'progress'">
          <AkProgress :value="60" label="Course progress" />
          <AkProgress :value="60" size="sm" color="var(--cat-3)" label="Category progress" />
          <AkProgress :value="3" :max="5" segmented label="Goals" />
          <div class="shared-brand">
            <AkProgress :value="3" :max="5" segmented on-brand label="Goals on brand" />
          </div>
        </template>
        <template v-else-if="topic === 'divider'">
          <AkDivider />
          <AkDivider label="or" />
          <div class="ak-divided shared-divided">
            <p>First item</p>
            <p>Second item</p>
            <p>Third item</p>
          </div>
        </template>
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

.shared-brand {
  padding: 18px;
  border-radius: var(--card-radius);
  background: var(--brand);
}

.shared-divided p {
  padding: 12px 0;
}

.shared-link {
  color: var(--accent-ink);
  font-weight: 650;
}
</style>
