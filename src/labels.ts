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
  /** Arrows of AkCalendar */
  previousMonth: string
  nextMonth: string
  /** Language of month and weekday names: `pt-BR` */
  locale: string
}

export const akomaLabels = reactive<AkomaLabels>({
  close: 'Close',
  primaryNav: 'Primary',
  confirm: 'Confirm',
  cancel: 'Cancel',
  undo: 'Undo',
  clearSearch: 'Clear search',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  locale: 'en',
})

export function setAkomaLabels(labels: Partial<AkomaLabels>) {
  Object.assign(akomaLabels, labels)
}
