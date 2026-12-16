import { completeIconSet, type cIcons } from '@sysvale/cuida-icons'

export type CuidaIconName = cIcons

export const cuidaIconMap = new Map<string, string>(
  completeIconSet.map((icon: { name: string; data: string }) => [
    icon.name,
    normalizeCuidaIconSvg(icon.data),
  ]),
)

/**
 * Cuida SVG exports omit viewBox and hardcode fills. Rebuild a flat svg so
 * paths inherit currentColor. The fill rule must survive: most icons draw
 * holes with evenodd, set either on the path or on the group dropped here.
 */
function normalizeCuidaIconSvg(raw: string) {
  const paths = raw.match(/<path\b[^>]*\/>/g)
  if (!paths?.length) return raw

  const cleanedPaths = paths.map((path) => path.replace(/\sfill="[^"]*"/g, ''))
  const groupRule = /<(?:g|svg)\b[^>]*\sfill-rule="evenodd"/.test(raw)
    ? ' fill-rule="evenodd" clip-rule="evenodd"'
    : ''

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"${groupRule}>${cleanedPaths.join('')}</svg>`
}

export function getCuidaIconMarkup(name: CuidaIconName) {
  return cuidaIconMap.get(name) ?? ''
}
