<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import {
  AkBadge,
  AkButton,
  AkCard,
  AkChip,
  AkIcon,
  AkIconButton,
  AkInput,
  AkList,
  AkListRow,
  AkPageHeader,
  AkProgress,
  AkSectionHeader,
  AkSheet,
  AkSwitch,
  AkTabBar,
  AkTabBarItem,
} from '@akoma'

const modes = ['light', 'dark'] as const
const shades = ['lighter', 'light', 'base', 'dark', 'darker'] as const
const tab = ref('today')
const filter = ref('all')
const reminders = ref(true)
const name = ref('Morning walk')
const goal = ref('30')
const date = ref('2026-12-16')
const open = ref(false)

/** The frames set their own attributes, so they mirror the toolbar's accent. */
const root = document.documentElement
const accent = ref(root.dataset.accent)
const observer = new MutationObserver(() => { accent.value = root.dataset.accent })
onMounted(() => observer.observe(root, { attributeFilter: ['data-accent'] }))
onUnmounted(() => observer.disconnect())
</script>

<template>
  <header class="docs-page-header reveal">
    <span class="page-label">Foundation</span>
    <h1 class="page-title">App preview</h1>
    <p class="docs-lead">
      The default mood, in light and dark. Change <strong>Accent</strong> in the
      toolbar: only the color moves, never the shape of the components.
    </p>
  </header>

  <section class="docs-section reveal reveal-d1">
    <h2 class="docs-section__title">Light and dark</h2>
    <div class="preview-grid">
      <div
        v-for="mode in modes"
        :key="mode"
        class="preview-phone"
        data-mood="app"
        :data-accent="accent"
        :data-theme="mode"
      >
        <div class="preview-phone__scroll">
          <AkPageHeader title="Today">
            <template #actions>
              <AkButton size="sm">
                New habit
              </AkButton>
            </template>
          </AkPageHeader>

          <div class="preview-body">
            <div class="preview-row">
              <AkChip :active="filter === 'all'" @click="filter = 'all'">
                All
              </AkChip>
              <AkChip :active="filter === 'open'" @click="filter = 'open'">
                Open
              </AkChip>
              <AkBadge variant="accent" style="align-self: center">
                4 of 6
              </AkBadge>
            </div>

            <div>
              <AkSectionHeader title="Routine" />
              <AkList>
                <AkListRow interactive>
                  <template #leading>
                    <AkIcon name="open-book-outline" />
                  </template>
                  Read 20 pages
                  <template #subtitle>
                    <AkProgress :value="60" size="sm" />
                  </template>
                </AkListRow>
                <AkListRow>
                  <template #leading>
                    <AkIcon name="search-outline" />
                  </template>
                  Review notes
                  <template #subtitle>
                    Every day
                  </template>
                  <template #trailing>
                    <AkIconButton label="Remove" icon="minus-outline" variant="ghost" size="sm" />
                  </template>
                </AkListRow>
                <AkListRow>
                  <AkSwitch v-model="reminders" label="Reminders" />
                </AkListRow>
              </AkList>
            </div>

            <div>
              <AkSectionHeader title="Completion scale" />
              <div class="preview-shades">
                <span v-for="s in shades" :key="s" :class="`ak-completion-shade--${s}`" />
              </div>
              <div class="preview-shades ak-accent-scope" style="--accent: #8280d3">
                <span v-for="s in shades" :key="s" :class="`ak-completion-shade--${s}`" />
              </div>
            </div>

            <AkCard>
              <div class="preview-fields">
                <AkInput v-model="name" label="Name" />
                <AkInput v-model="goal" label="Goal (minutes)" type="number" inputmode="numeric" min="1" max="600" />
                <AkInput v-model="date" label="Starts on" type="date" />
                <div class="preview-row">
                  <AkButton @click="open = true">
                    Open sheet
                  </AkButton>
                  <AkButton variant="secondary">
                    Cancel
                  </AkButton>
                  <AkButton variant="danger">
                    Delete
                  </AkButton>
                </div>
              </div>
            </AkCard>
          </div>
        </div>

        <AkTabBar v-model="tab">
          <AkTabBarItem value="today" label="Today" icon="check-circle-outline" />
          <AkTabBarItem value="stats" label="Statistics" icon="chart-column-outline" />
          <AkTabBarItem value="habits" label="Habits" icon="bullet-list-outline" />
          <AkTabBarItem value="settings" label="Settings" icon="settings-outline" />
        </AkTabBar>
      </div>
    </div>

    <AkSheet v-model:open="open" title="Edit habit">
      <div class="preview-sheet">
        <AkInput v-model="name" label="Name" />
        <AkButton block @click="open = false">
          Save
        </AkButton>
      </div>
    </AkSheet>
  </section>

  <section class="docs-section reveal reveal-d2">
    <h2 class="docs-section__title">Usage</h2>
    <p class="docs-section__desc">
      Try the <RouterLink to="/demo/app" class="preview-link">full-screen sample app</RouterLink>.
    </p>
    <pre class="docs-code"><code>import '@rafael_dias/akoma/style.css'

app.use(Akoma, { labels: { close: 'Fechar', undo: 'Desfazer', cancel: 'Cancelar' } })
useAkomaTheme({ mood: 'app', accent: 'pine', storageKey: 'my-app-theme' })</code></pre>
    <p class="docs-section__desc">
      An element that sets its own <code>--accent</code> needs
      <code>.ak-accent-scope</code> so the five steps follow it.
    </p>
  </section>
</template>

<style scoped>
.preview-link {
  color: var(--accent-ink);
  font-weight: 650;
}

.preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 20px;
}

/* `transform` makes the fixed tab bar stay inside the frame. */
.preview-phone {
  position: relative;
  height: 760px;
  overflow: hidden;
  transform: translateZ(0);
  border: 1px solid var(--border);
  border-radius: 28px;
  background: var(--bg);
  color: var(--text);
}

.preview-phone__scroll {
  height: 100%;
  overflow-y: auto;
  padding-bottom: calc(var(--nav-height) + 28px);
}

.preview-body {
  display: grid;
  gap: 24px;
  padding: 8px var(--page-pad-x) 0;
}

.preview-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.preview-sheet {
  display: grid;
  gap: 16px;
  padding: 4px 20px 24px;
}

.preview-fields {
  display: grid;
  gap: 16px;
}

.preview-shades {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-top: 6px;
}

.preview-shades span {
  height: 36px;
  border-radius: 10px;
}
</style>
