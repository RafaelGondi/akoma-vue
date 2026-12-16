import type { InjectionKey, Ref } from 'vue'

export type TabBarContext = {
  active: Ref<string>
  /** Items are destinations, not tabs of a panel */
  navigation: Ref<boolean>
  select: (value: string) => void
  register: (value: string, el: HTMLElement) => void
  unregister: (value: string) => void
}

export const TAB_BAR_KEY: InjectionKey<TabBarContext> = Symbol('ak-tab-bar')
