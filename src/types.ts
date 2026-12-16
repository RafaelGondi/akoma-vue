import type { CuidaIconName } from './icons/cuida-icon-map'

export type SelectOption<T extends string | number = string> = {
  value: T
  label: string
  disabled?: boolean
  /** Shown by AkSegmented only */
  icon?: CuidaIconName
}
export type AppNavItem = {
  value: string
  label: string
  icon?: CuidaIconName
  /** Shows a dot and describes it to screen readers: “Update available” */
  notice?: string
}
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ListVariant = 'framed' | 'plain'
export type InputSize = 'sm' | 'md' | 'lg'
export type IconButtonVariant = 'ghost' | 'secondary' | 'danger'
export type IconButtonSize = 'sm' | 'md' | 'lg'
export type ProgressSize = 'sm' | 'md'
export type ListRowPadding = 'sm' | 'md'
export type DividerSpacing = 'sm' | 'md' | 'lg'
