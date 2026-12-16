<script setup lang="ts">
/** Full-screen sample app: the shared pieces working together. */
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  AkAccountCard,
  AkAppNav,
  AkButton,
  AkCard,
  AkConfirmHost,
  AkEmptyState,
  AkIcon,
  AkIconButton,
  AkInput,
  AkList,
  AkListRow,
  AkPageHeader,
  AkSearchField,
  AkSectionHeader,
  AkSegmented,
  AkSelect,
  AkSheet,
  AkSwitch,
  AkToastHost,
  accentPaletteIds,
  accentPalettes,
  akomaLabels,
  applyAccentPalette,
  setAkomaLabels,
  useConfirm,
  useToast,
  type AccentPalette,
  type AppNavItem,
} from '@akoma'

const root = document.documentElement
const toast = useToast()
const confirm = useConfirm()

const tab = ref('home')
const nav: AppNavItem[] = [
  { value: 'home', label: 'Hoje', icon: 'home-outline' },
  { value: 'stats', label: 'Estatísticas', icon: 'chart-column-outline' },
  { value: 'items', label: 'Hábitos', icon: 'bullet-list-outline' },
  { value: 'settings', label: 'Ajustes', icon: 'settings-outline', notice: 'Atualização disponível' },
]

const titles: Record<string, string> = {
  home: 'Hoje',
  stats: 'Estatísticas',
  items: 'Hábitos',
  settings: 'Ajustes',
}

const items = ref(['Ler 20 páginas', 'Meditar', 'Estudar inglês', 'Beber água', 'Revisar cartões', 'Treinar'])
const query = ref('')
const shown = computed(() =>
  items.value.filter((item) => item.toLowerCase().includes(query.value.trim().toLowerCase())),
)
const view = ref<'week' | 'month' | 'year'>('week')
const shift = ref('afternoon')
const editing = ref('')
const draft = ref('')
const sheetOpen = ref(false)
const signedIn = ref(true)
const dark = ref(false)

const accent = ref<AccentPalette>('pine')
const accentOptions = accentPaletteIds.map((id) => ({ value: id, label: accentPalettes[id].label }))

function setAccent(value: AccentPalette) {
  accent.value = value
  applyAccentPalette(root, value)
}

function setDark(value: boolean) {
  dark.value = value
  root.dataset.theme = value ? 'dark' : 'light'
}

function archive(name: string) {
  const index = items.value.indexOf(name)
  items.value = items.value.filter((item) => item !== name)
  toast.undo(`“${name}” arquivado`, () => {
    items.value = [...items.value.slice(0, index), name, ...items.value.slice(index)]
  })
}

function edit(name: string) {
  editing.value = name
  draft.value = name
  sheetOpen.value = true
}

function save() {
  items.value = items.value.map((item) => (item === editing.value ? draft.value : item))
  sheetOpen.value = false
  toast.success('Hábito salvo')
}

async function remove() {
  const ok = await confirm({
    title: `Excluir “${editing.value}”?`,
    message: 'O histórico deste hábito também será apagado. Não dá para desfazer.',
    confirmLabel: 'Excluir',
  })
  if (!ok) return
  items.value = items.value.filter((item) => item !== editing.value)
  sheetOpen.value = false
  toast.neutral('Hábito excluído')
}

function failSync() {
  toast.show({
    title: 'Não foi possível sincronizar',
    description: 'Seus dados continuam neste aparelho.',
    tone: 'danger',
    key: 'sync',
    action: { label: 'Tentar', run: () => toast.success('Tudo sincronizado') },
  })
}

const before = { ...root.dataset }
const labelsBefore = { ...akomaLabels }

onMounted(() => {
  root.dataset.mood = 'app'
  setAccent((before.accent as AccentPalette | undefined) ?? 'pine')
  setDark(before.theme === 'dark')
  setAkomaLabels({
    close: 'Fechar',
    primaryNav: 'Principal',
    confirm: 'Confirmar',
    cancel: 'Cancelar',
    undo: 'Desfazer',
    clearSearch: 'Limpar busca',
  })
})

onUnmounted(() => {
  for (const key of ['mood', 'accent', 'theme'] as const) {
    if (before[key] === undefined) delete root.dataset[key]
    else root.dataset[key] = before[key]
  }
  setAkomaLabels(labelsBefore)
})
</script>

