# Akoma

A human design system for Vue 3 — calm, clear, and trustworthy. Natural neutrals,
generous space, quiet personality, and hierarchy built through rhythm before borders.

Built with **Vue 3 Composition API + TypeScript**. Styles use CSS variables (no Tailwind).

## Two moods, one family

| Mood | Feel | Use for | Activate |
|------|------|---------|----------|
| **App** (default) | Tactile, optimistic, relaxed | Products and apps | — |
| **Site** | Composed, precise, trustworthy | Finance, B2B and institutional sites | `<html data-mood="site">` |

Both moods share DM Sans, components, spacing,
and accessible interaction states. Their palettes, radii, and surface treatment
adapt to context. Dark mode works in both via `data-theme="dark"`.

Design guides ship as Markdown in the npm package and in the docs under **Guides**
(`/philosophy`).

## Quick start

```bash
npm install
npm run dev
```

Interactive docs (local): [http://localhost:5173](http://localhost:5173)

Published docs: [https://rafaelgondi.github.io/akoma-vue/](https://rafaelgondi.github.io/akoma-vue/)

## Library usage (after publish)

```bash
npm install @rafael_dias/akoma @sysvale/cuida-icons
```

```ts
import { createApp } from 'vue'
import { Akoma, AkButton } from '@rafael_dias/akoma'
import '@rafael_dias/akoma/style.css'

createApp(App).use(Akoma).mount('#app')
```

### Fonts

`style.css` does not load DM Sans — a third-party `@import` inside a
published package is render-blocking and can't be self-hosted. Pick one:

```ts
// Opt-in Google Fonts CDN
import '@rafael_dias/akoma/fonts.css'
```

```bash
# Or self-host (recommended for production)
npm install @fontsource/dm-sans
```

Or import components à la carte:

```vue
<script setup lang="ts">
import { AkButton, AkInput } from '@rafael_dias/akoma'
</script>
```

### Dark mode & mood

```ts
document.documentElement.dataset.theme = 'dark'
document.documentElement.dataset.mood = 'site'
document.documentElement.dataset.accent = 'teal' // optional brand color
```

### Accent palettes (v0.8)

Twelve named palettes. Mood controls shape; accent controls brand color.
Each palette exposes five chromatic shades: `--accent-lighter`, `--accent-light`, `--accent`, `--accent-dark`, `--accent-darker`.

| Palette | Use for |
|---------|---------|
| `pine` | Default App: deep pine with lime |
| `violet` | Creative tools |
| `evergreen` | Default Site |
| `teal` | Productivity, study, wellness |
| `ocean` | Data, analytics |
| `amber` | Warm consumer apps |
| `rose` / `coral` | Lifestyle, creative |
| `slate` | Neutral B2B |

```ts
import { accentPaletteIds, applyAccentPalette } from '@rafael_dias/akoma'

applyAccentPalette(document.documentElement, 'teal')
```

### Built-in text

```ts
import { Akoma, ptBR } from '@rafael_dias/akoma'

app.use(Akoma, { labels: ptBR }) // or your own: { close: 'Cerrar' }
```

### Completion intensity (v0.8.6)

Map a 0–1 rate to the five accent shades for heatmaps and progress fills:

```ts
import { completionShade, completionShadeClass } from '@rafael_dias/akoma'

const cls = completionShadeClass(completionShade(0.8)) // ak-completion-shade--dark
```

### Theme helper (v0.8.7)

```ts
import { useAkomaTheme } from '@rafael_dias/akoma'

const { mode, setMode, toggleMode } = useAkomaTheme({
  mood: 'app',
  accent: 'evergreen',
  storageKey: 'my-app-theme',
})
```

`theme-color` meta syncs from `--bg` automatically.

### App shell (v0.8.8)

```html
<div class="ak-app-root">
  <main class="ak-app-main">
    <div class="ak-app-scroll">…</div>
  </main>
</div>
```

## Components (v0.8)

| Component | Description |
|-----------|-------------|
| `AkIcon` | Cuida Icons wrapper |
| `AkButton` | Primary / secondary / ghost / danger |
| `AkIconButton` | Icon-only actions |
| `AkBadge` | Status pills |
| `AkChip` | Filter & category chips |
| `AkCard` | Flat surface with slots |
| `AkList` / `AkListRow` | Grouped flat rows |
| `AkSectionHeader` | Section titles |
| `AkSwitch` | Toggle settings |
| `AkTabBar` / `AkTabBarItem` | Bottom navigation (Cuida icons) |
| `AkSheet` | Bottom sheet; centered dialog from 760px |
| `AkPageHeader` | Page chrome — label / title / meta / actions |
| `AkInput` | Labeled text, number or date field |
| `AkSelect` | Labeled native select |
| `AkNumberRow` | Whole number in a settings list |
| `AkSwatchPicker` | One color of a palette |
| `AkEmojiPicker` | One emoji of a list |
| `AkSearchField` | Search with clear button |
| `AkSegmented` | Switch between 2–4 views |
| `AkAppNav` | App navigation: bottom bar; side rail on desktop |
| `AkCalendar` | One month of history or schedule |
| `AkDateNav` | Previous / next through days or months |
| `AkWeekStrip` | Row of days to pick from |
| `AkProgress` | Progress bar, continuous or in segments |
| `AkDivider` + `.ak-divided` | Lines between blocks and between items |
| `AkHero` | The day in one card, with one action and artwork |
| `AkMenuSheet` | Actions for one item |
| `AkAccountCard` | Account summary for Settings |
| `AkToastHost` + `useToast` | Feedback with optional undo or retry, and a second action when needed |
| `AkConfirmHost` + `useConfirm` | Promise-based confirmation |
| `AkTextarea` | Multi-line field |
| `AkEmptyState` | Illustrated empty state with scenes |
| `AkShimmer` | Loading skeleton |
| `AkAmbientBg` | Soft background orbs |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Interactive documentation |
| `npm run build` | Build library for npm (`dist/`) |
| `npm run build:docs` | Build static docs (`dist-docs/`) |
| `npm run new-app -- <folder> "<Name>"` | Create an app from `template/` |
| `npm run preview` | Preview docs build |

In an app, `npx akoma-check` reports CSS and dialogs that leave the system
(see [patterns](./content/patterns.md#staying-on-the-system)).

## Design guides (Markdown)

Guides live in `content/` and ship with the package:

| File | Topic |
|------|-------|
| `philosophy.md` | North star, pillars, anti-patterns |
| `moods.md` | App vs Site |
| `colors.md` | Accent palettes |
| `icons.md` | Cuida Icons |
| `patterns.md` | Mood `app` PWA conventions (shell, page chrome, sheets) |
| `decisions.md` | Design decision log |
| `implementation.md` | Migration checklist |

```ts
// Vite
import philosophy from '@rafael_dias/akoma/content/philosophy.md?raw'
```

See [content/README.md](./content/README.md) for Node usage.

## Project structure

```
akoma/
├── src/                 # Library source
│   ├── components/      # Vue SFCs
│   ├── styles/          # tokens, base, motion
│   ├── plugin.ts
│   └── index.ts
├── docs/                # Interactive playground
├── content/             # Markdown guides (npm + docs)
├── bin/                 # akoma-check
├── template/            # Starting point of a new app
├── vite.config.ts       # Docs app
└── vite.lib.config.ts   # npm library build
```

## Publish to npm

```bash
npm run build
npm publish --access public
```

The package is published publicly as `@rafael_dias/akoma`.
