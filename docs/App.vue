<script setup lang="ts">
import DocsLayout from './layouts/DocsLayout.vue'
</script>

<template>
  <RouterView v-if="$route.meta.bare" />
  <DocsLayout v-else>
    <RouterView />
  </DocsLayout>
</template>
