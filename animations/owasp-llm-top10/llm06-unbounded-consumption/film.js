// @common  LLM06 Unbounded Consumption: an agent retries a failing tool all night; one request, a huge bill.
let CALLS = null;
const EP = {
  page() {
    // 1 · the hook: the bill
    receipt(1420, 290, 340, 330, -0.35);
    TXT('AI usage, one night', 1590, 346, 28, { f: FT, align: 'center' }, 0.0, 0.5);
    INK_(line(1450, 366, 1730, 366), { w: 2, amp: 0.4, passes: 1, col: INK2 }, 0.5, 0.06);
    TXT('model calls', 1450, 410, 26, { f: FN }, 0.6, 0.3); TXT('48,210', 1730, 410, 26, { f: FN, align: 'right' }, 0.8, 0.3);
    TXT('tool calls', 1450, 446, 26, { f: FN }, 1.0, 0.3); TXT('48,209', 1730, 446, 26, { f: FN, align: 'right' }, 1.2, 0.3);
    TXT('tokens', 1450, 482, 26, { f: FN }, 1.4, 0.25); TXT('2.1 billion', 1730, 482, 26, { f: FN, align: 'right' }, 1.55, 0.35);
    INK_(line(1450, 510, 1730, 510), { w: 2, amp: 0.4, passes: 1, col: INK2, dash: [8, 6] }, 1.9, 0.06);
    MRK([rrect(1440, 524, 300, 56, 10)], { col: HILITE, w: 16, ang: -0.08 }, 2.6, 0.3);
    TXT('TOTAL', 1450, 566, 34, { f: FT }, 2.0, 0.3); TXT('$9,640', 1730, 566, 34, { f: FT, align: 'right' }, 2.3, 0.4);
    TXT('for one request', 1590, 700, 28, { f: FN, align: 'center', col: INK2 }, 3.0, 0.5);
    // 2 · the header
    header('LLM06', 'UNBOUNDED CONSUMPTION', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 6, up from no. 10', V('v2', -0.05), V('v2', 0.2), V('v3', 0.1));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(110, 300, 330, 110, 236, 452, V('v4', 0.9));
    TXT('"Please fix this', 275, 346, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.5);
    TXT('broken report."', 275, 384, 30, { f: FN, align: 'center' }, V('v4', 1.75), 0.45);
    // 4 · the agent calls a tool that fails
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v4', 2.3), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v4', 2.65), 0.25);
    robot(870, 560, V('v4', 2.5));
    TXT('AI agent', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.1), 0.4);
    CALLS = bez([1000, 560], [1060, 560], [1110, 560], [1160, 560]);
    inkArrow(CALLS, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.2), 0.6);
    obj(rrect(1170, 500, 190, 120, 16), V('v5', 0.7), { mk: GRY, d: 0.14 });
    TXT('report tool', 1265, 548, 28, { f: FT, align: 'center' }, V('v5', 0.9), 0.4);
    crossOut(1265, 586, 18, V('v5', 1.5));
    // 5 · the turn: again and again, all night
    inkArrow(ell(1075, 560, 92, 78, -0.2, -TAU + 0.5, 60), { w: 3.2, amp: 0.6, head: 16 }, V('v6', 0.2), 0.6);
    TXT('retry', 1075, 526, 30, { f: FT, align: 'center' }, V('v6', 0.5), 0.3);
    TXT('again, again, again ...', 1110, 690, 28, { f: FN, align: 'center', col: INK2 }, V('v6', 0.9), 0.9);
    moon(600, 300, V('v6', 1.6));
    TXT('all night', 620, 390, 28, { f: FN, align: 'center', col: INK2 }, V('v6', 1.9), 0.4);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 0.9) + (dx > 0 ? 0.08 : 0), 0.14); }
    // 6 · the budget is gone
    fatArrow(990, 830, 1170, V('v7', -0.2), { h: 30, hh: 36, hl: 40 });
    TXT('by morning', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', 0.05), 0.4);
    const bar = rrect(1230, 840, 460, 70, 14); obj(bar, V('v7', 0.2), { mk: null, d: 0.14 });
    MRK([rrect(1236, 846, 26, 58, 10)], { col: YEL, w: 12 }, V('v7', 0.5), 0.08);
    TXT('monthly budget', 1460, 820, 28, { f: FN, align: 'center', col: INK2 }, V('v7', 0.4), 0.4);
    coin(1740, 830, V('v7', 0.7)); coin(1800, 900, V('v7', 0.85)); coin(1860, 820, V('v7', 1.0));
    TXT('used up', 1460, 888, 32, { f: FT, align: 'center' }, V('v7', 1.1), 0.4);
    TXT('one request, a whole budget', 1500, 1006, 32, { f: FT, align: 'center' }, V('v7', 1.5), 0.7);
    // 7 · the fix, the moral, the sticker
    fixBox('limits on calls, time and cost', 'an alert when usage spikes', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Every loop needs', 'a way out.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  shots() {
    return [
      [0, 1590, 470, 2.05], [V('v2', -0.35), 1590, 475, 1.85, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 1.9), 310, 480, 1.75, 'lin'],
      [V('v4', 2.7), 620, 540, 1.45, 'eio'], [V('v5', 0.1), 640, 540, 1.45, 'lin'],
      [V('v5', 0.6), 1080, 540, 1.45, 'eio'], [V('v6', -0.2), 1090, 540, 1.45, 'lin'],
      [V('v6', 0.4), 960, 520, 1.45, 'eio'], [V('v7', -0.6), 965, 522, 1.45, 'lin'],
      [V('v7', 0.2), 1330, 800, 1.2, 'eio'], [V('v8', -0.2), 1335, 802, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v4', 2.5), sil0: V('v6', -0.6), turn: V('v6', 0.2),
      act: V('v7', -0.2), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 2.4), mv3: V('v5', 0.3), mv4: V('v6', 0.1), mv5: V('v7', 0), hilite1: 2.6, thud1: V('v7', 0.7), thud2: V('v7', 0.85), thud3: V('v7', 1.0) };
  },
};
