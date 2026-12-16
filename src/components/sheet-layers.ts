/** Open sheets, bottom to top. Only the top one answers the keyboard. */
let layers: symbol[] = []
let previousBodyOverflow = ''

/** Returns how many sheets are already open below this one. */
export function openLayer(layer: symbol) {
  if (!layers.includes(layer)) {
    if (!layers.length) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    layers = [...layers, layer]
  }
  return layers.indexOf(layer)
}

export function closeLayer(layer: symbol) {
  if (!layers.includes(layer)) return
  layers = layers.filter((item) => item !== layer)
  if (!layers.length) document.body.style.overflow = previousBodyOverflow
}

export function isTopLayer(layer: symbol) {
  return layers[layers.length - 1] === layer
}
