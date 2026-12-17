import type { CuidaIconName } from './icons/cuida-icon-map'

export type SelectOption<T extends string | number = string> = {
  value: T
  label: string
  disabled?: boolean
  /** Shown by AkSegmented only */
  icon?: CuidaIconName
}
export type SwatchOption = {
  value: string
  /** Name of the color, read by screen readers */
  label: string
  /** Any CSS color */
  color: string
}
export type AppNavItem = {
  value: string
  label: string
  icon?: CuidaIconName
  /** Shows a dot and describes it to screen readers: “Update available” */
  notice?: string
}
export type MenuItem = {
  value: string
  label: string
  icon?: CuidaIconName
  /** For actions that remove something */
  danger?: boolean
  disabled?: boolean
}
export type CalendarDay = {
  /** Intensity from 0 to 1 */
  level?: number
  /** Short text under the number: “67%”, “1:20” */
  text?: string
  /** Read instead of `text` by screen readers */
  label?: string
  /** Highlighted with a dot, for scheduled days */
  marked?: boolean
}
export type WeekStripDay = {
  /** `YYYY-MM-DD` */
  date: string
  /** Replaces the weekday: “Today” */
  name?: string
  /** Short text under the number */
  text?: string
  /** Read instead of `text` by screen readers */
  label?: string
}
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ListVariant = 'framed' | 'plain'
export type InputSize = 'sm' | 'md' | 'lg'
export type IconButtonVariant = 'ghost' | 'secondary' | 'danger'
export type IconButtonSize = 'sm' | 'md' | 'lg'
export type ListRowPadding = 'sm' | 'md'
