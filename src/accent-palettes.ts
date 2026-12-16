/**
 * Named accent palettes for Akoma.
 * Set on `<html data-accent="teal">` or override CSS variables in your app.
 *
 * Each palette has five chromatic shades:
 * lighter · light · base · dark · darker
 */
export const accentPalettes = {
  pine: {
    label: 'Pine',
    description: 'Deep pine with lime — default for App mood.',
    sample: '#12624d',
    lighter: '#7da89b',
    light: '#468473',
    dark: '#125342',
    darker: '#134337',
  },
  violet: {
    label: 'Violet',
    description: 'Mineral violet for creative tools.',
    sample: '#8375cc',
    lighter: '#c5bee5',
    light: '#a59ad8',
    dark: '#6354bc',
    darker: '#4d3f9c',
  },
  evergreen: {
    label: 'Evergreen',
    description: 'Confident green — default for Site mood.',
    sample: '#3c8866',
    lighter: '#68b894',
    light: '#4ca67e',
    dark: '#2c6a4f',
    darker: '#1d4c37',
  },
  /**
   * Sea sits four points lighter than the other families on purpose. Between
   * evergreen and teal there are only 51°, and sRGB compresses chroma hard in
   * cyan-green — separating by hue alone tops out around ΔE 8. The lighter
   * ramp is what carries it to 9.7 from both neighbours while still holding
   * white foreground at 3.19:1.
   */
  sea: {
    label: 'Sea',
    description: 'Mineral emerald between forest and open water.',
    sample: '#469f8b',
    lighter: '#9ccec0',
    light: '#73b8a6',
    dark: '#238571',
    darker: '#146a59',
  },
  teal: {
    label: 'Teal',
    description: 'Calm mineral teal for productivity and wellness apps.',
    sample: '#4b99a4',
    lighter: '#8abdc5',
    light: '#69acb6',
    dark: '#377f88',
    darker: '#286168',
  },
  ocean: {
    label: 'Ocean',
    description: 'Trustworthy blue for data-heavy products.',
    sample: '#5184b1',
    lighter: '#97b4cd',
    light: '#759cbe',
    dark: '#3a6a97',
    darker: '#2b5176',
  },
  amber: {
    label: 'Amber',
    description: 'Warm gold for optimistic, human interfaces.',
    sample: '#bc8a3b',
    lighter: '#d4b583',
    light: '#c9a05e',
    dark: '#9d712a',
    darker: '#7c581e',
  },
  rose: {
    label: 'Rose',
    description: 'Dusty rose for lifestyle and creative tools.',
    sample: '#c36d80',
    lighter: '#ddb3bc',
    light: '#cf919f',
    dark: '#ac5468',
    darker: '#8d4254',
  },
  clay: {
    label: 'Clay',
    description: 'Grounded red — warm without turning to alarm.',
    sample: '#c65b58',
    lighter: '#e49f9a',
    light: '#d97c76',
    dark: '#aa4543',
    darker: '#883534',
  },
  coral: {
    label: 'Coral',
    description: 'Terracotta warmth without feeling playful.',
    sample: '#cb7954',
    lighter: '#e4bba9',
    light: '#d69b81',
    dark: '#b46440',
    darker: '#924e2f',
  },
  plum: {
    label: 'Plum',
    description: 'Muted mulberry for expressive, editorial surfaces.',
    sample: '#ab73af',
    lighter: '#cfaed1',
    light: '#bf91c2',
    dark: '#905996',
    darker: '#724477',
  },
  slate: {
    label: 'Slate',
    description: 'Blue-gray for neutral B2B surfaces.',
    sample: '#5e7894',
    lighter: '#9faebd',
    light: '#7e93a9',
    dark: '#475d76',
    darker: '#36485a',
  },
} as const

export type AccentPalette = keyof typeof accentPalettes

export const accentPaletteIds = Object.keys(accentPalettes) as AccentPalette[]

/** App mood default when no data-accent is set */
export const appDefaultAccent: AccentPalette = 'pine'

/** Site mood default when no data-accent is set */
export const siteDefaultAccent: AccentPalette = 'evergreen'

export function applyAccentPalette(root: HTMLElement, palette: AccentPalette | 'auto') {
  if (palette === 'auto') {
    delete root.dataset.accent
    return
  }
  root.dataset.accent = palette
}

export function resolveAccentPalette(
  mood: 'app' | 'site',
  explicit?: AccentPalette | null,
): AccentPalette {
  if (explicit) return explicit
  return mood === 'site' ? siteDefaultAccent : appDefaultAccent
}
