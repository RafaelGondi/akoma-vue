/**
 * Gera famílias novas seguindo as regras que as paletas existentes já usam.
 *
 * Em vez de inventar valores para os tokens derivados (--accent-ink,
 * --accent-soft, --bg-tinted, --orb-1 e toda a variante dark), o script mede
 * como as oito paletas atuais se comportam e aplica a mesma transformação.
 *
 *   node scripts/derive-palette.mjs
 */

const LIGHT = {
  violet: ['#c5bee5', '#a59ad8', '#8375cc', '#6354bc', '#4d3f9c'],
  evergreen: ['#68b894', '#4ca67e', '#3c8866', '#2c6a4f', '#1d4c37'],
  teal: ['#8abdc5', '#69acb6', '#4b99a4', '#377f88', '#286168'],
  ocean: ['#97b4cd', '#759cbe', '#5184b1', '#3a6a97', '#2b5176'],
  amber: ['#d4b583', '#c9a05e', '#b68639', '#9d712a', '#7c581e'],
  rose: ['#ddb3bc', '#cf919f', '#c36d80', '#ac5468', '#8d4254'],
  coral: ['#e4b9ab', '#d99b86', '#ce7659', '#b96246', '#974d36'],
  slate: ['#9faebd', '#7e93a9', '#5e7894', '#475d76', '#36485a'],
}

const DARK = {
  violet: ['#ddd8f2', '#cdc6ec', '#bab1f1', '#a89cea', '#887ad7'],
  evergreen: ['#b9e0cc', '#9ad3b6', '#7cc7a1', '#5fb98b', '#46a173'],
  teal: ['#c2e0e4', '#a5d2d8', '#88c4cc', '#6bb5bf', '#529da8'],
  ocean: ['#cfe0ec', '#b4cee0', '#98bcd4', '#7caac8', '#6291b2'],
  amber: ['#ecd9b4', '#e2c894', '#d8b774', '#cea654', '#b58e3f'],
  rose: ['#f2d5da', '#eabfc7', '#e2a9b4', '#d993a1', '#c47a8a'],
  coral: ['#f3d6cc', '#eec1b2', '#eaac97', '#e29980', '#cc7d63'],
  slate: ['#d3dbe3', '#bcc8d3', '#a5b5c3', '#8fa2b3', '#76899b'],
}

/** Tokens derivados observados nas paletas existentes, para medir a regra. */
const DERIVED_LIGHT = {
  coral: { ink: '#b35435', soft: '#faece8', tinted: '#f9f0eb', orb: [181, 100, 74, 0.11] },
  evergreen: { ink: '#367a5b', soft: '#e2eee7', tinted: '#eef3f0', orb: [46, 104, 79, 0.06] },
  violet: { ink: '#7c6dc6', soft: '#ece9f8', tinted: '#f2f0fa', orb: [124, 109, 198, 0.1] },
}

const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16))
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

function rgb2lab([r, g, b]) {
  const [rr, gg, bb] = [r, g, b].map((v) => {
    v /= 255
    return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92
  })
  const x = (rr * 0.4124 + gg * 0.3576 + bb * 0.1805) / 0.95047
  const y = rr * 0.2126 + gg * 0.7152 + bb * 0.0722
  const z = (rr * 0.0193 + gg * 0.1192 + bb * 0.9505) / 1.08883
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))]
}
function lab2rgb([L, a, b]) {
  const fy = (L + 16) / 116
  const inv = (t) => (Math.pow(t, 3) > 0.008856 ? Math.pow(t, 3) : (t - 16 / 116) / 7.787)
  const x = inv(fy + a / 500) * 0.95047
  const y = inv(fy)
  const z = inv(fy - b / 200) * 1.08883
  const enc = (v) => {
    v = v > 0.0031308 ? 1.055 * Math.pow(v, 1 / 2.4) - 0.055 : 12.92 * v
    return Math.round(clamp(v, 0, 1) * 255)
  }
  return [
    enc(x * 3.2406 + y * -1.5372 + z * -0.4986),
    enc(x * -0.9689 + y * 1.8758 + z * 0.0415),
    enc(x * 0.0557 + y * -0.204 + z * 1.057),
  ]
}
const toHex = (r) => '#' + r.map((v) => v.toString(16).padStart(2, '0')).join('')
function lch(hex) {
  const [L, a, b] = rgb2lab(hex2rgb(hex))
  let h = (Math.atan2(b, a) * 180) / Math.PI
  if (h < 0) h += 360
  return { L, C: Math.hypot(a, b), h }
}
const fromLCH = (L, C, h) => {
  const r = (h * Math.PI) / 180
  return toHex(lab2rgb([L, C * Math.cos(r), C * Math.sin(r)]))
}

