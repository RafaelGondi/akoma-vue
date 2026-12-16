# Accent palettes

Mood (App / Site) controls shape and surfaces. **Accent** controls brand color independently — it never changes shape, spacing or neutrals.

## Usage

```html
<html data-mood="app" data-accent="teal">
```

```ts
import { accentPaletteIds, applyAccentPalette } from '@rafael_dias/akoma'

document.documentElement.dataset.mood = 'app'
document.documentElement.dataset.accent = 'teal'

// Or use the helper:
applyAccentPalette(document.documentElement, 'ocean')
```

## Shades

Every palette exposes five chromatic steps:

| Token | Role |
|-------|------|
| `--accent-lighter` | Lightest step |
| `--accent-light` | Lighter step — chips, secondary emphasis |
| `--accent` | Base brand color |
| `--accent-dark` | Darker step — hover / pressed depth |
| `--accent-darker` | Darkest step — strong emphasis |

In App, dark steps derive from `--accent` and grow brighter toward `--accent-darker`, so “more” always stands out more. Site keeps its tuned steps.

`--brand`, `--brand-glow`, `--brand-mark` and `--on-brand` paint brand surfaces and are the same in light and dark.

`--accent-hover` aliases `--accent-dark` in light mode and `--accent-light` in dark mode. `--accent-soft` remains the tinted wash for backgrounds (not a chromatic shade).

```css
.badge {
  background: var(--accent-light);
}
.cta:active {
  background: var(--accent-darker);
}
```

## Completion intensity

For heatmaps and progress fills, map a 0–1 rate to the shade scale with
`completionShade()` / `completionShadeClass()` (see [patterns.md](./patterns.md)).
Classes: `.ak-completion-shade--none` … `--darker`.

## Defaults (no `data-accent`)

| Mood | Default accent |
|------|----------------|
| App | Pine |
| Site | Evergreen |

## Available palettes

| ID | Character | Good for |
|----|-----------|----------|
| `pine` | Deep pine with lime | The family's personal apps |
| `violet` | Mineral purple | Personal apps, creative tools |
| `evergreen` | Confident green | Finance, operations, B2B |
| `teal` | Calm mineral teal | Productivity, wellness, study apps |
| `ocean` | Trustworthy blue | Data, analytics, institutional |
| `amber` | Warm gold | Optimistic consumer products |
| `rose` | Dusty rose | Lifestyle, journaling |
| `clay` | Grounded red | Warmth that has to read as red, not rust |
| `coral` | Terracotta | Human, warm interfaces |
| `sea` | Mineral emerald | Calm surfaces that should not read as forest |
| `plum` | Muted mulberry | Expressive, editorial surfaces |
| `slate` | Blue-gray | Neutral enterprise UI |

All palettes include light and dark theme variants for the shade tokens, plus `--accent-soft`, `--accent-contrast`, `--bg-tinted`, and ambient orbs.

### Choosing between clay and coral

They sit 22° apart in hue — the closest pair in the system. Pick by what the color has to say: `clay` reads as red, `coral` reads as terracotta. If a product needs both, keep them in different roles; the same list should not use them as sibling category colors.

`clay-dark` lands within ΔE 4 of `--danger`. That is close enough to be mistaken for an error state, so leave it out of any palette users pick entity colors from — the same reservation the active accent's base tone gets for system chrome.

### Why sea runs lighter

`sea` is the one family that does not sit on the standard lightness ramp — it runs four points lighter across all five shades.

Between evergreen (161°) and teal (212°) there are only 51°, and sRGB compresses chroma hard in cyan-green. Separating by hue alone tops out around ΔE 8, under the 9–16 every other adjacent pair keeps. Lightness is what carries it: shifted up four points at h175 and 0.85× chroma, sea clears ΔE 9.7 from both neighbours and still holds white foreground at 3.19:1.

The window is narrow in both directions. Shifting lighter improves separation but drops white contrast below 3:1; shifting darker crowds the neighbours. If teal's chroma ever rises, sea has to be recalculated.

### Where the palette stops

**Yellow-green** (amber → evergreen, 83°) is the widest gap in the wheel and stays open on purpose. Yellow-green needs L≥66 to read as lime, but above L≈62 it stops carrying white foreground at 3:1, and below L≈58 it turns olive. The usable band is about five points of lightness, against the 35–46 every other family spans — not enough for five distinguishable shades. Olive fills the space technically and reads as dirt, which is not a trade worth making.

## Custom accent

Override tokens in your app — no fork required:

```css
:root {
  --accent-lighter: #5aa8b0;
  --accent-light: #3d8f99;
  --accent: #006d77;
  --accent-dark: #005a62;
  --accent-darker: #00464c;
  --accent-hover: var(--accent-dark);
  --accent-soft: #e0f2f3;
  --accent-contrast: #ffffff;
}
```

Prefer named palettes when possible — they stay tested across components and dark mode.
