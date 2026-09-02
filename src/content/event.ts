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
    name: 'Last Hope',
    /** Kingshot kingdom number. */
    kingdom: '701',
  },

  /**
   * Who to ask about taking part. R4 is the officer rank in each alliance.
   * LAH hosts Super Bear; DEE and ICE are partner alliances.
   */
  contact: {
    r4Of: ['DEE', 'ICE', 'LAH'],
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
   * Recommended heroes, by seat. These are recommendations like the march
   * split, not rules — nobody is removed for bringing something else.
   *
   * A hero can appear in both lists; they simply show up twice.
   *
   * Portraits are optional: drop src/heroes/<name lowercased>.png and it
   * replaces the lettered tile. Order is the order they appear.
   */
  heroes: {
    leaders: ['Amadeus', 'Petra', 'Rosa', 'Vivian', 'Triton', 'Yang'],
    joiners: ['Chenko', 'Yeonwoo', 'Amane', 'Margot', 'Vivian'],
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
    { key: 'join', at: 0, shot: null, link: 'waves' },
  ],
  /**
   * ─── Swordland Showdown ───────────────────────────────────────────────
   *
   * A different event from Super Bear: alliance-vs-alliance, on its own map,
   * one hour long. Deliberately generalised — this describes the shape of a
   * Legion and what each group does, not who is in it. No player names.
   *
   * Sourced from public guides. Anything the guides do not agree on, or do
   * not state at all, is a TODO() so it shows as a badge instead of shipping
   * as a confident invention.
   */
  swordland: {
    /** Only the strongest N alliances by power may register at all. */
    topAlliances: 20,

    /**
     * A Legion is the unit that takes the field. An alliance may register
     * two; alliance rewards follow Legion 1's result, so Legion 1 takes the
     * stronger accounts. Personal rewards follow personal Relic Point rank
     * in both, which is why a seat in Legion 2 is still worth taking.
     */
    legion: {
      perAlliance: 2,
      mains: 30,
      subs: 10,
      /** Unclaimed main slots open to substitutes this far into the match. */
      subsAfterMinutes: 3,
    },

    matchMinutes: 60,

    /**
     * Joining does not mean you can act. The map is locked for the opening
     * few minutes — you are on the field and can do nothing with it. The
     * window is not dead time: it is when the garrison sends its marches out
     * so the attackers go into the first captures already reinforced.
     *
     * Note this is the same window in which unclaimed main slots open to the
     * substitutes (legion.subsAfterMinutes), so the roster being reinforced
     * is not final until it closes.
     */
    opening: {
      lockMinutes: 3,
      /**
       * How many attackers each garrison player reinforces. Only one march
       * can go to any one player, so this is a count of PEOPLE, not marches
       * stacked on a single attacker.
       */
      reinforceAttackers: 2,
    },
    /** The event runs on this cycle. Guides agree on a fortnight, Sundays. */
    everyDays: 14,

    /**
     * The three groups, each roughly a third of the 30. Sizes are a shape,
     * not a rule — a Legion short on heavy accounts runs a smaller attack
     * group and a larger support one.
     */
    teams: [
      { key: 'attack', size: 10 },
      { key: 'jump', size: 10 },
      { key: 'support', size: 10 },
    ],

    /** Minutes. The heal cooldown is what forces the attack/support swap. */
    cooldowns: {
      /** Leaving mid-battle costs this long, but fully heals your troops. */
      heal: 12,
      teleport: 10,
      /** Holding the Royal Stables halves it. This is the halved figure. */
      teleportWithStables: 5,
    },

    /**
     * Relic Points per 10,000 enemy power defeated. Attacking pays about
     * twice what defending pays, which is the whole argument for spending
     * troops forward instead of sitting on a building.
     */
    payout: {
      attack: 80,
      defend: 40,
    },

    /**
     * When a building flips, this share of the alliance points banked on it
     * is still sitting there to be taken. The rest was already credited.
     */
    stealPercent: 50,

    /**
     * The three phases, by what unlocks. The clock markers are NOT documented
     * anywhere reliable — read them off a live match and replace the TODO()s.
     * Phase 1 is the only one known to start at the opening whistle.
     */
    phases: [
      { key: 'one', at: 0 },
      { key: 'two', at: 15 },
      { key: 'three', at: TODO('How many minutes in does each Undercellar wave arrive?') },
    ],

    /**
     * Every building on the map and what it pays, in Relic Points.
     *
     * `first` is the one-time First Control bonus for being first to fully
     * occupy it; `perMin` is the ongoing rate while you hold it. Alliance and
     * personal points are tracked separately and both are paid at once.
     *
     * `count` is how many of that building are on the map — it matters:
     * two Sanctums out-earn the single Swordshrine, which the page works out
     * from these numbers rather than asserting.
     *
     * `opensAtPhase` is which phase puts it on the board. `bonus` names a
     * standing effect while held; the text lives in bonus.<key>.
     *
     * Ordered by alliance first-capture value, richest first.
     */
    buildings: [
      { key: 'swordshrine', count: 1, opensAtPhase: 2,
        alliance: { first: 9000, perMin: 1800 },
        personal: { first: 4500, perMin: 900 }, bonus: null },
      { key: 'sanctum', count: 2, opensAtPhase: 1,
        alliance: { first: 6000, perMin: 1200 },
        personal: { first: 3000, perMin: 600 }, bonus: null },
      { key: 'abbey', count: 4, opensAtPhase: 1,
        alliance: { first: 3000, perMin: 600 },
        personal: { first: 1500, perMin: 300 }, bonus: null },
      { key: 'belltower', count: 1, opensAtPhase: 1,
        alliance: { first: 1200, perMin: 240 },
        personal: { first: 600, perMin: 120 }, bonus: 'capture' },
      { key: 'stables', count: 1, opensAtPhase: 1,
        alliance: { first: 1200, perMin: 240 },
        personal: { first: 600, perMin: 120 }, bonus: 'teleport' },
      { key: 'reformation', count: 1, opensAtPhase: 2,
        alliance: { first: 1200, perMin: 240 },
        personal: { first: 600, perMin: 120 }, bonus: 'damage' },
      { key: 'mercenary', count: 1, opensAtPhase: 2,
        alliance: { first: 1200, perMin: 240 },
        personal: { first: 600, perMin: 120 }, bonus: 'weaken' },
    ],

    /** Undercellars arrive in waves, not at random. */
    undercellarWaves: 2,

    /**
     * "Game on": the order things happen the moment the opening lock lifts.
     * Each key has go.<key>.title / .body.
     */
    openingSequence: ['teleport', 'insurance', 'take', 'garrison', 'move'],

    /** Backup rallies each jumper and garrison player starts at game on. */
    backupRallies: 2,

    /**
     * Once the first captures are banked, the rest of the match is this loop,
     * run over and over. Each key has cyc.<key>.title / .body.
     */
    targetCycle: ['wait', 'mark', 'jump', 'rally', 'grab'],

    /** Length of the rally an attacker calls on a marked target, in minutes. */
    targetRallyMinutes: 1,

    /**
     * The text an R4 puts on the bookmark. It is typed into the game in
     * English and everyone looks for that exact word, so it lives here as a
     * value rather than inside a sentence a translator would translate.
     */
    targetMark: 'target',

    /** Minutes left on the clock when the Swordshrine push commits. */
    shrinePushFromEnd: 10,

    /**
     * What we go for the moment the clock starts. The Stables pay for
     * themselves by halving every teleport that follows; the Sanctums are the
     * steady point flow the lead is built on. Abbeys and the Belltower get
     * picked up around these, not instead of them.
     *
     * The Hall of Reformation is a phase-two building — see phases below.
     */
    openTargets: ['stables', 'sanctums'],
  },

} as const;

export type Step = (typeof EVENT.steps)[number];