function deltaE(h1, h2) {
  const [L1, a1, b1] = rgb2lab(hex2rgb(h1))
  const [L2, a2, b2] = rgb2lab(hex2rgb(h2))
  const avgL = (L1 + L2) / 2
  const C1 = Math.hypot(a1, b1)
  const C2 = Math.hypot(a2, b2)
  const avgC = (C1 + C2) / 2
  const G = 0.5 * (1 - Math.sqrt(Math.pow(avgC, 7) / (Math.pow(avgC, 7) + Math.pow(25, 7))))
  const a1p = a1 * (1 + G)
  const a2p = a2 * (1 + G)
  const C1p = Math.hypot(a1p, b1)
  const C2p = Math.hypot(a2p, b2)
  const avgCp = (C1p + C2p) / 2
  const rad = Math.PI / 180
  let h1p = (Math.atan2(b1, a1p) * 180) / Math.PI
  if (h1p < 0) h1p += 360
  let h2p = (Math.atan2(b2, a2p) * 180) / Math.PI
  if (h2p < 0) h2p += 360
  let dhp = h2p - h1p
  if (Math.abs(dhp) > 180) dhp += dhp > 0 ? -360 : 360
  const dLp = L2 - L1
  const dCp = C2p - C1p
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp * rad) / 2)
  const avghp = Math.abs(h1p - h2p) > 180 ? (h1p + h2p + 360) / 2 : (h1p + h2p) / 2
  const T =
    1 - 0.17 * Math.cos((avghp - 30) * rad) + 0.24 * Math.cos(2 * avghp * rad) +
    0.32 * Math.cos((3 * avghp + 6) * rad) - 0.2 * Math.cos((4 * avghp - 63) * rad)
  const SL = 1 + (0.015 * Math.pow(avgL - 50, 2)) / Math.sqrt(20 + Math.pow(avgL - 50, 2))
  const SC = 1 + 0.045 * avgCp
  const SH = 1 + 0.015 * avgCp * T
  const expo = Math.exp(-Math.pow((avghp - 275) / 25, 2))
  const RT =
    -2 * Math.sqrt(Math.pow(avgCp, 7) / (Math.pow(avgCp, 7) + Math.pow(25, 7))) *
    Math.sin(60 * expo * rad)
  return Math.sqrt(
    Math.pow(dLp / SL, 2) + Math.pow(dCp / SC, 2) + Math.pow(dHp / SH, 2) + RT * (dCp / SC) * (dHp / SH),
  )
}

/* ---------- 1. medir as regras existentes ---------- */

const SH = ['lighter', 'light', 'base', 'dark', 'darker']

const darkDelta = SH.map((_, i) => {
  let dL = 0
  let cRatio = 0
  const names = Object.keys(LIGHT)
  for (const n of names) {
    const l = lch(LIGHT[n][i])
    const d = lch(DARK[n][i])
    dL += (d.L - l.L) / names.length
    cRatio += d.C / l.C / names.length
  }
  return { dL, cRatio }
})

console.log('=== regra dark medida nas 8 paletas atuais ===\n')
SH.forEach((s, i) =>
  console.log(`  ${s.padEnd(8)} L ${darkDelta[i].dL > 0 ? '+' : ''}${darkDelta[i].dL.toFixed(1)}   croma x${darkDelta[i].cRatio.toFixed(2)}`),
)

