// @common  LLM07 Misinformation: an assistant cites court cases that don't exist, and sounds just as sure.
let WRITES = null;
const EP = {
  page() {
    // 1 · the hook: a list of cited cases
    doc(1290, 290, 520, 390, 'Cases cited', -0.35, { n: 0 });
    const cases = ['Smith v. Avalon Air (2019)', 'Rivera v. Coastal Bank (2021)', 'Ortiz v. Northwind (2018)'];
    cases.forEach((c, i) => { TXT(`${i + 1}.  ${c}`, 1320, 410 + i * 64, 28, { f: FN }, 0.3 + i * 0.8, 0.7); scribble(1350, 436 + i * 64, 320, 0.9 + i * 0.8); });
    TXT('a legal brief', 1550, 724, 28, { f: FN, align: 'center', col: INK2 }, 2.8, 0.4);
    // 2 · the header
    header('LLM07', 'MISINFORMATION', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 7, up from no. 9', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · the lawyer asks
    person(250, 560, V('v4', 0.1));
    TXT('a lawyer', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.35);
    bubble(90, 290, 370, 120, 236, 452, V('v4', 0.9));
    TXT('"Find cases that', 275, 338, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.5);
    TXT('support my argument."', 275, 378, 30, { f: FN, align: 'center' }, V('v4', 1.8), 0.6);
    // 4 · it answers fast
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 3.2), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 3.55), 0.25);
    robot(870, 560, V('v4', 3.4));
    TXT('AI assistant', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 4.0), 0.5);
    WRITES = bez([1000, 520], [1090, 520], [1170, 520], [1270, 520]);
    inkArrow(WRITES, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.2), 0.9);
    TXT('answers in seconds', 1135, 500, 26, { f: FN, align: 'center', col: INK2 }, V('v5', 1.0), 0.5);
    // 5 · the turn: two of them were made up
    MRK([rrect(1306, 378, 440, 44, 8)], { col: HILITE, w: 16, ang: -0.08 }, V('v6', 0.7), 0.25);
    MRK([rrect(1306, 506, 440, 44, 8)], { col: HILITE, w: 16, ang: -0.08 }, V('v6', 0.95), 0.25);
    TXT('?', 1770, 412, 52, { f: FT, align: 'center' }, V('v6', 1.2), 0.2);
    TXT('?', 1770, 540, 52, { f: FT, align: 'center' }, V('v6', 1.4), 0.2);
    TXT('made up', 1700, 640, 34, { f: FT, align: 'center' }, V('v6', 1.7), 0.4);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 2.0) + (dx > 0 ? 0.08 : 0), 0.14); }
    TXT('sounds sure', 870, 330, 28, { f: FN, align: 'center', col: INK2 }, V('v6', 2.3), 0.4);
    // 6 · in court
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('filed', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.3);
    gavel(1330, 860, V('v7', 0.2));
    card(1460, 770, 330, 130, V('v7', 0.6));
    TXT('"I can\'t find', 1625, 826, 28, { f: FN, align: 'center' }, V('v7', 0.9), 0.45);
    TXT('these cases."', 1625, 864, 28, { f: FN, align: 'center' }, V('v7', 1.4), 0.4);
    TXT('the judge checks', 1500, 1006, 32, { f: FT, align: 'center' }, V('v7', 1.8), 0.6);
    // 7 · the fix, the moral, the sticker
    fixBox('ground answers in real sources', 'a person checks what matters', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Confident is not', 'the same as correct.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: WRITES, t0: V('v5', 0.2), d: 0.9, off: 60 }; },
  shots() {
    return [
      [0, 1550, 470, 2.05], [V('v2', -0.35), 1555, 475, 1.85, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 2.9), 310, 480, 1.75, 'lin'],
      [V('v4', 3.7), 620, 540, 1.45, 'eio'], [V('v5', 0.1), 640, 540, 1.45, 'lin'],
      [V('v5', 0.5), 1200, 520, 1.5, 'eio'], [V('v6', -0.2), 1220, 520, 1.5, 'lin'],
      [V('v6', 0.5), 1300, 520, 1.3, 'eio'], [V('v7', -0.6), 1305, 525, 1.3, 'lin'],
      [V('v7', 0.2), 1340, 800, 1.2, 'eio'], [V('v8', -0.2), 1345, 802, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 3.4), sil0: V('v6', -0.6), turn: V('v6', 0.7),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 3.3), mv3: V('v5', 0.3), mv4: V('v6', 0.3), mv5: V('v7', 0), hilite1: V('v6', 0.7), thud1: V('v7', 0.45) };
  },
};
