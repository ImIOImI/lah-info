/**
 * ─────────────────────────────────────────────────────────────────────────
 *  WHO PLAYS SWORDLAND.
 *
 *  Kept out of event.ts because it is a different kind of fact: event.ts is
 *  the rules, this is the roster, and the roster changes every cycle.
 *
 *   is exactly what the game shows, special characters and all.
 *   is the file stem in src/avatars/ — an ASCII form of the same
 *  name, because a filename cannot carry Cherokee syllabics or Arabic. It
 *  doubles as what a player types to find that person in game.
 *
 *  Pulled from the MightPulse API (/alliances/701/LAH). To refresh a face,
 *  drop a new PNG at src/avatars/<avatar>.png — no code change.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const LEGIONS = [
  {
    n: 1,
    squads: {
      attack: [
        { name: "midgemarine", avatar: 'midgemarine' },
        { name: "JTLomo", avatar: 'jtlomo' },
        { name: "BimBam", avatar: 'bimbam' },
        { name: "Ꭰøɴ Ꮇaz ᴸᴬᴴ", avatar: 'donmazlah' },
        { name: "ßĹÁČĶ ĎĔÁŤĤ", avatar: 'blackdeath' },
        { name: "Ron Swanson", avatar: 'ronswanson' },
        { name: "F4Fibbles", avatar: 'f4fibbles' },
      ],
      jump: [
        { name: "Maximus", avatar: 'maximus' },
        { name: "Ꭰøɴ Ꭺboood ᴸᴬᴴ", avatar: 'donabooodlah' },
        { name: "B 52", avatar: 'b52' },
        { name: "『 DaYı 』", avatar: 'dayi' },
        { name: "ĤUNŤER", avatar: 'hunter' },
        { name: "TroyIsMetal", avatar: 'troyismetal' },
        { name: "روباش", avatar: 'rwbash' },
        { name: "/Aglance\\", avatar: 'aglance' },
      ],
      support: [
        { name: "ALI ᴷˢᴬ", avatar: 'aliksa' },
        { name: "fady 88", avatar: 'fady88' },
        { name: "ox Saleh ox", avatar: 'oxsalehox' },
        { name: "Khalid1318", avatar: 'khalid1318' },
        { name: "V4Vixxen", avatar: 'v4vixxen' },
        { name: "Falcs", avatar: 'falcs' },
        { name: "Ꭰøɴ Ꮇustafa ᴸᴬᴴ", avatar: 'donmustafalah' },
      ],
    },
  },
  {
    n: 2,
    squads: {
      attack: [
        { name: "~Artemis~", avatar: 'artemis' },
        { name: "Gonzo", avatar: 'gonzo' },
        { name: "NNBEAR7806", avatar: 'nnbear7806' },
        { name: "Marcos", avatar: 'marcos' },
        { name: "Explo1891", avatar: 'explo1891' },
        { name: "domino", avatar: 'domino' },
        { name: "Eşref Tek", avatar: 'esreftek' },
      ],
      jump: [
        { name: "Ally", avatar: 'ally' },
        { name: "raF", avatar: 'raf' },
        { name: "LordDan91", avatar: 'lorddan91' },
        { name: "Gust", avatar: 'gust' },
        { name: "Otacon", avatar: 'otacon' },
        { name: "Dante", avatar: 'dante' },
        { name: "Leonidas", avatar: 'leonidas' },
      ],
      support: [
        { name: "Ottolotto", avatar: 'ottolotto' },
        { name: "Turky", avatar: 'turky' },
        { name: "ALP ER TUNGA", avatar: 'alpertunga' },
        { name: "Samela", avatar: 'samela' },
        { name: "Sandro", avatar: 'sandro' },
        { name: "shineguy", avatar: 'shineguy' },
        { name: "Armazone", avatar: 'armazone' },
      ],
    },
  },
] as const;

export type Squad = keyof (typeof LEGIONS)[number]['squads'];
export const SQUAD_ORDER = ['attack', 'jump', 'support'] as const;
