import { reactive } from 'vue'

/** Text the components render on their own. Override once, at app setup. */
export type AkomaLabels = {
  /** Close button in AkSheet */
  close: string
  /** Accessible name of AkTabBar */
  primaryNav: string
}

export const akomaLabels = reactive<AkomaLabels>({
  close: 'Close',
  primaryNav: 'Primary',
})

export function setAkomaLabels(labels: Partial<AkomaLabels>) {
  Object.assign(akomaLabels, labels)
}
