import { shallowRef } from 'vue'
import { akomaLabels } from '../labels'
import type { CuidaIconName } from '../icons/cuida-icon-map'

export type ToastTone = 'neutral' | 'success' | 'danger'

export type ToastAction = { label: string; run: () => void }

export type ToastOptions = {
  title: string
  description?: string
  tone?: ToastTone
  /** Replaces the tone icon. For anything else, use the host's `icon` slot. */
  icon?: CuidaIconName
  /** Milliseconds on screen; `0` keeps it until dismissed. */
  duration?: number
  /** One action, e.g. undo or retry. Running it dismisses the toast. */
  action?: ToastAction
  /** A second choice about the same thing, e.g. “Undo” and “Edit”. */
  secondary?: ToastAction
  /** Same key replaces the previous toast instead of stacking. */
  key?: string
  /** Free data for the host's `icon` slot. */
  meta?: unknown
}

export type ToastItem = ToastOptions & { id: number; tone: ToastTone; duration: number }

type Timer = { handle?: ReturnType<typeof setTimeout>; left: number; since: number }

const MAX_VISIBLE = 3
const toasts = shallowRef<ToastItem[]>([])
const timers = new Map<number, Timer>()
let nextId = 1
let paused = false

function stop(id: number) {
  clearTimeout(timers.get(id)?.handle)
  timers.delete(id)
}

function dismiss(id: number) {
  stop(id)
  toasts.value = toasts.value.filter((toast) => toast.id !== id)
  // The host can lose the toast under the pointer without a leave event.
  if (!toasts.value.length) paused = false
}

function start(id: number, left: number) {
  timers.set(id, {
    left,
    since: Date.now(),
    handle: paused ? undefined : setTimeout(() => dismiss(id), left),
  })
}

/** Hold every countdown while the person is reading or aiming at a toast. */
export function pauseToasts() {
  if (paused) return
  paused = true
  for (const timer of timers.values()) {
    clearTimeout(timer.handle)
    timer.left -= Date.now() - timer.since
  }
}

export function resumeToasts() {
  if (!paused) return
  paused = false
  for (const [id, timer] of [...timers]) start(id, Math.max(timer.left, 1000))
}

function show(options: ToastOptions) {
  const item: ToastItem = {
    ...options,
    id: nextId++,
    tone: options.tone ?? 'neutral',
    duration: options.duration ?? (options.action ? 5000 : 3200),
  }
  const kept = toasts.value.filter((toast) => !options.key || toast.key !== options.key)
  const next = [...kept, item].slice(-MAX_VISIBLE)
  for (const toast of toasts.value) if (!next.includes(toast)) stop(toast.id)
  toasts.value = next
  if (item.duration > 0) start(item.id, item.duration)
  return item.id
}

/** Shared toast queue. Mount one `AkToastHost` at the app root. */
export function useToast() {
  return {
    toasts,
    show,
    dismiss,
    neutral: (title: string, description?: string) => show({ title, description }),
    success: (title: string, description?: string) => show({ title, description, tone: 'success' }),
    error: (title: string, description?: string) => show({ title, description, tone: 'danger' }),
    /** Reversible action already done: “Habit archived · Undo”. */
    undo: (title: string, run: () => void, options: Partial<ToastOptions> = {}) =>
      show({ title, action: { label: akomaLabels.undo, run }, ...options }),
  }
}
