// @common  LLM05 Data and Model Poisoning: a planted page in the help bot's library sends you to a fake login page.
let LOOKS = null;
const EP = {
  page() {
    // 1 · the hook: the library, and one page that doesn't belong
    stack(1290, 380, 260, 220, 4, -0.35);
    lines(1320, 440, 200, 3, 34, 0.1);
    const pl = rot([[1470, 300], [1746, 300], [1780, 334], [1780, 600], [1470, 600]], 1625, 450, 0.06);
    dropShadow(pl, 10, 11, 0.9); FILL(pl, 0.6); INK_(pl, { closed: true, w: 3.2, amp: 0.8 }, 0.6, 0.16);
    TXT('Password help', 1500, 360, 32, { f: FT, rot: 0.06 }, 1.0, 0.5);
    TXT('Reset it here:', 1496, 420, 28, { f: FN, rot: 0.06 }, 1.6, 0.4);
    TXT('help-desk-login.example', 1490, 462, 26, { f: FN, rot: 0.06 }, 2.0, 0.6);
    scribble(1490, 520, 220, 2.6); scribble(1486, 552, 160, 2.65);
    TXT("the bot's library", 1440, 690, 28, { f: FN, align: 'center', col: INK2 }, 2.9, 0.5);
    // 2 · the header
    header('LLM05', 'DATA AND MODEL POISONING', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 5', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(110, 300, 330, 110, 236, 452, V('v4', 0.9));
    TXT('"How do I reset', 275, 346, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.5);
    TXT('my password?"', 275, 384, 30, { f: FN, align: 'center' }, V('v4', 1.75), 0.45);
    // 4 · the help bot looks it up
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 2.3), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 2.65), 0.25);
    robot(870, 560, V('v4', 2.5));
    TXT('help bot', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.1), 0.4);
    LOOKS = bez([1000, 520], [1090, 520], [1170, 520], [1260, 520]);
    inkArrow(LOOKS, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.3), 1.0);
    TXT('looks it up', 1130, 500, 28, { f: FN, align: 'center', col: INK2 }, V('v5', 1.2), 0.5);
    // 5 · the turn: the planted page comes up first
    MRK([rot(rrect(1480, 432, 290, 44, 8), 1625, 454, 0.06)], { col: HILITE, w: 16, ang: -0.08 }, V('v6', 0.6), 0.35);
    TXT('planted', 1660, 650, 34, { f: FT, align: 'center' }, V('v6', 1.0), 0.4);
    inkArrow(bez([1660, 622], [1666, 610], [1668, 600], [1664, 586]), { w: 2.6, amp: 0.3, head: 10 }, V('v6', 1.4), 0.08);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 1.6) + (dx > 0 ? 0.08 : 0), 0.14); }
    sparks(870, 360, 30, 52, [-2.4, -1.57, -0.74], V('v6', 1.8), 0.14);
    // 6 · straight to a fake login page
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('sends you', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.3);
    page2(1220, 760, 520, 210, 'help-desk-login.example', 'Sign in', V('v7', 0.1), 0);
    INK_(rrect(1250, 884, 300, 30, 6), { closed: true, w: 2.2, amp: 0.4, passes: 1 }, V('v7', 0.9), 0.06);
    INK_(rrect(1250, 924, 300, 30, 6), { closed: true, w: 2.2, amp: 0.4, passes: 1 }, V('v7', 1.0), 0.06);
    const btn = rrect(1580, 900, 120, 40, 10); FILL(btn, V('v7', 1.1)); MRK([btn], { col: YEL, w: 12 }, V('v7', 1.15), 0.08); INK_(btn, { closed: true, w: 2.6, amp: 0.4 }, V('v7', 1.1), 0.06);
    TXT('a fake login page', 1480, 1012, 32, { f: FT, align: 'center' }, V('v7', 1.4), 0.6);
    // 7 · the fix, the moral, the sticker
    fixBox('check where the data comes from', 'control who can add to it', V('v8', 0.3), V('v9', 0.1));
    const m = moral('An AI is only as good', 'as what it learned.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: LOOKS, t0: V('v5', 0.3), d: 1.0, off: 60 }; },
  shots() {
    return [
      [0, 1520, 470, 2.05], [V('v2', -0.35), 1525, 475, 1.85, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 1.9), 310, 480, 1.75, 'lin'],
      [V('v4', 2.7), 620, 540, 1.45, 'eio'], [V('v5', 0.2), 640, 540, 1.45, 'lin'],
      [V('v5', 0.6), 1200, 520, 1.5, 'eio'], [V('v6', -0.2), 1220, 520, 1.5, 'lin'],
      [V('v6', 0.5), 1450, 500, 1.6, 'eio'], [V('v7', -0.6), 1455, 505, 1.6, 'lin'],
      [V('v7', 0.2), 1290, 790, 1.2, 'eio'], [V('v8', -0.2), 1295, 792, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 2.5), sil0: V('v6', -0.6), turn: V('v6', 0.5),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 2.4), mv3: V('v5', 0.4), mv4: V('v6', 0.3), mv5: V('v7', 0), hilite1: V('v6', 0.6), flick1: V('v7', 0.1) };
  },
};
