# Screenshots

Drop files here as `<slot>.png` (`.jpg`, `.jpeg`, `.webp` also work) and the
matching placeholder box on the page is replaced automatically.

| Slot | What to capture |
|---|---|
| `score` | Bear Hunt results, with your top joiner score visible |
| `gather` | Map view showing the bear and gathered troops |
| `heal` | Infirmary with all troops healed |
| `stamina` | Stamina counter and refill options |
| `watch` | Alliance chat with the rally leader list posted |
| `join` | Rally join screen, join button visible |
| `march` | March setup screen with the three troop counts visible |
| `rallylist` | Rally list showing the countdown on each rally and the star in the top corner |

Slot names come from `EVENT.steps[].shot` in `src/content/event.ts`. Add a step
there with a new `shot` name and it becomes a new slot.

Phone screenshots straight from the game are ideal — crop out anything you do
not want other alliances reading.
