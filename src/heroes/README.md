# Hero portraits

Optional. Drop a square image named after the hero, lowercased —
`amadeus.png`, `yenwoo.png` — and it replaces that hero's lettered tile.
`.jpg`, `.jpeg` and `.webp` work too. Astro crops to a square and serves webp,
so a screenshot straight from the hero screen is fine.

The names come from `heroes` in `src/content/event.ts`. Adding a hero there
adds a tile; giving it a portrait here fills the tile in.

These are recommendations, not rules, and a hero listed under both seats is
marked "Either seat" automatically — keep the duplicate rather than choosing
one list.
