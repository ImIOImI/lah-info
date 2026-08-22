# Screenshots

Drop files here as `<slot>.png` (`.jpg`, `.jpeg`, `.webp` also work) and the
matching placeholder box on the page is replaced automatically.

| Slot | What to capture |
|---|---|
| `score` | A rally's Damage Point Details, showing joiner scores. **Marked up by `src/components/ScoreBoard.astro`, whose box positions are percentages measured against the current 836x1265 image — re-measure them, and update `anno.caption`, if you replace it.** |
| `gather` | The Super Bear map bookmark beside the alliance hunting trap |
| `watch` | Alliance chat with the rally leader list posted |
| `join` | Rally join screen, join button visible |
| `rally-sorted` | Rally list with no stars set, running soonest first |
| `rally-starred` | The same rallies with one player starred, pinned out of order. **Both captions in `en.json` quote the countdowns in the current images — update `rule2.sorted.cap` and `rule2.starred.cap` if you replace them.** |
| `march` | March setup screen with the three troop counts visible |

Slot names come from `EVENT.steps[].shot` in `src/content/event.ts`. Add a step
there with a new `shot` name and it becomes a new slot.

Astro resizes these and serves webp at build time, so a raw ~1 MB phone
screenshot is fine to drop in as-is.

Phone screenshots straight from the game are ideal — crop out anything you do
not want other alliances reading.
