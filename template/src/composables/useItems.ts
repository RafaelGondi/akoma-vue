import { computed, ref, watch } from 'vue'

/** Exemplo: troque pelo assunto do app. Fica salvo só neste aparelho. */
export type Item = {
  id: string
  name: string
  emoji: string
  color: string
  done: boolean
}

const KEY = '__SLUG__-items'

function load(): Item[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const items = ref<Item[]>(load())
const pending = computed(() => items.value.filter((item) => !item.done))

watch(items, (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* Sem espaço ou em navegação privada: vale só para esta sessão. */
  }
}, { deep: true })

export function useItems() {
  function save(item: Omit<Item, 'id' | 'done'>, id?: string) {
    const current = items.value.find((entry) => entry.id === id)
    if (current) Object.assign(current, item)
    else items.value.push({ ...item, id: crypto.randomUUID(), done: false })
  }

  /** Remove e devolve como desfazer. */
  function remove(id: string) {
    const index = items.value.findIndex((item) => item.id === id)
    const [item] = items.value.splice(index, 1)
    return () => {
      if (item) items.value.splice(index, 0, item)
    }
  }

  function clear() {
    items.value = []
  }

  return { items, pending, save, remove, clear }
}
