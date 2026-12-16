import type { App, Plugin } from 'vue'
import * as components from './components'
import { setAkomaLabels, type AkomaLabels } from './labels'

export type AkomaOptions = {
  /** Prefix for global component registration. Default: none (uses Ak* names). */
  prefix?: string
  /** Built-in component text, e.g. `{ close: 'Fechar' }`. Default: English. */
  labels?: Partial<AkomaLabels>
}

export const Akoma: Plugin = {
  install(app: App, options: AkomaOptions = {}) {
    if (options.labels) setAkomaLabels(options.labels)
    const prefix = options.prefix ?? ''
    for (const [name, component] of Object.entries(components)) {
      app.component(`${prefix}${name}`, component)
    }
  },
}
