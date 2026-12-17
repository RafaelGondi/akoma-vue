<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  AkButton, AkEmojiPicker, AkEmptyState, AkIcon, AkInput, AkList, AkListRow, AkMenuSheet, AkPageHeader,
  AkSearchField, AkSheet, AkSwatchPicker, useToast,
} from '@rafael_dias/akoma'
import { useItems, type Item } from '@/composables/useItems'

const EMOJIS = ['🎯', '📚', '💧', '🏃', '🎵', '💻', '🌱', '🧹', '💡', '🍎', '📝', '❤️']
const COLORS = ['Azul', 'Violeta', 'Âmbar', 'Verde', 'Rosa', 'Ardósia'].map((label, index) => ({
  value: String(index + 1),
  label,
  color: `var(--cat-${index + 1})`,
}))

const { items, save, remove } = useItems()
const toast = useToast()
const route = useRoute()
const router = useRouter()

const query = ref('')
const found = computed(() => {
  const text = query.value.trim().toLocaleLowerCase('pt-BR')
  return items.value.filter((item) => item.name.toLocaleLowerCase('pt-BR').includes(text))
})

const formOpen = ref(false)
const editing = ref<string>()
const name = ref('')
const emoji = ref('')
const color = ref('')
const error = ref('')
watch(name, () => { error.value = '' })

function openForm(item?: Item) {
  editing.value = item?.id
  name.value = item?.name ?? ''
  emoji.value = item?.emoji ?? '🎯'
  color.value = item?.color ?? '1'
  error.value = ''
  formOpen.value = true
}

function submit() {
  if (!name.value.trim()) {
    error.value = 'Dê um nome ao item.'
    return
  }
  save({ name: name.value.trim(), emoji: emoji.value, color: color.value }, editing.value)
  formOpen.value = false
  toast.success(editing.value ? 'Item atualizado' : 'Item adicionado')
}

const selected = ref<Item>()
const menuOpen = ref(false)

function openMenu(item: Item) {
  selected.value = item
  menuOpen.value = true
}

function run(action: string) {
  const item = selected.value
  if (!item) return
  if (action === 'edit') openForm(item)
  else toast.undo('Item removido', remove(item.id))
}

if (route.query.new) {
  openForm()
  void router.replace('/items')
}
</script>

<template>
  <div class="ak-app-scroll">
    <AkPageHeader class="ak-content" title="Itens">
      <template #actions>
        <AkButton size="sm" @click="openForm()">
          <template #icon><AkIcon name="plus-outline" :size="16" /></template>
          Novo
        </AkButton>
      </template>
    </AkPageHeader>

    <div class="ak-content ak-page-body">
      <AkEmptyState
        v-if="!items.length"
        title="Nenhum item ainda"
        description="O que você adicionar aparece aqui."
      />
      <template v-else>
        <AkSearchField v-model="query" label="Buscar itens" placeholder="Buscar" />
        <AkList v-if="found.length">
          <AkListRow v-for="item in found" :key="item.id" interactive @click="openMenu(item)">
            <template #leading>
              <span class="mark" :style="{ '--mark': `var(--cat-${item.color})` }">{{ item.emoji }}</span>
            </template>
            {{ item.name }}
            <template #trailing><AkIcon name="more-vertical-outline" :size="18" /></template>
          </AkListRow>
        </AkList>
        <div v-else class="nothing">
          <p>Nada encontrado para “{{ query.trim() }}”.</p>
          <AkButton variant="ghost" @click="query = ''">Limpar busca</AkButton>
        </div>
      </template>
    </div>

    <AkSheet v-model:open="formOpen" :title="editing ? 'Editar item' : 'Novo item'">
      <form class="form" novalidate @submit.prevent="submit">
        <AkInput v-model="name" label="Nome" :maxlength="60" :error="error" autocomplete="off" />
        <AkEmojiPicker v-model="emoji" label="Ícone" :options="EMOJIS" />
        <AkSwatchPicker v-model="color" label="Cor" :options="COLORS" />
        <AkButton type="submit" block>Salvar</AkButton>
      </form>
    </AkSheet>

    <AkMenuSheet
      v-model:open="menuOpen"
      :title="selected?.name ?? 'Opções'"
      :items="[
        { value: 'edit', label: 'Editar', icon: 'edit-outline' },
        { value: 'remove', label: 'Remover', icon: 'trash-outline', danger: true },
      ]"
      @select="run"
    />
  </div>
</template>

<style scoped>
.mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--mark) 20%, var(--bg-elevated));
}

.nothing {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  padding-block: var(--space-6);
  color: var(--text-secondary);
}
</style>
