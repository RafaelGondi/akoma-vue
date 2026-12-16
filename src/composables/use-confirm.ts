import { reactive } from 'vue'
import type { ButtonVariant } from '../types'

export type ConfirmOptions = {
  /** Names the action: “Delete habit?” */
  title: string
  /** Names the consequence: “Its 120 check-ins are deleted too.” */
  message?: string
  /** Repeats the verb: “Delete”. Default: `labels.confirm` */
  confirmLabel?: string
  cancelLabel?: string
  variant?: ButtonVariant
}

export const confirmState = reactive<{ open: boolean; options: ConfirmOptions }>({
  open: false,
  options: { title: '' },
})

let resolver: ((value: boolean) => void) | null = null

export function settleConfirm(value: boolean) {
  confirmState.open = false
  resolver?.(value)
  resolver = null
}

/** Ask before something irreversible. Mount one `AkConfirmHost` at the app root. */
export function useConfirm() {
  return (options: ConfirmOptions) => {
    // A second question answers the first one with “no”.
    resolver?.(false)
    confirmState.options = options
    confirmState.open = true
    return new Promise<boolean>((resolve) => {
      resolver = resolve
    })
  }
}
