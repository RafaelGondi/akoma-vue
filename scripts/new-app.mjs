/** Creates an app from `template/`: npm run new-app -- <folder> "<Name>" */
import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const [folder, name] = process.argv.slice(2)

if (!folder || !name) {
  console.error('Usage: npm run new-app -- <folder> "<Name>"')
  process.exit(1)
}
// It goes into code, HTML and JSON.
if (!/^[\p{L}\p{N}][\p{L}\p{N} ._-]*$/u.test(name)) {
  console.error('The name may have letters, numbers, spaces, dots and hyphens only.')
  process.exit(1)
}

const dest = resolve(folder)
if (existsSync(dest) && readdirSync(dest).length) {
  console.error(`${dest} is not empty.`)
  process.exit(1)
}
const slug = basename(dest).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
if (!slug) {
  console.error('The folder name needs at least one letter or number.')
  process.exit(1)
}

execSync('npm run build', { cwd: root, stdio: 'inherit' })
mkdirSync(join(dest, 'vendor'), { recursive: true })
// Until Akoma is on npm, each app carries the package.
const [{ filename }] = JSON.parse(
  execSync(`npm pack --json --pack-destination "${join(dest, 'vendor')}"`, { cwd: root, encoding: 'utf8' }),
)

cpSync(join(root, 'template'), dest, { recursive: true })
renameSync(join(dest, '_gitignore'), join(dest, '.gitignore'))

const values = { __NAME__: name, __SLUG__: slug, __AKOMA__: `file:vendor/${filename}` }
for (const entry of readdirSync(dest, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || entry.name.endsWith('.tgz')) continue
  const path = join(entry.parentPath, entry.name)
  const text = readFileSync(path, 'utf8')
  const next = text.replace(/__(?:NAME|SLUG|AKOMA)__/g, (key) => values[key])
  if (next !== text) writeFileSync(path, next)
}

console.log(`\n${name} is ready in ${dest}\n\n  cd "${dest}"\n  npm install\n  npm run dev\n`)
