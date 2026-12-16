import { computed, ref } from 'vue'
import { akomaLabels } from '../labels'

export type PwaUpdateOptions = {
  /** `false` where no service worker is registered, such as a dev server */
  enabled?: boolean
}

type Message = keyof typeof akomaLabels.pwa

const TIMEOUT = 30_000

// One state per page: the dot in the navigation and the row in Settings agree.
const supported = ref(false)
const available = ref(false)
const phase = ref<'idle' | 'checking' | 'applying'>('idle')
const message = ref<Message | ''>('')
let started = false
let timer: ReturnType<typeof setTimeout> | undefined
let attempt = 0
let reloading = false

function reload() {
  if (reloading) return
  reloading = true
  clearTimeout(timer)
  window.location.reload()
}

function finish(text: Message | '' = '') {
  clearTimeout(timer)
  phase.value = 'idle'
  message.value = text
}

function found() {
  available.value = true
  // A tab that is already applying keeps its own outcome.
  if (phase.value !== 'applying') finish()
}

function watchInstall(registration: ServiceWorkerRegistration) {
  if (registration.waiting) return found()
  const worker = registration.installing
  // Without an active worker this is the first install, not an update.
  if (!worker || !registration.active) return
  const inspect = () => {
    if (worker.state === 'installed') found()
    else if (worker.state === 'redundant' && phase.value === 'checking') finish('failed')
  }
  worker.addEventListener('statechange', inspect)
  inspect()
}

async function start() {
  const { serviceWorker } = navigator
  const registration = await serviceWorker.ready
  watchInstall(registration)
  registration.addEventListener('updatefound', () => watchInstall(registration))
  serviceWorker.addEventListener('controllerchange', () => {
    // Another tab may have applied the update while this one is in use.
    if (phase.value === 'applying') reload()
    else found()
  })
}

function apply(registration: ServiceWorkerRegistration, id: number) {
  const worker = registration.waiting
  // Already active, for instance through another tab.
  if (!worker) return reload()
  const inspect = () => {
    if (id !== attempt || phase.value !== 'applying') return
    if (worker.state === 'activated') reload()
    if (worker.state === 'redundant') {
      available.value = !!registration.waiting
      finish('failed')
    }
  }
  worker.addEventListener('statechange', inspect)
  worker.postMessage({ type: 'SKIP_WAITING' })
  inspect()
}

/** Looks for a new version, or applies the one already downloaded. */
async function update() {
  if (!supported.value || phase.value !== 'idle') return
  const applying = available.value
  phase.value = applying ? 'applying' : 'checking'
  message.value = ''
  const id = ++attempt
  timer = setTimeout(() => {
    attempt++
    finish('timeout')
  }, TIMEOUT)
  try {
    const registration = await navigator.serviceWorker.getRegistration()
    if (id !== attempt) return
    if (!registration?.active) return finish('installing')
    if (applying) return apply(registration, id)
    if (!navigator.onLine) return finish('offline')
    if (!registration.waiting && !registration.installing) await registration.update()
    if (id !== attempt || available.value) return
    if (registration.waiting || registration.installing) watchInstall(registration)
    else finish('latest')
  }
  catch {
    if (id === attempt) finish('failed')
  }
}

/**
 * New versions of an installed app. The service worker must wait for a
 * `SKIP_WAITING` message (`registerType: 'prompt'` in vite-plugin-pwa).
 */
export function usePwaUpdate(options: PwaUpdateOptions = {}) {
  if (!started && options.enabled !== false && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    started = true
    supported.value = true
    void start()
  }

  const label = computed(() => {
    const { pwa } = akomaLabels
    if (phase.value === 'checking') return pwa.checking
    if (phase.value === 'applying') return pwa.applying
    return available.value ? pwa.apply : pwa.check
  })

  const status = computed(() => {
    const { pwa } = akomaLabels
    if (!supported.value) return pwa.unsupported
    if (message.value) return pwa[message.value]
    return available.value ? pwa.available : ''
  })

  const busy = computed(() => phase.value !== 'idle')

  return { supported, available, busy, label, status, update }
}
