// @common  LLM09 Vector and Embedding Weaknesses: two companies share one search index; your question lands next to their contract.
let SEARCH = null;
const EP = {
  page() {
    // 1 · the hook: another company's contract
    doc(1540, 250, 320, 210, 'Acme contract', -0.35, { n: 0, ts: 28 });
    TXT('price: $4.10 a unit', 1562, 352, 24, { f: FN }, 0.4, 0.6);
    TXT('discount: 38%', 1562, 390, 24, { f: FN }, 1.1, 0.45);
    const st = rot(rrect(1650, 404, 190, 40, 8), 1745, 424, -0.06); FILL(st, 1.7); MRK([st], { col: YEL, w: 12 }, 1.75, 0.1); INK_(st, { closed: true, w: 2.6, amp: 0.5 }, 1.7, 0.08);
    TXT('CONFIDENTIAL', 1745, 433, 22, { f: FT, align: 'center' }, 1.85, 0.4);
    // the shared index: everyone's documents stored as points by meaning
    const P = cloud(1520, 590, 210, 84, 22, 2.4, 3);
    this.acme = P.filter((_, i) => i % 2 === 0);
    this.acme.forEach((p, i) => MRK([ell(p[0], p[1], 9, 9, 0, TAU, 14)], { col: YEL, w: 8 }, 2.9 + i * 0.03, 0.04));
    TXT('one shared index', 1520, 738, 28, { f: FN, align: 'center', col: INK2 }, 3.2, 0.5);
    dot(1300, 300, 3.4); TXT('Acme', 1318, 308, 24, { f: FN }, 3.45, 0.2);
    dot(1300, 340, 3.6, null); TXT('your company', 1318, 348, 24, { f: FN }, 3.65, 0.4);
    // 2 · the header
    header('LLM09', 'VECTOR AND EMBEDDING WEAKNESSES', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 9', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(100, 290, 350, 120, 236, 452, V('v4', 0.9));
    TXT('"What discount', 275, 338, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.45);
    TXT('should we ask for?"', 275, 378, 30, { f: FN, align: 'center' }, V('v4', 1.7), 0.5);
    // 4 · the shared search
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 2.3), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 2.65), 0.25);
    robot(870, 560, V('v4', 2.5));
    TXT('AI search', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.1), 0.4);
    SEARCH = bez([1000, 580], [1100, 580], [1180, 584], [1270, 590]);
    inkArrow(SEARCH, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.3), 0.8);
    TXT('looks for the closest', 1135, 640, 24, { f: FN, align: 'center', col: INK2 }, V('v5', 1.1), 0.6);
    // 5 · the turn: your question lands next to their contract
    const a = this.acme.reduce((b, p) => Math.hypot(p[0] - 1600, p[1] - 590) < Math.hypot(b[0] - 1600, b[1] - 590) ? p : b), qx = a[0] + 30, qy = a[1] - 22;
    const q = ell(qx, qy, 16, 16, 0, TAU, 5, -Math.PI / 2);   // a little pentagon = your question
    FILL(q, V('v6', 0.4)); MRK([q], { col: INKM(0.85), w: 10, edge: false, op: 'source-over' }, V('v6', 0.45), 0.06); INK_(q, { closed: true, w: 2.6, amp: 0.2 }, V('v6', 0.4), 0.06);
    TXT('your question', qx + 60, 712, 26, { f: FN, align: 'center' }, V('v6', 0.7), 0.4);
    inkArrow(bez([qx + 50, 688], [qx + 40, 670], [qx + 20, 650], [qx + 4, qy + 22]), { w: 2.4, amp: 0.3, head: 10 }, V('v6', 0.9), 0.1);
    MRK([ell(a[0], a[1], 40, 34, 0, TAU, 30)], { col: HILITE, w: 14 }, V('v6', 1.1), 0.25);
    INK_(line(qx - 8, qy + 8, a[0] + 6, a[1] - 4), { w: 2.6, amp: 0.2, passes: 1, dash: [6, 5] }, V('v6', 1.3), 0.08);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 1.8) + (dx > 0 ? 0.08 : 0), 0.14); }
    // 6 · their prices in your answer
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('answers', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.3);
    card(1210, 790, 560, 130, V('v7', 0.2));
    TXT('"Acme pays $4.10 a unit,', 1490, 844, 28, { f: FN, align: 'center' }, V('v7', 0.5), 0.6);
    TXT('with 38% off."', 1490, 884, 28, { f: FN, align: 'center' }, V('v7', 1.15), 0.4);
    TXT('their prices, in your answer', 1490, 1004, 32, { f: FT, align: 'center' }, V('v7', 1.7), 0.7);
    // 7 · the fix, the moral, the sticker
    fixBox("each customer's data on its own", 'filter results by who is asking', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Close in meaning is not', 'permission to see.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: SEARCH, t0: V('v5', 0.3), d: 0.8, off: 60 }; },
  shots() {
    return [
      [0, 1640, 400, 2.25], [V('v2', -1.6), 1640, 410, 2.1, 'lin'], [V('v2', -0.35), 1560, 520, 1.85, 'eio'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 1.9), 310, 480, 1.75, 'lin'],
      [V('v4', 2.7), 620, 540, 1.45, 'eio'], [V('v5', 0.2), 640, 540, 1.45, 'lin'],
      [V('v5', 0.6), 1200, 560, 1.5, 'eio'], [V('v6', -0.2), 1220, 560, 1.5, 'lin'],
      [V('v6', 0.4), 1480, 560, 1.7, 'eio'], [V('v7', -0.6), 1485, 565, 1.7, 'lin'],
      [V('v7', 0.2), 1300, 800, 1.2, 'eio'], [V('v8', -0.2), 1305, 802, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 2.5), sil0: V('v6', -0.6), turn: V('v6', 0.4),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv0: V('v2', -1.6), mv1: V('v4', -0.2), mv2: V('v4', 2.4), mv3: V('v5', 0.4), mv4: V('v6', 0.2), mv5: V('v7', 0), hilite1: V('v6', 1.1), flick1: V('v7', 0.2) };
  },
};