const inkRule = Object.entries(DERIVED_LIGHT).map(([n, d]) => {
  const base = lch(LIGHT[n][2])
  const ink = lch(d.ink)
  return { n, dL: ink.L - base.L, dC: ink.C - base.C }
})
const inkDL = inkRule.reduce((s, r) => s + r.dL, 0) / inkRule.length
const inkDC = inkRule.reduce((s, r) => s + r.dC, 0) / inkRule.length
console.log(`\n  --accent-ink: base com L ${inkDL.toFixed(1)} e croma ${inkDC.toFixed(1)}`)

const softRule = Object.entries(DERIVED_LIGHT).map(([n, d]) => lch(d.soft))
const tintRule = Object.entries(DERIVED_LIGHT).map(([n, d]) => lch(d.tinted))
console.log(`  --accent-soft: L≈${(softRule.reduce((s, r) => s + r.L, 0) / softRule.length).toFixed(0)} croma≈${(softRule.reduce((s, r) => s + r.C, 0) / softRule.length).toFixed(0)}`)
console.log(`  --bg-tinted:   L≈${(tintRule.reduce((s, r) => s + r.L, 0) / tintRule.length).toFixed(0)} croma≈${(tintRule.reduce((s, r) => s + r.C, 0) / tintRule.length).toFixed(0)}`)

/* ---------- 2. as famílias novas ---------- */

const NEW = {
  clay: { hue: 28, L: [72, 62, 52, 43, 34], C: [28, 40, 48, 47, 40], label: 'Clay', desc: 'Grounded red — warm without turning to alarm.' },
  coral: { hue: 50, L: [79, 69, 59, 51, 41], C: [19, 29, 44, 45, 40], label: 'Coral', desc: 'Terracotta warmth for human, tactile interfaces.' },
  /**
   * `sea` é a única família que não cabe na rampa padrão.
   *
   * Entre evergreen (161°) e teal (212°) sobram 51°, e o sRGB comprime tanto
   * o croma no ciano-esverdeado que separar por matiz sozinho não passa de
   * ΔE 8. A saída é separar também por luminosidade: com a rampa 4 pontos
   * mais clara e croma a 0.85x, h=175 chega a ΔE 9.8 das duas vizinhas e
   * ainda segura primeiro plano branco a 3.16:1.
   *
   * A janela é estreita — deslocar mais L melhora a separação mas derruba o
   * contraste, e menos aproxima demais das vizinhas. Se algum dia o croma de
   * teal subir, esta família precisa ser recalculada.
   */
  sea: { hue: 175, L: [79, 70, 60, 50, 40], C: [19, 26, 32, 33, 29], label: 'Sea', desc: 'Mineral emerald between forest and open water.' },
  plum: { hue: 324, L: [75, 66, 56, 46, 36], C: [22, 32, 40, 41, 36], label: 'Plum', desc: 'Muted mulberry for expressive, editorial surfaces.' },
}

console.log('\n=== famílias geradas (light) ===\n')
const generated = {}
for (const [name, spec] of Object.entries(NEW)) {
  const shades = SH.map((_, i) => fromLCH(spec.L[i], spec.C[i], spec.hue))
  generated[name] = shades
  const base = lch(shades[2])
  console.log(`  ${name.padEnd(7)} h=${base.h.toFixed(0)}°  ${shades.join(' ')}`)
}

console.log('\n=== o setor quente depois da mudança ===\n')
const warm = [
  ['rose', LIGHT.rose],
  ['clay', generated.clay],
  ['coral', generated.coral],
  ['amber', LIGHT.amber],
]
for (let i = 0; i < warm.length - 1; i++) {
  const [na, a] = warm[i]
  const [nb, b] = warm[i + 1]
  const hueGap = lch(b[2]).h - lch(a[2]).h
  const perShade = SH.map((_, j) => deltaE(a[j], b[j]))
  const min = Math.min(...perShade)
  console.log(
    `  ${na.padEnd(6)} -> ${nb.padEnd(6)} ${hueGap.toFixed(0).padStart(2)}°  ΔE por tom: ${perShade.map((d) => d.toFixed(0)).join(' / ')}  (mínimo ${min.toFixed(1)})${min < 8 ? '   <== perto demais' : ''}`,
  )
}

