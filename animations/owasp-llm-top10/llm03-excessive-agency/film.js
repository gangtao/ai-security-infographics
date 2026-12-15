// @common  LLM03 Excessive Agency: an inbox helper holds every key, uses the one it never needed (delete).
let USES = null;
const EP = {
  page() {
    // 1 · the hook: a key ring with every key
    const RX = 1540, RY = 300, R = 66;
    INK_(ell(RX, RY, R, R, 0, TAU, 60), { closed: true, w: 4.4, amp: 0.6 }, -0.35, 0.25);
    INK_(line(RX, RY - R, RX, RY - R - 40), { w: 3.4, amp: 0.3 }, -0.1, 0.06);
    INK_(ell(RX, RY - R - 54, 14, 14, 0, TAU, 20), { closed: true, w: 3, amp: 0.3, passes: 1 }, -0.05, 0.06);
    const names = ['read', 'sort', 'send', 'delete', 'pay', 'admin'], angs = [0.25, 0.72, 1.19, 1.66, 2.13, 2.6];
    this.del = null;
    names.forEach((n, i) => {
      const a = angs[i], hx = RX + Math.cos(a) * (R + 44), hy = RY + Math.sin(a) * (R + 44), t = 0.25 + i * 0.32;
      INK_(line(RX + Math.cos(a) * R, RY + Math.sin(a) * R, RX + Math.cos(a) * (R + 24), RY + Math.sin(a) * (R + 24)), { w: 3, amp: 0.3, passes: 1 }, t - 0.05, 0.04);
      key(hx, hy, a, t);
      const lx = RX + Math.cos(a) * (R + 200), ly = RY + Math.sin(a) * (R + 180) + 10;
      TXT(n, lx, ly, 30, { f: FN, align: 'center' }, t + 0.15, 0.3);
      if (n === 'delete') this.del = [hx, hy, a, lx, ly];
    });
    TXT('the keys it was given', RX, 640, 28, { f: FN, align: 'center', col: INK2 }, 2.6, 0.6);
    // 2 · the header
    header('LLM03', 'EXCESSIVE AGENCY', 'OWASP Top 10 for LLM Applications 2026  ·  risk no. 3, up from no. 6', V('v2', -0.05), V('v2', 0.2), V('v3', 0.2));
    // 3 · you ask
    person(250, 560, V('v4', 0.1));
    TXT('you', 250, 690, 34, { f: FT, align: 'center' }, V('v4', 0.65), 0.25);
    bubble(110, 300, 330, 110, 236, 452, V('v4', 0.9));
    TXT('"Please tidy up', 275, 346, 30, { f: FN, align: 'center' }, V('v4', 1.2), 0.55);
    TXT('my inbox."', 275, 384, 30, { f: FN, align: 'center' }, V('v4', 1.8), 0.4);
    // 4 · the assistant only needs two keys
    inkArrow(bez([340, 560], [460, 540], [580, 540], [700, 556]), { w: 3.2, amp: 0.8, head: 16 }, V('v5', -0.4), 0.3);
    TXT('asks', 520, 520, 30, { f: FN, align: 'center', col: INK2 }, V('v5', -0.05), 0.25);
    robot(870, 560, V('v4', 2.4));
    TXT('AI assistant', 870, 744, 34, { f: FT, align: 'center' }, V('v4', 3.0), 0.5);
    USES = bez([1000, 520], [1120, 510], [1250, 400], [1400, 300]);
    inkArrow(USES, { w: 3.2, amp: 0.8, head: 16 }, V('v5', 0.2), 1.0);
    TXT('needs only: read, sort', 1130, 560, 28, { f: FN, align: 'center', col: INK2 }, V('v5', 1.1), 0.7);
    // 5 · the turn: the delete key lights up
    const [hx, hy, a, lx, ly] = this.del;
    MRK([rot(ell(hx, hy, 24, 24, 0, TAU, 30), hx, hy, 0)], { col: YEL, w: 12 }, V('v6', 1.0), 0.15);
    MRK([rrect(lx - 56, ly - 34, 112, 46, 10)], { col: HILITE, w: 16, ang: -0.08 }, V('v6', 1.05), 0.3);
    for (const dx of [-30, 30]) { const e = ell(870 + dx, 472, 15, 17, 0, TAU, 24); MRK([e], { col: YEL, w: 9 }, V('v6', 1.4) + (dx > 0 ? 0.08 : 0), 0.14); }
    sparks(870, 360, 30, 52, [-2.4, -1.57, -0.74], V('v6', 1.6), 0.14);
    // 6 · a year of email into the bin
    fatArrow(990, 830, 1170, V('v7', -0.3), { h: 30, hh: 36, hl: 40 });
    TXT('deletes', 1080, 800, 30, { f: FT, align: 'center' }, V('v7', -0.05), 0.3);
    trashCan(1480, 885, V('v7', 0.0));
    [[1310, 810, -0.4], [1370, 760, 0.3], [1440, 728, -0.15], [1545, 722, 0.25], [1625, 768, -0.3]].forEach(([x, y, r], i) => mail(x, y, r, V('v7', 0.35 + i * 0.12)));
    [[1340, 838, 1400, 850], [1400, 790, 1440, 805], [1570, 750, 1530, 790]].forEach(([x1, y1, x2, y2], i) => INK_(line(x1, y1, x2, y2), { w: 2.2, amp: 0.2, passes: 1, col: INK2 }, V('v7', 0.5 + i * 0.12), 0.04));
    TXT('a year of email, gone', 1500, 1020, 32, { f: FT, align: 'center' }, V('v7', 1.1), 0.7);
    // 7 · the fix, the moral, the sticker
    fixBox('only the tools the job needs', 'a person approves big actions', V('v8', 0.3), V('v9', 0.1));
    const m = moral('Hand over one key,', 'not the whole ring.', V('v10', -0.5));
    logoAt(m.logo); this.m = m;
  },
  ride() { return { pts: USES, t0: V('v5', 0.2), d: 1.0, off: 40 }; },
  shots() {
    return [
      [0, 1540, 440, 2.0], [V('v2', -0.35), 1545, 445, 1.8, 'lin'],
      [V('v2', 0.45), 930, 175, 1.45, 'q5'], [V('v4', -0.6), 940, 178, 1.42, 'lin'],
      [V('v4', 0.35), 300, 470, 1.75, 'eio'], [V('v4', 1.9), 310, 480, 1.75, 'lin'],
      [V('v4', 2.7), 620, 540, 1.45, 'eio'], [V('v5', 0.1), 640, 540, 1.45, 'lin'],
      [V('v5', 0.6), 1200, 500, 1.4, 'eio'], [V('v6', 0.2), 1220, 500, 1.4, 'lin'],
      [V('v6', 0.9), 1300, 520, 1.3, 'eio'], [V('v7', -0.6), 1300, 525, 1.3, 'lin'],
      [V('v7', 0.2), 1290, 800, 1.2, 'eio'], [V('v8', -0.2), 1295, 802, 1.2, 'lin'],
      ...endShots(V('v8'), V('v10')).slice(1),
    ];
  },
  cues() {
    return { whip: V('v2', -0.3), title: V('v2', 0.2), user: V('v4'), robot: V('v5'), sil0: V('v6', -0.6), turn: V('v6', 1.0),
      act: V('v7', -0.3), pull: V('v8'), fix2: V('v9'), moral: V('v10', -0.5), swash: this.m.swash, logo: this.m.logo,
      mv1: V('v4', -0.2), mv2: V('v4', 2.3), mv3: V('v6', 0.5), mv4: V('v7', 0), hilite1: V('v6', 1.05), flick1: V('v7', 0.35), flick2: V('v7', 0.7) };
  },
};
