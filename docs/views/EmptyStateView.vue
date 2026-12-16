<script setup lang="ts">
import { ref } from 'vue'
import { AkButton, AkEmptyState, AkIcon, type AkEmptySceneName } from '@akoma'

const scenes: { name: AkEmptySceneName; use: string }[] = [
  { name: 'sprout', use: 'Default: something is about to begin' },
  { name: 'library', use: 'Collections, books, subjects' },
  { name: 'time', use: 'Sessions, history, schedule' },
  { name: 'stats', use: 'Charts and progress' },
  { name: 'search', use: 'No results, item not found' },
  { name: 'archive', use: 'Nothing archived' },
  { name: 'categories', use: 'Groups and categories' },
  { name: 'rewards', use: 'Coins, savings, prizes' },
  { name: 'done', use: 'Everything completed' },
]

const title = ref('Nothing here yet')
const description = ref('Add your first item to start building your library.')
const scene = ref<AkEmptySceneName>('sprout')
const compact = ref(false)
</script>

<template>
  <header class="docs-page-header reveal">
    <span class="page-label">Components</span>
    <h1 class="page-title">EmptyState</h1>
    <p class="docs-lead">An illustrated landscape that says what is missing and how to begin.</p>
  </header>

  <section class="docs-section reveal reveal-d1">
    <h2 class="docs-section__title">Playground</h2>
    <div class="docs-preview docs-preview--center">
      <div style="width: min(100%, 420px)">
        <AkEmptyState :title="title" :description="description" :scene="scene" :compact="compact">
          <template #action>
            <AkButton :size="compact ? 'sm' : 'md'">Add item</AkButton>
          </template>
        </AkEmptyState>
      </div>
    </div>
    <div class="docs-controls">
      <div class="docs-control">
        <label for="empty-title">title</label>
        <input id="empty-title" v-model="title" type="text" />
      </div>
      <div class="docs-control">
        <label for="empty-desc">description</label>
        <input id="empty-desc" v-model="description" type="text" />
      </div>
      <div class="docs-control">
        <label for="empty-scene">scene</label>
        <select id="empty-scene" v-model="scene">
          <option v-for="item in scenes" :key="item.name">{{ item.name }}</option>
        </select>
      </div>
      <div class="docs-control">
        <label for="empty-compact">compact</label>
        <input id="empty-compact" v-model="compact" type="checkbox" />
      </div>
    </div>
  </section>

  <section class="docs-section reveal">
    <h2 class="docs-section__title">Scenes</h2>
    <div class="empty-scenes">
      <AkEmptyState
        v-for="item in scenes"
        :key="item.name"
        :scene="item.name"
        :title="item.name"
        :description="item.use"
      />
    </div>
  </section>

  <section class="docs-section reveal">
    <h2 class="docs-section__title">Compact, plain and custom icon</h2>
    <div class="empty-scenes">
      <AkEmptyState compact scene="stats" title="No records" description="compact: for panels, lists and charts." />
      <AkEmptyState compact plain scene="time" title="A quiet day" description="compact plain: no card of its own." />
      <AkEmptyState title="Your own icon" description="The icon slot takes the place of the scene.">
        <template #icon>
          <AkIcon name="layers-outline" />
        </template>
      </AkEmptyState>
    </div>
  </section>
</template>

<style scoped>
.empty-scenes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  align-items: start;
  gap: 16px;
}
</style>
