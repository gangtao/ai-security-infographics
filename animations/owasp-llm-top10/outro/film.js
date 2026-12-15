// @common  Outro of the full film: three habits, and the Timeplus sticker.
const EP = {
  page() {
    ribbon(960, 130, 560, 90, 'THREE HABITS', 56, 0.2, { f: FT, td: 0.7 });
    TXT('that fix most of the ten', 960, 250, 34, { f: FN, align: 'center', col: INK2 }, 1.2, 0.8);
    const H = [['1', 'Treat what it reads', 'as data, not orders', 'v2'], ['2', 'Give it only the access', 'and tools it needs', 'v3'], ['3', 'Check what comes out', 'before anyone acts', 'v4']];
    H.forEach(([n, a, b, v], i) => {
      const x = 110 + i * 580, t = V(v, 0.0);
      box(x, 320, 520, 250, t, 0.34);
      const c = ell(x + 60, 380, 30, 30, 0, TAU, 30); FILL(c, t + 0.3); MRK([c], { col: YEL, w: 12 }, t + 0.34, 0.08); INK_(c, { closed: true, w: 2.8, amp: 0.4 }, t + 0.3, 0.08);
      TXT(n, x + 60, 394, 38, { f: FT, align: 'center' }, t + 0.4, 0.15);
      TXT(a, x + 260, 470, 36, { f: FT, align: 'center' }, t + 0.5, 0.8);
      TXT(b, x + 260, 520, 36, { f: FT, align: 'center' }, t + 1.3, 0.7);
    });
    const e = TXT('Build AI you can trust.', 960, 700, 56, { f: FT, align: 'center' }, V('v5', 0.0), 0.9);
    MST(bez([680, 722], [840, 732], [1080, 730], [1240, 720], 20), { col: YEL, w: 10 }, e + 0.1, 0.3);
    this.logo = e + 0.6; addEl(this.logo, 0.22, 'sticker', p => sticker(960, 860, p, 420));
  },
  shots() { return [[0, 960, 200, 1.5], [V('v2', -0.6), 960, 220, 1.45, 'lin'], [V('v2', 0.3), 960, 470, 0.98, 'eio'], [V('v5', -0.5), 960, 480, 0.98, 'lin'], [window.DUR, 960, 560, 1.06, 'eio']]; },
  cues() { return { whip: 0.2, user: V('v2'), robot: V('v4'), moral: V('v5', -0.3), swash: V('v5', 1.0), logo: this.logo, mv1: V('v2', 0.3), mv2: V('v5', 0.6) }; },
};
