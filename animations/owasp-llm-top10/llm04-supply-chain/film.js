// @common  LLM04 Supply Chain: generated code imports a package name the AI made up; an attacker published that name first.
let IMPORTS = null;
const EP = {
  page() {
    // 1 · the hook: a brand-new package
    parcel(1470, 470, 'fast-json-helper', -0.35);
    const tg = rrect(1380, 300, 230, 44, 8); FILL(tg, 0.9); MRK([tg], { col: YEL, w: 12 }, 0.95, 0.08); INK_(tg, { closed: true, w: 2.6, amp: 0.4 }, 0.9, 0.08);
    TXT('new: 1 day old', 1495, 331, 26, { f: FN, align: 'center' }, 1.05, 0.5);
    INK_(line(1495, 344, 1490, 372), { w: 2.4, amp: 0.3, passes: 1 }, 1.0, 0.04);
    TXT('a package from a public registry', 1470, 640, 26, { f: FN, align: 'center', col: INK2 }, 2.2, 0.7);
    // 2 · the header
    header('LLM04', 'SUPPLY CHAIN', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 4', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(100, 300, 350, 110, 236, 452, V('v4', 0.9));
    TXT('"Write me a script', 275, 346, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.55);
    TXT('to clean this data."', 275, 384, 30, { f: FN, align: 'center' }, V('v4', 1.8), 0.5);
    // 4 · the assistant writes an import for a name it invented
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 2.4), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 2.75), 0.25);
    robot(870, 560, V('v4', 2.6));
    TXT('AI assistant', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.2), 0.5);
    IMPORTS = bez([1000, 520], [1090, 520], [1170, 515], [1290, 500]);
    inkArrow(IMPORTS, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.4), 1.0);
    TXT('import fast_json_helper', 1140, 480, 24, { f: FN, align: 'center', col: INK2 }, V('v5', 1.2), 0.7);
    TXT('(a made-up name)', 1140, 566, 24, { f: FN, align: 'center', col: INK2 }, V('v5', 2.4), 0.5);
    // 5 · the turn: the stranger who published it, and what's inside
    stranger(1790, 560, V('v6', 0.3));
    inkArrow(bez([1720, 500], [1690, 470], [1660, 460], [1630, 456]), { w: 3, amp: 0.6, head: 14 }, V('v6', 1.1), 0.25);
    TXT('published it first', 1790, 700, 28, { f: FT, align: 'center' }, V('v6', 1.4), 0.6);
    bug(1392, 420, 0.65, V('v6', 2.0));
    MRK([rrect(1360, 420, 220, 120, 12)], { col: HILITE, w: 16, ang: -0.08 }, V('v6', 1.9), 0.3);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 2.1) + (dx > 0 ? 0.08 : 0), 0.14); }
    // 6 · their code on your machine
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('installs', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.3);
    laptop(1380, 880, V('v7', 0.1));
    bug(1380, 810, 0.8, V('v7', 0.6));
    sparks(1380, 810, 40, 60, [-2.6, -1.57, -0.5], V('v7', 0.8), 0.12);
    TXT('their code, on your machine', 1500, 1006, 32, { f: FT, align: 'center' }, V('v7', 1.0), 0.7);
    // 7 · the fix, the moral, the sticker
    fixBox('check every package and model', 'pin versions, list what you use', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Know where every part', 'came from.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: IMPORTS, t0: V('v5', 0.4), d: 1.0, off: 40 }; },
  shots() {
    return [
      [0, 1480, 470, 2.2], [V('v2', -0.35), 1485, 475, 1.95, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 2.0), 310, 480, 1.75, 'lin'],
      [V('v4', 2.8), 620, 540, 1.45, 'eio'], [V('v5', 0.3), 640, 540, 1.45, 'lin'],
      [V('v5', 0.8), 1150, 520, 1.5, 'eio'], [V('v6', -0.2), 1170, 520, 1.5, 'lin'],
      [V('v6', 0.7), 1560, 520, 1.55, 'eio'], [V('v7', -0.6), 1560, 525, 1.55, 'lin'],
      [V('v7', 0.2), 1290, 780, 1.2, 'eio'], [V('v8', -0.2), 1295, 782, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 2.6), sil0: V('v6', -0.6), turn: V('v6', 0.3),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 2.4), mv3: V('v5', 0.5), mv4: V('v6', 0.4), mv5: V('v7', 0), hilite1: V('v6', 1.9), thud1: V('v7', 0.1) };
  },
};
