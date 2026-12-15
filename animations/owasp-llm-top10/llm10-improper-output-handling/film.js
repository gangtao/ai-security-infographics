// @common  LLM10 Improper Output Handling: an app runs the SQL its AI writes, unchecked; a tricky question becomes a delete.
let WRITES = null;
const EP = {
  page() {
    // 1 · the hook: a command the AI wrote
    const cw = rrect(1290, 300, 540, 330, 16); dropShadow(cw, 10, 11, 0.0); FILL(cw, -0.35); INK_(cw, { closed: true, w: 3.2, amp: 1 }, -0.35, 0.2);
    INK_([[1290, 352], [1830, 352]], { w: 2.6, amp: 0.6 }, -0.2, 0.06);
    MRK([rrect(1294, 304, 532, 46, 12)], { col: GRY, w: 12, edge: false }, -0.15, 0.06);
    TXT('query.sql', 1320, 338, 24, { f: FN, col: INK2 }, -0.1, 0.3);
    TXT('-- written by the AI', 1320, 410, 26, { f: FN, col: INK2 }, 0.3, 0.6);
    TXT('DELETE FROM', 1320, 480, 44, { f: FT }, 1.0, 0.6);
    TXT('customers;', 1320, 536, 44, { f: FT }, 1.7, 0.5);
    TXT('run as-is', 1560, 596, 28, { f: FN, col: INK2 }, 3.2, 0.4);
    MRK([rrect(1306, 438, 360, 116, 12)], { col: HILITE, w: 18, ang: -0.08, gap: 0.55 }, 2.6, 0.4);
    // 2 · the header
    header('LLM10', 'IMPROPER OUTPUT HANDLING', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 10, down from no. 5', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · a user asks the app
    person(250, 560, V('v4', 0.1));
    TXT('a user', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.3);
    bubble(100, 290, 350, 120, 236, 452, V('v4', 0.9));
    TXT('"Show last week\'s', 275, 338, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.5);
    TXT('orders."', 275, 378, 30, { f: FN, align: 'center' }, V('v4', 1.75), 0.3);
    // 4 · the app's AI writes a query, the app runs it
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 2.4), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 2.75), 0.25);
    robot(870, 560, V('v4', 2.6));
    TXT("the app's AI", 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.2), 0.5);
    WRITES = bez([1000, 520], [1090, 520], [1170, 520], [1270, 520]);
    inkArrow(WRITES, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.1), 0.9);
    TXT('writes SQL', 1135, 500, 28, { f: FN, align: 'center', col: INK2 }, V('v5', 0.9), 0.4);
    // 5 · the turn: a tricky question
    const tq = rrect(330, 600, 340, 90, 14); FILL(tq, V('v6', 0.3)); MRK([tq], { col: YEL, w: 14 }, V('v6', 0.35), 0.12); INK_(tq, { closed: true, w: 3, amp: 0.8 }, V('v6', 0.3), 0.12);
    TXT('"... then clear out', 500, 638, 28, { f: FN, align: 'center' }, V('v6', 0.5), 0.5);
    TXT('all the customers."', 500, 674, 28, { f: FN, align: 'center' }, V('v6', 1.05), 0.5);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 1.8) + (dx > 0 ? 0.08 : 0), 0.14); }
    sparks(870, 360, 30, 52, [-2.4, -1.57, -0.74], V('v6', 2.0), 0.14);
    // 6 · the table is gone
    fatArrow(990, 830, 1170, V('v7', -0.3), { h: 30, hh: 36, hl: 40 });
    TXT('runs it', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', -0.05), 0.3);
    database(1350, 880, V('v7', 0.0));
    TXT('customers', 1350, 896, 28, { f: FT, align: 'center' }, V('v7', 0.35), 0.4);
    crossOut(1350, 880, 70, V('v7', 0.9));
    TXT('0 rows left', 1620, 880, 34, { f: FT, align: 'center' }, V('v7', 1.1), 0.5);
    TXT('no check in between', 1500, 1010, 32, { f: FT, align: 'center' }, V('v7', 1.6), 0.6);
    // 7 · the fix, the moral, the sticker
    fixBox('treat AI output as untrusted', 'check, limit, run in a sandbox', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Read it', 'before you run it.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: WRITES, t0: V('v5', 0.1), d: 0.9, off: 60 }; },
  shots() {
    return [
      [0, 1560, 470, 2.1], [V('v2', -0.35), 1565, 475, 1.9, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 2.0), 310, 480, 1.75, 'lin'],
      [V('v4', 2.8), 620, 540, 1.45, 'eio'], [V('v5', 0.0), 640, 540, 1.45, 'lin'],
      [V('v5', 0.4), 1200, 520, 1.5, 'eio'], [V('v6', -0.4), 1220, 520, 1.5, 'lin'],
      [V('v6', 0.2), 560, 560, 1.4, 'eio'], [V('v7', -0.7), 570, 565, 1.4, 'lin'],
      [V('v7', 0.2), 1330, 800, 1.2, 'eio'], [V('v8', -0.2), 1335, 802, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 2.6), sil0: V('v6', -0.6), turn: V('v6', 0.3),
      act: V('v7', -0.3), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 2.5), mv3: V('v5', 0.2), mv4: V('v6', 0), mv5: V('v7', 0), hilite1: 2.6, thud1: V('v7', 0.9) };
  },
};