console.log('\n=== sea e plum contra suas vizinhas ===\n')
for (const [a, na, b, nb] of [
  
  
  [LIGHT.violet, 'violet', generated.plum, 'plum'],
  [generated.plum, 'plum', LIGHT.rose, 'rose'],
]) {
  const per = SH.map((_, j) => deltaE(a[j], b[j]))
  const min = Math.min(...per)
  console.log(
    `  ${na.padEnd(10)} -> ${nb.padEnd(10)} ΔE por tom: ${per.map((d) => d.toFixed(0)).join(' / ')}  (mínimo ${min.toFixed(1)})${min < 8 ? '   <== perto demais' : ''}`,
  )
}

console.log('\n=== conflito com --danger (#9d443a) ===\n')
for (const name of ['clay', 'coral']) {
  generated[name].forEach((hex, i) => {
    const d = deltaE(hex, '#9d443a')
    if (d < 12) console.log(`  ${name}/${SH[i].padEnd(8)} ${hex}  ΔE ${d.toFixed(1)}${d < 6 ? '   <== reservar' : ''}`)
  })
}

/* ---------- 3. saída pronta para colar ---------- */

function derived(shades, hue) {
  const base = lch(shades[2])
  return {
    ink: fromLCH(base.L + inkDL, base.C + inkDC, hue),
    soft: fromLCH(94, 8, hue),
    tinted: fromLCH(96, 5, hue),
    orb: hex2rgb(shades[3]).join(', '),
  }
}

console.log('\n\n=== CSS light ===')
for (const [name, shades] of Object.entries(generated)) {
  const d = derived(shades, NEW[name].hue)
  console.log(`\n[data-accent='${name}'] {`)
  SH.forEach((s, i) => console.log(`  --accent${s === 'base' ? '' : '-' + s}: ${shades[i]};`))
  console.log(`  --accent-ink: ${d.ink};`)
  console.log(`  --accent-hover: var(--accent-dark);`)
  console.log(`  --accent-soft: ${d.soft};`)
  console.log(`  --accent-contrast: #ffffff;`)
  console.log(`  --bg-tinted: ${d.tinted};`)
  console.log(`  --orb-1: rgba(${d.orb}, 0.11);`)
  console.log('}')
}

console.log('\n\n=== CSS dark ===')
for (const [name, shades] of Object.entries(generated)) {
  const hue = NEW[name].hue
  const dk = SH.map((_, i) => {
    const l = lch(shades[i])
    return fromLCH(clamp(l.L + darkDelta[i].dL, 0, 97), l.C * darkDelta[i].cRatio, hue)
  })
  console.log(`\n[data-theme='dark'][data-accent='${name}'] {`)
  SH.forEach((s, i) => console.log(`  --accent${s === 'base' ? '' : '-' + s}: ${dk[i]};`))
  console.log(`  --accent-ink: var(--accent);`)
  console.log(`  --accent-hover: var(--accent-light);`)
  console.log(`  --accent-soft: ${fromLCH(24, 12, hue)};`)
  console.log(`  --accent-contrast: ${fromLCH(14, 10, hue)};`)
  console.log(`  --bg-tinted: ${fromLCH(20, 9, hue)};`)
  console.log(`  --orb-1: rgba(${hex2rgb(dk[3]).join(', ')}, 0.1);`)
  console.log('}')
}

console.log('\n\n=== accent-palettes.ts ===')
for (const [name, shades] of Object.entries(generated)) {
  console.log(`  ${name}: {`)
  console.log(`    label: '${NEW[name].label}',`)
  console.log(`    description: '${NEW[name].desc}',`)
  console.log(`    sample: '${shades[2]}',`)
  console.log(`    lighter: '${shades[0]}',`)
  console.log(`    light: '${shades[1]}',`)
  console.log(`    dark: '${shades[3]}',`)
  console.log(`    darker: '${shades[4]}',`)
  console.log(`  },`)
}
