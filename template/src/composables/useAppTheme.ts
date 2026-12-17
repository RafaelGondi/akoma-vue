import { useAkomaTheme } from '@rafael_dias/akoma'

export const useAppTheme = () =>
  useAkomaTheme({ mood: 'app', accent: 'pine', storageKey: '__SLUG__-theme' })
