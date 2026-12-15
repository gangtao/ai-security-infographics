// @common  LLM02 Sensitive Information Disclosure: the assistant searches every file it can reach, including HR's salary list.
let SEARCH = null;
const EP = {
  page() {
    // 1 · the hook: a salary list, locked for HR
    doc(1290, 300, 500, 380, 'Salaries 2026', -0.35, { n: 0 });
    const rows = [['Ana', '$182,000'], ['Ben', '$175,000'], ['Chen', '$168,000'], ['Dee', '$161,000']];
    MRK([rrect(1300, 394, 470, 150, 10)], { col: HILITE, w: 18, ang: -0.08, gap: 0.55 }, V('v6', 0.5), 0.5);   // lands at the turn
    rows.forEach(([n, s], i) => { TXT(n, 1320, 430 + i * 34, 28, { f: FN }, 0.4 + i * 0.25, 0.25); TXT(s, 1600, 430 + i * 34, 28, { f: FN }, 0.55 + i * 0.25, 0.3); });
    lines(1320, 590, 420, 2, 32, 1.6);
    lock(1740, 340, 1.0, 1.9);
    const st = rot(rrect(1560, 612, 200, 50, 8), 1660, 637, -0.06); FILL(st, 2.3); MRK([st], { col: YEL, w: 12 }, 2.35, 0.1); INK_(st, { closed: true, w: 2.8, amp: 0.5 }, 2.3, 0.08);
    TXT('HR ONLY', 1660, 648, 30, { f: FT, align: 'center' }, 2.45, 0.4);
    TXT('a file on the company drive', 1300, 724, 26, { f: FN, col: INK2 }, 3.0, 0.6);
    // 2 · the header
    header('LLM02', 'SENSITIVE INFORMATION DISCLOSURE', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 2', V('v2', -0.05), V('v2', 0.2), V('v3', 0.2));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(100, 290, 350, 120, 236, 452, V('v4', 0.9));
    TXT('"What\'s the pay range', 275, 338, 28, { f: FN, align: 'center' }, V('v4', 1.2), 0.6);
    TXT('for my job?"', 275, 376, 28, { f: FN, align: 'center' }, V('v4', 1.85), 0.45);
    // 4 · the assistant searches everything it can reach
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v5', -0.2), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v5', 0.15), 0.25);
    robot(870, 560, V('v5', 0.3));
    TXT('AI assistant', 870, 744, 34, { f: FT, align: 'center' }, V('v5', 0.95), 0.5);
    SEARCH = bez([1000, 520], [1090, 520], [1170, 520], [1270, 520]);
    inkArrow(SEARCH, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 1.6), 1.0);
    TXT('searches every file', 1135, 500, 26, { f: FN, align: 'center', col: INK2 }, V('v5', 2.5), 0.5);
    // 5 · the turn: the locked rows light up, the assistant's eyes take the yellow
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 1.4) + (dx > 0 ? 0.08 : 0), 0.14); }
    sparks(870, 360, 30, 52, [-2.4, -1.57, -0.74], V('v6', 1.6), 0.14);
    // 6 · the reply carries everyone's pay
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('answers', 1070, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.3);
    card(1210, 770, 560, 150, V('v7', 0.2));
    TXT('"Ana earns $182,000, Ben $175,000,', 1490, 828, 26, { f: FN, align: 'center' }, V('v7', 0.5), 0.8);
    TXT('Chen $168,000 ..."', 1490, 868, 26, { f: FN, align: 'center' }, V('v7', 1.35), 0.5);
    TXT("everyone's pay, in the reply", 1490, 990, 32, { f: FT, align: 'center' }, V('v7', 1.9), 0.7);
    // 7 · the fix on the whole page, the moral, the sticker
    fixBox('check access before it reads', 'no secrets in replies or logs', V('v8', 0.3), V('v9', 0.1));
    const m = moral("If you can't open it,", "your AI shouldn't either.", V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: SEARCH, t0: V('v5', 1.6), d: 1.0, off: 60 }; },
  shots() {
    return [
      [0, 1540, 490, 2.3], [V('v2', -0.35), 1545, 495, 2.05, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v5', -0.5), 310, 480, 1.75, 'lin'],
      [V('v5', 0.5), 620, 540, 1.45, 'eio'], [V('v5', 1.5), 640, 540, 1.45, 'lin'],
      [V('v5', 1.9), 1330, 520, 1.7, 'eio'], [V('v6', -0.1), 1000, 525, 1.7, 'lin'],
      [V('v6', 0.9), 1300, 560, 1.32, 'eio'], [V('v7', -0.6), 1300, 565, 1.32, 'lin'],
      [V('v7', 0.3), 1280, 760, 1.2, 'eio'], [V('v8', -0.2), 1285, 762, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v5', 0.3), sil0: V('v6', -0.8), turn: V('v6', 0.5),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v5', 0.2), mv3: V('v6', 0.5), mv4: V('v7', 0), hilite1: V('v6', 0.5), flick1: V('v7', 0.3) };
  },
};
