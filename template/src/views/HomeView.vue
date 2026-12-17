<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { AkButton, AkEmptyState, AkHero, AkList, AkListRow, AkPageHeader, AkProgress, AkSectionHeader, AkSwitch } from '@rafael_dias/akoma'
import { useItems } from '@/composables/useItems'

const { items, pending } = useItems()
const router = useRouter()

const title = computed(() => {
  const left = pending.value.length
  if (!left) return 'Tudo em dia'
  return left === 1 ? 'Falta 1 item' : `Faltam ${left} itens`
})
</script>

<template>
  <div class="ak-app-scroll">
    <AkPageHeader class="ak-content">
      <template #title>
        <h1 class="brand"><img src="/icon.svg" alt="">__NAME__</h1>
      </template>
    </AkPageHeader>

    <div class="ak-content ak-page-body">
      <AkEmptyState
        v-if="!items.length"
        title="Comece por aqui"
        description="Adicione o primeiro item para acompanhar o dia."
      >
        <template #action>
          <AkButton @click="router.push('/items?new=1')">Adicionar item</AkButton>
        </template>
      </AkEmptyState>

      <template v-else>
        <AkHero label="Hoje" :title="title">
          <AkProgress
            on-brand
            :value="items.length - pending.length"
            :max="items.length"
            label="Itens concluídos"
          />
        </AkHero>

        <section>
          <AkSectionHeader title="Seus itens" />
          <AkList>
            <AkListRow v-for="item in items" :key="item.id">
              <template #leading>{{ item.emoji }}</template>
              <AkSwitch v-model="item.done" :label="item.name" />
            </AkListRow>
          </AkList>
        </section>
      </template>
    </div>
  </div>
</template>
