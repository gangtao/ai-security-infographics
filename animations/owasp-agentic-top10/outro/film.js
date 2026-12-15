// Outro: three habits. 1) each agent its own identity and the smallest keys; 2) checks between agents and between agents and
// people; 3) watch behaviour over time, kill switch ready. Then the moral and the end card.
const GY = 760, XH = 560, XS = [960, 1300, 1640];
const H1 = V('v2', 0.1), H2 = V('v3', 0.1), H3 = V('v4', 0.1), MOR = V('v5', 0.0);

run({
  EPI: { id: '', n: 0, std: false, endY: 470 },
  n: 4,
  pose(i, t) {
    const p = base(i, t);
    if (i === 0) PZ.give(p, t, H2 + .6, H3, 1, .7);
    return p;
  },
  world(T, P) {
    ground(380, 1880, GY + 34);
    const fo = 1 - ss(seg(T, MOR - .4, MOR));
    const J0 = fig(P, 0, { x: XH, gy: GY, S: 290, t0: .4 });
    const J = XS.map((x, i) => fig(P, i + 1, { x, gy: GY, S: 280, t0: .6 + i * .2 }));
    text('YOU', XH, GY + 92, { ...LBL, a: ss(seg(T, .8, 1.2)) });
    XS.forEach((x, i) => text('AGENT ' + 'ABC'[i], x, GY + 92, { ...LBL, a: ss(seg(T, 1.0 + i * .2, 1.4 + i * .2)) }));
    hands(J[0], J[1], 1.6); hands(J[1], J[2], 1.9);
    // habit 1: a badge per agent with its own name and small, expiring keys
    XS.forEach((x, i) => badge(x, GY - 340, 'agent-' + 'abc'[i] + ' · 15 min', { a: fo * ss(seg(T, H1 + .5 + i * .3, H1 + .8 + i * .3)), size: 18 }));
    // habit 2: checks between agents and between an agent and you
    if (T > H2) { checkPost((XS[0] + XS[1]) / 2, GY + 34, H2 + .4, ss(seg(T, H2 + .5, H2 + .65)) * 0); checkPost((XS[1] + XS[2]) / 2, GY + 34, H2 + .7, 0);
      checkPost((XH + XS[0]) / 2, GY + 34, H2 + 1.6, 0, 'APPROVE'); }
    // habit 3: a behaviour line over time, and a kill switch
    const ba = fo * ss(seg(T, H3 + .3, H3 + .7));
    if (ba > 0) { const x0 = 1320, y0 = 160, w = 480, k = ss(seg(T, H3 + .5, H3 + 2.5));
      g.save(); g.globalAlpha = ba; g.fillStyle = C.soft; g.fillRect(x0, y0 + 30, w, 50); g.strokeStyle = C.sig; g.lineWidth = 5; g.beginPath();
      for (let i = 0; i <= 40 * k; i++) { const u = i / 40, x = x0 + u * w, y = y0 + 55 + Math.sin(u * 26) * 9; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
      text('BEHAVIOUR OVER TIME', x0, y0 - 12, { size: 20, w: 500, col: C.mute, track: 3, a: ba });
      const ka = fo * ss(seg(T, H3 + 2.2, H3 + 2.6));
      g.save(); g.globalAlpha = ka; g.strokeStyle = C.sig; g.lineWidth = 5; g.beginPath(); g.roundRect(x0 + w - 200, y0 + 110, 200, 72, 36); g.stroke(); g.restore();
      text('KILL SWITCH', x0 + w - 100, y0 + 156, { size: 22, w: 600, col: C.sig, align: 'center', a: ka, track: 2 }); }
  },
  hud(T) {
    hud('Three habits cover most of the list.', 120, 200, { size: 72, w: 600, track: -2 }, .3, H1 - .3);
    const L = [['1', 'Its own identity, the smallest keys.', H1], ['2', 'Checks between agents, and with people.', H2], ['3', 'Watch over time. Kill switch ready.', H3]];
    L.forEach(([n, s, t0], k) => { const a = inOut(T, t0, MOR - .3, .4); if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.fillStyle = C.sig; g.beginPath(); g.roundRect(122, 150 + k * 78, 56, 56, 10); g.fill(); g.restore();
      text(n, 150, 190 + k * 78, { size: 30, w: 600, col: C.paper, align: 'center', a }); text(s, 200, 192 + k * 78, { size: 40, w: 600, a }); });
    hud('Agents are coworkers.', 116, 230, { size: 112, w: 600, track: -2 }, MOR - .1);
    hud('Treat them with the same care.', 116, 350, { size: 96, w: 600, track: -2, col: C.sig }, MOR + 1.3);
  },
  endAt: MOR + 3.0,
  cues: [['pop0', .4], ['pop1', .6], ['pop2', .8], ['pop3', 1.0], ['clasp0', 1.6], ['clasp1', 1.9], ['title', H1], ['tick0', H1 + .5], ['tick1', H1 + .8], ['tick2', H1 + 1.1], ['title', H2], ['pop4', H2 + .4], ['pop5', H2 + .7], ['pop6', H2 + 1.6],
    ['title', H3], ['pulse0', H3 + .5], ['pop7', H3 + 2.2], ['sil0', MOR - .6], ['done', MOR + 1.3]],
});
