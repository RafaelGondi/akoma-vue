#!/usr/bin/env node
/**
 * Keeps an app on the system: `akoma-check [paths…]` (default: src, app).
 *
 * - component: app CSS restyles an Akoma component. Ask for an option instead.
 * - color: literal color outside a custom property. Use a token, or name it (`--paper: #fff`).
 * - dialog: native confirm/alert/prompt. Use useConfirm and useToast.
 *
 * To accept a case, write `akoma-allow: reason` in a comment on that line or the one above.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

// The shell is meant to be configured by the app; components are not.
const SHELL = /^ak-(app-(root|main|page|scroll)|content(--wide)?|page-body|divided(--on-brand)?|accent-scope)$/
const SKIP = new Set(['node_modules', 'dist', '.git', '.nuxt', '.output', 'vendor', 'public'])
const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/i
const DIALOG = /(?<![\w.$])(?:window\.)?(?:confirm|alert|prompt)\(\s*['"`]/g

const args = process.argv.slice(2)
const missing = args.filter((path) => !existsSync(path))
if (missing.length) {
  console.error(`akoma-check: not found: ${missing.join(', ')}`)
  process.exit(2)
}
const roots = args.length ? args : ['src', 'app'].filter((path) => existsSync(path))
if (!roots.length) {
  console.error('akoma-check: no src or app folder here; pass the paths to check')
  process.exit(2)
}

function* files(path) {
  if (statSync(path).isFile()) {
    if (['.vue', '.css', '.ts', '.js'].includes(extname(path))) yield path
    return
  }
  for (const entry of readdirSync(path)) {
    if (!SKIP.has(entry)) yield* files(join(path, entry))
  }
}

/** Blanks everything but line breaks, so positions still match the file. */
const blank = (text) => text.replace(/[^\n]/g, ' ')

/** Keeps only what is inside `<tag>` blocks. */
function only(source, tag) {
  let out = ''
  let last = 0
  for (const match of source.matchAll(new RegExp(`(<${tag}\\b[^>]*>)([\\s\\S]*?)</${tag}>`, 'g'))) {
    const start = match.index + match[1].length
    out += blank(source.slice(last, start)) + match[2]
    last = start + match[2].length
  }
  return out + blank(source.slice(last))
}

/** The component a selector paints, if any: `.card .ak-button`, not `.ak-button .my-icon`. */
function painted(selectors) {
  const flat = selectors.replace(/:(deep|global|is|where)\(([^()]*)\)/g, ' $2 ')
  for (const selector of flat.split(',')) {
    const subject = selector.trim().split(/[\s>+~]+/).at(-1) ?? ''
    const name = [...subject.matchAll(/\.(ak-[\w-]+)/g)].find((item) => !SHELL.test(item[1]))
    if (name) return name[1]
  }
}

const found = []

function check(path) {
  const source = readFileSync(path, 'utf8')
  const lines = source.split('\n')
  const type = extname(path)
  const report = (rule, index, text) => {
    const line = source.slice(0, index).split('\n').length
    const allowed = [lines[line - 1], lines[line - 2]].some((text) => text?.includes('akoma-allow:'))
    if (!allowed) found.push({ path, line, rule, text: text.trim().replace(/\s+/g, ' ').slice(0, 90) })
  }

  if (type === '.vue' || type === '.css') {
    const css = (type === '.css' ? source : only(source, 'style')).replace(/\/\*[\s\S]*?\*\//g, blank)
    // Selectors and declarations, each ending at `{`, `}` or `;`.
    for (const match of css.matchAll(/([^{};]+)([{};])/g)) {
      const [, text, end] = match
      const index = match.index + text.search(/\S|$/)
      if (end === '{') {
        if (text.trim().startsWith('@')) continue
        if (painted(text)) report('component', index, text)
      }
      else if (!/^\s*(--|@|(-webkit-)?mask)/.test(text) && COLOR.test(text.replace(/url\([^)]*\)/g, ''))) {
        report('color', index, text)
      }
    }
  }

  if (type !== '.css') {
    const script = type === '.vue' ? only(source, 'script') : source
    for (const match of script.matchAll(DIALOG)) {
      const start = script.lastIndexOf('\n', match.index) + 1
      if (/^\s*(\/\/|\*)/.test(script.slice(start, match.index))) continue
      // The text may start on the next line.
      report('dialog', match.index, script.slice(start).split('\n').slice(0, 2).join(' '))
    }
  }
}

for (const root of roots) for (const path of files(root)) check(path)

for (const { path, line, rule, text } of found) {
  console.log(`${relative('.', path).replaceAll('\\', '/')}:${line}  ${rule.padEnd(9)}  ${text}`)
}
console.log(found.length ? `\n${found.length} to review` : 'akoma-check: all good')
process.exit(found.length ? 1 : 0)
