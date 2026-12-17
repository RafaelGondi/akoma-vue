<script setup lang="ts">
import { computed } from 'vue'
import {
  AkIcon, AkList, AkListRow, AkPageHeader, AkSectionHeader, AkSwitch, useConfirm, usePwaUpdate, useToast,
} from '@rafael_dias/akoma'
import { useAppTheme } from '@/composables/useAppTheme'
import { useItems } from '@/composables/useItems'

// A ordem das seções é a mesma em todos os apps:
// Conta, seção do app, Preferências, Dados, Aplicativo, Sobre.
const { mode, setMode } = useAppTheme()
const { items, clear } = useItems()
const { label, status, busy, supported, update } = usePwaUpdate({ enabled: import.meta.env.PROD })
const confirm = useConfirm()
const toast = useToast()

const dark = computed({
  get: () => mode.value === 'dark',
  set: (value) => setMode(value ? 'dark' : 'light'),
})

async function clearAll() {
  const ok = await confirm({
    title: 'Apagar todos os itens?',
    message: 'Os itens deste aparelho serão apagados. Não dá para desfazer.',
    confirmLabel: 'Apagar',
  })
  if (!ok) return
  clear()
  toast.success('Itens apagados')
}
</script>

<template>
  <div class="ak-app-scroll">
    <AkPageHeader class="ak-content" title="Ajustes" />

    <div class="ak-content ak-page-body">
      <section>
        <AkSectionHeader title="Preferências" />
        <AkList>
          <AkListRow>
            <template #leading><AkIcon :name="dark ? 'moon-outline' : 'sun-outline'" :size="20" /></template>
            <AkSwitch v-model="dark" label="Tema escuro" description="Confortável à noite" />
          </AkListRow>
        </AkList>
      </section>

      <section>
        <AkSectionHeader title="Dados" />
        <AkList>
          <AkListRow interactive :disabled="!items.length" @click="clearAll">
            <template #leading><AkIcon name="trash-outline" :size="20" /></template>
            Apagar todos os itens
            <template #subtitle>Salvos só neste aparelho</template>
          </AkListRow>
        </AkList>
      </section>

      <section>
        <AkSectionHeader title="Aplicativo" />
        <AkList>
          <AkListRow interactive :disabled="!supported || busy" :aria-busy="busy" @click="update">
            <template #leading><AkIcon name="refresh-outline" :size="20" /></template>
            {{ label }}
            <template #subtitle>
              <span role="status">{{ status || 'Procure uma versão mais recente.' }}</span>
            </template>
          </AkListRow>
        </AkList>
      </section>
    </div>
  </div>
</template>
