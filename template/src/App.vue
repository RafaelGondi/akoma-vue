<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AkAmbientBg, AkAppNav, AkConfirmHost, AkToastHost, usePwaUpdate, type AppNavItem } from '@rafael_dias/akoma'
import { useAppTheme } from '@/composables/useAppTheme'

useAppTheme()

const { available } = usePwaUpdate({ enabled: import.meta.env.PROD })
const route = useRoute()
const router = useRouter()

const tabs = computed((): AppNavItem[] => [
  { value: '/', label: 'Início', icon: 'home-outline' },
  { value: '/items', label: 'Itens', icon: 'bullet-list-outline' },
  {
    value: '/settings',
    label: 'Ajustes',
    icon: 'settings-outline',
    notice: available.value ? 'Atualização disponível' : undefined,
  },
])

const active = computed({
  // Antes da primeira navegação terminar, só o endereço diz onde estamos.
  get: () => (route.matched.length ? route.path : location.pathname),
  set: (path) => void router.push(path),
})
</script>

<template>
  <div class="ak-app-root">
    <AkAmbientBg contained />
    <main class="ak-app-main">
      <RouterView />
    </main>
    <AkAppNav v-model="active" :items="tabs" />
  </div>
  <AkToastHost />
  <AkConfirmHost />
</template>
