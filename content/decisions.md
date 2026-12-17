# Design decisions

When in doubt, follow these choices instead of improvising.

## Typography

- **Choice:** DM Sans everywhere
- **Why:** Humanist sans, readable, quietly expressive
- **Rejected:** Display serifs everywhere; cold geometric sans

## Color

- **Choice:** Mood for shape; `data-accent` for brand color only. App defaults to `pine`
- **Why:** Apps should not all look violet; finance can stay evergreen, study apps can use teal
- **Rejected:** One global accent; a third “skin” layer, which fought the accent over the same tokens

## Surfaces

- **Choice:** One raised card per group — border + background step; shadows only where needed (nav, modals)
- **Why:** Asana-like calm; less visual noise in data-heavy screens
- **Rejected:** Floating cards with heavy blur/shadow stacks

## Radius

- **Choice:** App generous but not bubbly; Site controlled 8–16px
- **Why:** Shape signals mood without changing APIs
- **Rejected:** Identical radius everywhere; sharp 0px enterprise corners

## Motion

- **Choice:** Short transitions; reveal on entry; subtle tap feedback
- **Why:** Tactile without theatre; always respect `prefers-reduced-motion`
- **Rejected:** Bouncy motion on every element

## Forms

- **Choice:** Sentence-case labels; soft fills in App; bordered fields in Site
- **Why:** Friendly vs precise contexts
- **Rejected:** Uppercase micro-labels; inputs without focus rings

## Overlays

- **Choice:** Bottom sheet (`AkSheet`) for mobile detail/forms; rare `--shadow-md` on elevated surfaces
- **Why:** Thumb-reachable; keeps context; matches mood `app` PWAs
- **Rejected:** Centered modals on phones; full-width bottom sheets on wide screens

- **Choice:** Stacked sheets cover each other; only the top one answers Esc and Tab
- **Why:** A confirmation often opens from an edit sheet

## What belongs in Akoma

- **Choice:** A piece belongs here when two apps need it, or one app needs it twice, even if each built its own
- **Why:** Counting imports hides the need: every app had its own calendar and progress bar, so nobody imported ours
- **Rejected:** Removing a component because no app imports it; adding one that no app needs yet (`AkFab`)

## Brand across apps

- **Choice:** One brand color for the family (`pine`). Logo, illustration and content set each app apart
- **Why:** Near-identical greens read as a mistake, not as identity
- **Rejected:** One accent per app

## New versions

- **Choice:** A dot on Settings and a row under App
- **Why:** A banner interrupts whatever the person is doing
- **Rejected:** Banner over content; silent reload

## Navigation

- **Choice:** `AkAppNav`: bottom bar on phones and tablets, side rail from 900px with a mouse or trackpad, exposed as navigation (`aria-current`)
- **Why:** On a desktop a bottom bar covers content and sits far from the eye; on a tablet the thumbs are at the bottom
- **Rejected:** One bar for every width; each app building its own rail

## Page chrome

- **Choice:** `AkPageHeader` with the title and at most one action; home opens with one highlight card
- **Why:** One anatomy across apps; the screen's content says the rest
- **Rejected:** Per-app header CSS forks

## API

- **Choice:** Vue 3 + TS; props in English; CSS variables; no Tailwind in the library
- **Why:** Portable, themeable, npm-friendly
- **Rejected:** Utility-class coupling in components
