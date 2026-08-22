# LAH — alliance site

Informational site for the LAH alliance in Kingshot. Built because in-game chat
is too short and its translator is unreliable: every page is written in nine
languages and leans on screenshots so a player can follow it without reading
much at all.

Static Astro. No client framework, no database, ~1 KB of JavaScript.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

| What | Where |
|---|---|
| **Event facts — the file you edit** | `src/content/event.ts` |
| Translated sentences | `src/i18n/locales/<lang>.json` |
| Screenshots | `public/shots/<name>.png` |
| Page bodies | `src/components/page/` |
| Design tokens (colour, type, spacing) | `src/styles/global.css` |

## Adding the real details

`src/content/event.ts` holds everything language-neutral — numbers, times,
names. Anything still wrapped in `TODO()` renders on the page as an orange
badge, so an unanswered question is impossible to miss and never ships looking
like a real answer.

Flip `ladder.numbersAreReal` to `true` once the damage figures are yours; until
then the ladder is labelled as a sample so nobody quotes it as a record.

## Adding a screenshot

Drop a file at `public/shots/<name>.png` (also takes `.jpg`, `.jpeg`, `.webp`).
The placeholder box for that slot is replaced automatically — no code change.
Slot names come from `EVENT.steps[].shot`, plus `score` for the qualifying
score screen.

## Languages

`en, de, tr, fr, pl, zh, ar, ja, es` — the same set as
[kingshot-rally-timer](https://github.com/ImIOImI/kingshot-rally-timer), so a
player sees a familiar switcher on both. Arabic renders right-to-left.

All nine are fully translated. Missing keys still fall back to English one by
one, so a partial language renders a complete page.

`npm run check:i18n` compares every locale against `en.json` — same keys, same
`{placeholders}`, nothing empty. It runs as part of `npm run build`, so CI will
not deploy a locale that has drifted. Translate the values and leave the
placeholders alone; numbers, times and names are injected from `event.ts` and
formatted per locale by `Intl`, so they are never written into a sentence.

Locales are added in three places: `astro.config.mjs`, `SUPPORTED` and `NAMES`
in `src/i18n/ui.ts`, and a new `src/i18n/locales/<lang>.json`.

## Deploying

Cloudflare Pages, build command `npm run build`, output directory `dist`.
