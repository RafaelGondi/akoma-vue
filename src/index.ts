import './styles/index.css'

export { Akoma } from './plugin'
export type { AkomaOptions } from './plugin'
export { akomaLabels, ptBR, setAkomaLabels } from './labels'
export type { AkomaLabels } from './labels'
export * from './components'
export * from './types'
export {
  accentPalettes,
  accentPaletteIds,
  appDefaultAccent,
  siteDefaultAccent,
  applyAccentPalette,
  resolveAccentPalette,
} from './accent-palettes'
export type { AccentPalette } from './accent-palettes'
export type { CuidaIconName } from './icons/cuida-icon-map'
export { getCuidaIconMarkup, cuidaIconMap } from './icons/cuida-icon-map'
export {
  completionShade,
  completionShadeClass,
  completionShadeNeedsContrast,
  completionShadeColor,
} from './utils/completion-shade'
export type { CompletionShade } from './utils/completion-shade'
export { useToast } from './composables/use-toast'
export type { ToastAction, ToastItem, ToastOptions, ToastTone } from './composables/use-toast'
export { usePwaUpdate } from './composables/use-pwa-update'
export type { PwaUpdateOptions } from './composables/use-pwa-update'
export { useConfirm } from './composables/use-confirm'
export type { ConfirmOptions } from './composables/use-confirm'
export {
  useAkomaTheme,
  applyAkomaTheme,
  syncThemeColorMeta,
} from './composables/use-akoma-theme'
export type {
  ThemeMode,
  AkomaMood,
  ApplyAkomaThemeOptions,
  UseAkomaThemeOptions,
} from './composables/use-akoma-theme'
