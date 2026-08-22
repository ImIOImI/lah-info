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
     * The 110,000 total is the hard rule — the cap on what anyone marches.
     * The three-way split under it is a recommendation, not enforced: it is
     * the shape that scores best, and players short on archers make the
     * difference up in cavalry.
     */
    march: {
      total: 110_000,
      infantry: 1_000,
      cavalry: 11_000,
      archers: 98_000,
    },
    /** Questions answered under Rule 1. Add a key plus faq.<key>.q / .a. */
    faq: ['archers'],
  },

  /**
   * Rallies launch in waves. The hunting trap sits on the map as a diamond
   * with a point at the north; its four sides are the edges between those
   * points. Player cities crowd each side, and the side you are on carries
   * the time you start.
   *
   * `sides` runs clockwise from the north point: NE, SE, SW, NW.
   *
   * The times are read off the bookmarks in the map screenshot, matched to
   * sides by where each label sits. Correct any that are wrong — the diagram
   * and the wave order both follow this list.
   *
   * The clock counts DOWN from 30:00, so the wave order is these times
   * sorted highest first. That is derived, not written down twice.
   */
  waves: {
    clockFrom: '30:00',
    sides: [
      { dir: 'ne', time: '28:30' },
      { dir: 'se', time: '28:00' },
      { dir: 'sw', time: '30:00' },
      { dir: 'nw', time: '29:00' },
    ],
  },

  /**
   * Event-day timeline. `at` is minutes relative to launch (negative = before)
   * and becomes the time marker on the page. Use a pair for a window, e.g.
   * [-120, -60] renders as "1-2 hours before". `shot` names the screenshot
   * that belongs to the step — drop the file at src/shots/<shot>.png.
   * `link` points a step back at a section, with the label in
   * step.<key>.link.
   *
   * Reorder, add, or delete steps freely; the page renders whatever is here.
   */
  steps: [
    { key: 'gather', at: [-120, -60], shot: 'gather' },
    { key: 'watch', at: -5, shot: 'watch' },
    { key: 'join', at: 0, shot: 'join', link: 'waves' },
    { key: 'again', at: 5, shot: null },
  ],
} as const;

export type Step = (typeof EVENT.steps)[number];
