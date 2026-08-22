/**
 * ─────────────────────────────────────────────────────────────────────────
 *  THE ONE FILE YOU FILL IN.
 *
 *  Everything here is language-neutral: numbers, times, names, IDs. The
 *  translated sentences in src/i18n/locales/*.json wrap around these values,
 *  so changing a number here updates all nine languages at once.
 *
 *  Anything still wrapped in TODO() renders on the page as a loud orange
 *  badge, so nothing ships as a confident-looking invention.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const TODO = (question: string) => `TODO: ${question}`;
export const isTodo = (v: unknown): v is string =>
  typeof v === 'string' && v.startsWith('TODO:');

export const EVENT = {
  alliance: {
    tag: 'LAH',
    /** What the three letters stand for. Shown under the logo in the footer. */
    name: TODO('what does LAH stand for?'),
    /** Kingshot state number, e.g. "1247". */
    state: TODO('which state number?'),
  },

  /** Who to contact in game, and what to send them. */
  contact: {
    inGameName: TODO('which LAH officer should players message in game?'),
  },

  schedule: {
    /**
     * A known occurrence, in UTC. Every other one is this plus a multiple of
     * `everyDays`, and the countdown works forward from it forever.
     *
     * The real rule is "the Saturday after KvK", which a fixed 28-day cycle
     * only tracks while KvK itself stays on four weeks. If KvK ever slips,
     * move this anchor to the next correct Saturday and the countdown
     * re-aligns from there.
     */
    anchor: '2026-08-22T19:00:00Z',
    everyDays: 28,
    /** 24h UTC. Shown as a plain time next to the countdown. */
    launchUtc: '19:00',
    /**
     * How long rallies keep going after launch. Only decides how long the
     * countdown reads "launching now" before it rolls to the next date.
     */
    windowMinutes: 60,
  },

  entry: {
    /** Confirmed: the qualifying bar is a top joiner score of 100 million. */
    minJoinerScore: 100_000_000,
  },

  /**
   * The two rules that decide whether a joiner helps or wastes a slot.
   */
  rules: {
    /**
     * "110k troops, 1-11-98". Read as thousands, since 1k + 11k + 98k is
     * exactly 110k — as percentages the three would sum to 110%.
     * Order assumed infantry / cavalry / archers.
     */
    march: {
      total: 110_000,
      infantry: 1_000,
      cavalry: 11_000,
      archers: 98_000,
    },
    /** Flip to true once the split above is confirmed correct. */
    marchConfirmed: false,
  },

  /**
   * The tier ladder in the hero — the page's centrepiece.
   *
   * `tiers` are the Bear Hunt reward thresholds as they appear in game.
   * `soloBest`  = what a single strong alliance manages on a normal bear.
   * `superBest` = what the combined Super Bear rallies have actually hit.
   *
   * Flip `numbersAreReal` to true once these are your real figures; until
   * then the ladder is labelled as a sample so nobody quotes it as a record.
   */
  ladder: {
    numbersAreReal: false,
    tiers: [
      { label: 'Tier 1', damage: 500_000_000 },
      { label: 'Tier 2', damage: 1_000_000_000 },
      { label: 'Tier 3', damage: 2_000_000_000 },
      { label: 'Tier 4', damage: 3_500_000_000 },
      { label: 'Max', damage: 5_000_000_000 },
    ],
    soloBest: 1_400_000_000,
    superBest: 6_200_000_000,
  },

  /**
   * Event-day timeline. `at` is minutes relative to launch (negative = before)
   * and becomes the "−30 MIN" marker on the page. `shot` names the screenshot
   * that belongs to the step — drop the file at public/shots/<shot>.png.
   *
   * Reorder, add, or delete steps freely; the page renders whatever is here.
   */
  steps: [
    { key: 'gather', at: -30, shot: 'gather' },
    { key: 'heal', at: -20, shot: 'heal' },
    { key: 'stamina', at: -10, shot: 'stamina' },
    { key: 'watch', at: -5, shot: 'watch' },
    { key: 'join', at: 0, shot: 'join' },
    { key: 'again', at: 5, shot: null },
  ],
} as const;

export type Step = (typeof EVENT.steps)[number];
