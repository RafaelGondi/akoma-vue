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
  /** Texts of `usePwaUpdate` */
  pwa: {
    check: string
    checking: string
    apply: string
    applying: string
    available: string
    latest: string
    offline: string
    installing: string
    timeout: string
    failed: string
    unsupported: string
  }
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
  pwa: {
    check: 'Check for updates',
    checking: 'Checking…',
    apply: 'Update now',
    applying: 'Updating…',
    available: 'New version available. The app will reload.',
    latest: 'You have the latest version.',
    offline: 'No connection. Try again when you are online.',
    installing: 'The app is still being installed. Try again in a moment.',
    timeout: 'This is taking too long. Try again.',
    failed: 'Could not update. Try again.',
    unsupported: 'Updates are not available in this browser.',
  },
})

export function setAkomaLabels(labels: Partial<AkomaLabels>) {
  Object.assign(akomaLabels, labels)
}
