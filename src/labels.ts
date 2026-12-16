import { reactive } from 'vue'

/** Text the components render on their own. Override once, at app setup. */
export type AkomaLabels = {
  /** Close button in AkSheet and toasts */
  close: string
  /** Accessible name of AkTabBar */
  primaryNav: string
  /** Default buttons of AkConfirmHost */
  confirm: string
  cancel: string
  /** Action of `useToast().undo` */
  undo: string
  /** Clear button in AkSearchField */
  clearSearch: string
}

export const akomaLabels = reactive<AkomaLabels>({
  close: 'Close',
  primaryNav: 'Primary',
  confirm: 'Confirm',
  cancel: 'Cancel',
  undo: 'Undo',
  clearSearch: 'Clear search',
})

export function setAkomaLabels(labels: Partial<AkomaLabels>) {
  Object.assign(akomaLabels, labels)
}
