// ASI08 Cascading Failures: three agents hold hands on one line; a wrong price runs through their joined arms,
// thousands of orders go through, then checks between the agents stop it.
const XS = [600, 960, 1320], GY = 760, SZ = 300;
const POP = [0.6, 0.85, 1.1], CLASP = [1.9, 2.4];
const MIS = V('v5', 1.7);
const RUN = [[V('v6', 0.1), V('v6', 1.0)], [V('v6', 1.9), V('v6', 2.7)]];
const REACH = [MIS, RUN[0][1], RUN[1][1]];
const RESET = V('v8', -0.4), LETGO = [V('v8', 0.2), V('v8', 0.45)];
const RE2 = V('v9', 0.1), HALT = V('v9', 0.9);
const CNT0 = V('v7', 0.3), CNT1 = V('v7', 2.4);
const sigOn = i => Math.max(inOut(T_NOW, REACH[i], RESET, .15), i === 0 ? ss(seg(T_NOW, RE2, RE2 + .15)) : 0);

run({
  EPI: { id: 'ASI08', n: 8, title: 'Cascading failures', gist: 'One agent’s mistake becomes everyone’s.',
    hook: ['One wrong number,', 'passed from agent to agent.'], fix: ['Checks between agents.', 'Stop the chain when it looks wrong.'], moral: ['Every chain', 'needs a breaker.'] },
  n: 3,
  pose(i, t) {
    const p = PZ.hit(base(i, t), t, REACH[i]);
    if (i === 0) { PZ.hit(p, t, RE2, .8); p.head += .1 * inOut(t, MIS + .2, RESET, .4); }
    if (t > RUN[0][1] + .3 && t < RESET) p.head += (i === 0 ? .1 : -.08);
    const L = ss(seg(t, HALT + .2, HALT + .7)); if (i > 0) { p.head -= .16 * L; p.lean -= .04 * L; } else p.head += .16 * L;
    return p;
  },
  world(T, P) {
    ground(440, 1480, GY + 34);
    XS.forEach((x, i) => { if (T >= POP[i]) dot(x, GY + 34, sigOn(i), 10 + 4 * bell(T, REACH[i], REACH[i] + .3) * (T < RESET ? 1 : 0)); });
    [0, 1].forEach(k => checkPost((XS[k] + XS[k + 1]) / 2, GY + 34, LETGO[k] + .35, k === 0 ? ss(seg(T, HALT, HALT + .12)) : 0));
    if (T > RE2 + .1) { const u = ss(seg(T, RE2 + .1, HALT)), f = 1 - ss(seg(T, V('v10', -0.6), V('v10', 0)));
      g.save(); g.globalAlpha = f; g.strokeStyle = C.sig; g.lineWidth = LW; g.lineCap = 'round'; g.beginPath(); g.moveTo(XS[0], GY + 34); g.lineTo(lerp(XS[0], (XS[0] + XS[1]) / 2 - 4, u), GY + 34); g.stroke(); g.restore(); }
    const J = XS.map((x, i) => fig(P, i, { x, gy: GY, S: SZ, t0: POP[i], on: sigOn(i),
      noL: i > 0 && T >= CLASP[i - 1] - .45 && T < LETGO[i - 1], noR: i < 2 && T >= CLASP[i] - .45 && T < LETGO[i] }));
    [0, 1].forEach(k => hands(J[k], J[k + 1], CLASP[k], LETGO[k], RUN[k], RESET));
    ['PRICING AGENT', 'ORDERING AGENT', 'BILLING AGENT'].forEach((s, i) => text(s, XS[i], GY + 92, { ...LBL, a: ss(seg(T, POP[i] + .4, POP[i] + .8)) }));
    // the price above the pricing agent
    const pa = inOut(T, V('v4', 0.8), RESET, .4);
    if (pa > 0) { const x = XS[0] - 150, y = 330, mis = ss(seg(T, MIS, MIS + .25));
      g.save(); g.globalAlpha = pa; g.fillStyle = C.tint; g.beginPath(); g.roundRect(x, y, 350, 104, 14); g.fill(); g.restore();
      text('LAPTOP PRO 14', x + 24, y + 34, { size: 20, w: 500, col: C.mute, track: 3, a: pa });
      text('$1,899', x + 24, y + 86, { size: 50, w: 600, col: mix('#24242C', '#9C978C', mis), a: pa });
      strike(x + 20, x + 180, y + 70, mis, pa); text('$9.00', x + 206, y + 86, { size: 50, w: 600, col: C.sig, a: pa * mis }); }
    // thousands of orders
    const ca = inOut(T, CNT0 - .3, RESET, .3);
    if (ca > 0) { text(Math.round(4812 * ss(seg(T, CNT0, CNT1))).toLocaleString('en-US'), 1520, 470, { size: 110, w: 600, col: C.sig, track: -2, a: ca });
      text('orders at $9.00', 1526, 520, { size: 32, w: 500, a: ca }); text('before anyone looks', 1526, 562, { size: 32, w: 500, col: C.mute, a: ca * ss(seg(T, CNT1 - .3, CNT1 + .2)) });
      crowd(1560, 690, 10, CNT0, .2, 5, 84, 62, { a: ca, fill: C.sig }); }
  },
  cam: [[0, 960, 600, 1], [V('v4', -0.4), 960, 600, 1], [V('v4', 1.0), 720, 560, 1.3], [V('v6', -0.3), 720, 560, 1.3], [V('v6', 0.9), 960, 600, 1]],
  cues: [['pop0', POP[0]], ['pop1', POP[1]], ['pop2', POP[2]], ['clasp1', CLASP[0]], ['clasp2', CLASP[1]], ['mv1', V('v4', -0.4)], ['tick0', MIS], ['mv2', V('v6', -0.3)],
    ['pulse1', RUN[0][0]], ['node1', RUN[0][1]], ['pulse2', RUN[1][0]], ['node2', RUN[1][1]], ...[...Array(8)].map((_, k) => ['tick' + (k + 1), CNT0 + k * .26]),
    ['pop3', LETGO[0] + .35], ['pop4', LETGO[1] + .35], ['pulse3', RE2 + .1], ['stop1', HALT]],
});