<template>
  <div class="ak-app-root">
    <main class="ak-app-main">
      <div class="ak-app-page">
        <div class="ak-app-scroll">
          <AkPageHeader class="ak-content" :title="titles[tab]">
            <template v-if="tab === 'home'" #actions>
              <AkSelect
                v-model="shift"
                label="Turno"
                hide-label
                :options="[
                  { value: 'all', label: 'Dia todo' },
                  { value: 'morning', label: 'Manhã' },
                  { value: 'afternoon', label: 'Tarde' },
                ]"
              />
            </template>
          </AkPageHeader>

          <div class="demo-body ak-content">
            <template v-if="tab === 'home'">
              <section>
                <AkSectionHeader title="Rotina" />
                <AkList v-if="items.length">
                  <AkListRow v-for="item in items" :key="item">
                    <template #leading>
                      <AkIcon name="check-circle-outline" />
                    </template>
                    {{ item }}
                    <template #trailing>
                      <AkIconButton :label="`Arquivar ${item}`" icon="minus-outline" @click="archive(item)" />
                    </template>
                  </AkListRow>
                </AkList>
                <AkEmptyState v-else scene="archive" title="Nada por aqui" description="Todos os hábitos foram arquivados." />
              </section>
            </template>

            <template v-else-if="tab === 'stats'">
              <AkSegmented
                v-model="view"
                label="Período"
                :options="[
                  { value: 'week', label: 'Semana' },
                  { value: 'month', label: 'Mês' },
                  { value: 'year', label: 'Ano' },
                ]"
              />
              <AkCard>Visão escolhida: {{ view }}</AkCard>
            </template>

            <template v-else-if="tab === 'items'">
              <AkSearchField v-model="query" label="Buscar hábitos" />
              <AkList v-if="shown.length">
                <AkListRow v-for="item in shown" :key="item" interactive @click="edit(item)">
                  {{ item }}
                </AkListRow>
              </AkList>
              <AkEmptyState v-else scene="search" title="Nenhum resultado" :description="`Nada encontrado para “${query}”.`">
                <template #action>
                  <AkButton variant="secondary" @click="query = ''">
                    Limpar busca
                  </AkButton>
                </template>
              </AkEmptyState>
            </template>

            <template v-else>
              <AkAccountCard
                :guest="!signedIn"
                :name="signedIn ? 'Pessoa Exemplo' : 'Conta de visitante'"
                :detail="signedIn ? 'demo@example.com' : 'Entre para sincronizar seus dados entre dispositivos.'"
                :action-label="signedIn ? 'Sair da conta' : 'Entrar com Google'"
                @action="signedIn = !signedIn"
              />
              <section>
                <AkSectionHeader title="Preferências" />
                <AkList>
                  <AkListRow>
                    <AkSwitch :model-value="dark" label="Tema escuro" @update:model-value="setDark" />
                  </AkListRow>
                  <AkListRow>
                    <AkSelect
                      :model-value="accent"
                      label="Cor do app"
                      :options="accentOptions"
                      @update:model-value="setAccent"
                    />
                  </AkListRow>
                </AkList>
              </section>
              <section>
                <AkSectionHeader title="Dados" />
                <AkList>
                  <AkListRow interactive @click="failSync">
                    Sincronizar agora
                    <template #subtitle>
                      Simula uma falha
                    </template>
                  </AkListRow>
                </AkList>
              </section>
              <RouterLink class="demo-exit" to="/app">
                Voltar à documentação
              </RouterLink>
            </template>
          </div>
        </div>
      </div>
    </main>

    <AkAppNav v-model="tab" :items="nav" />

    <AkSheet v-model:open="sheetOpen" title="Editar hábito">
      <form class="demo-sheet" @submit.prevent="save">
        <AkInput v-model="draft" label="Nome" :maxlength="60" />
        <AkButton block type="submit" :disabled="!draft.trim()">
          Salvar
        </AkButton>
        <AkButton block variant="ghost" @click="remove">
          Excluir hábito
        </AkButton>
      </form>
    </AkSheet>

    <AkToastHost />
    <AkConfirmHost />
  </div>
</template>

<style scoped>
.demo-body {
  display: grid;
  gap: 24px;
  padding: 8px var(--page-pad-x) calc(var(--nav-height) + var(--safe-bottom) + 36px);
}

.demo-sheet {
  display: grid;
  gap: 12px;
  padding: 4px var(--space-5) var(--space-5);
}

.demo-exit {
  color: var(--accent-ink);
  font-weight: 650;
}
</style>
