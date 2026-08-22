# Screenshots

Drop files here as `<slot>.png` (`.jpg`, `.jpeg`, `.webp` also work) and the
matching placeholder box on the page is replaced automatically.

| Slot | What to capture |
|---|---|
| `score` | Bear Hunt results, with your top joiner score visible |
| `gather` | The Super Bear map bookmark beside the alliance hunting trap |
| `heal` | Infirmary with all troops healed |
| `stamina` | Stamina counter and refill options |
| `watch` | Alliance chat with the rally leader list posted |
| `join` | Rally join screen, join button visible |
| `march` | March setup screen with the three troop counts visible |
| `rallylist` | Rally list showing the countdown on each rally and the star in the top corner. **Its caption in `en.json` quotes the exact countdowns in the current image (3:59 / 3:39 / 3:43) — update `rule2.shot` if you replace it.** |

Slot names come from `EVENT.steps[].shot` in `src/content/event.ts`. Add a step
there with a new `shot` name and it becomes a new slot.

Astro resizes these and serves webp at build time, so a raw ~1 MB phone
screenshot is fine to drop in as-is.

Phone screenshots straight from the game are ideal — crop out anything you do
not want other alliances reading.
