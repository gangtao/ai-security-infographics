// Intro: one figure that only answered starts to plan, act, remember and team up with other agents; ten squares light up;
// then the series title.
const GY = 760, XS = [960, 600, 1320];
const ANS = V('v1', 0.2), PLAN = V('v2', 0.2), ACT = V('v2', 1.2), MEM = V('v2', 2.1), TEAM = V('v2', 3.0), TEN = V('v3', 0.3), TITLE = V('v4', 0.1);
const OUT = TEN - .4;

run({
  EPI: { id: '', n: 0, std: false },
  n: 3,
  pose(i, t) {
    const p = base(i, t);
    if (i === 0) { PZ.give(p, t, ANS, PLAN, 1, .7); PZ.point(p, t, PLAN, ACT, -1); PZ.work(p, t, ACT, MEM, 6); PZ.give(p, t, MEM, TEAM, 1, .8); }
    return p;
  },
  world(T, P) {
    ground(380, 1560, GY + 34);
    const fa = 1 - inOut(T, TITLE + 2.2, 1e9, .5) * .0;
    const J0 = fig(P, 0, { x: XS[0], gy: GY, S: 300, t0: .3, on: inOut(T, TEN, 1e9, .5) * .0 });
    const ta = inOut(T, TEAM, OUT + 6, .3);
    const J1 = T > TEAM ? fig(P, 1, { x: XS[1], gy: GY, S: 270, t0: TEAM }) : null;
    const J2 = T > TEAM + .2 ? fig(P, 2, { x: XS[2], gy: GY, S: 270, t0: TEAM + .2 }) : null;
    if (J1) hands(J1, J0, TEAM + .5); if (J2) hands(J0, J2, TEAM + .7);
    text('AI AGENT', XS[0], GY + 92, { ...LBL, a: ss(seg(T, .6, 1.0)) });
    // what it used to do: answer
    card(XS[0] + 120, 330, [['Here is your answer.', 28, 600]], { a: inOut(T, ANS, PLAN, .3) });
    // what it does now
    const items = [['PLANS', PLAN, () => { for (let k = 0; k < 3; k++) { tick(XS[0] - 380, 312 + k * 40, .7, C.sig, ss(seg(T, PLAN + .3 + k * .2, PLAN + .5 + k * .2))); text(['step 1', 'step 2', 'step 3'][k], XS[0] - 350, 320 + k * 40, { size: 24, w: 500, a: ss(seg(T, PLAN + .3 + k * .2, PLAN + .5 + k * .2)) }); } }],
      ['ACTS', ACT, () => badge(XS[0] + 240, 560, 'tool', { a: ss(seg(T, ACT, ACT + .3)), col: C.sig })],
      ['REMEMBERS', MEM, () => { g.save(); g.globalAlpha = ss(seg(T, MEM, MEM + .3)); g.lineWidth = 4; g.strokeStyle = C.ink; g.beginPath(); g.roundRect(XS[0] + 150, 300, 200, 120, 14); g.stroke(); g.restore(); text('memory', XS[0] + 250, 370, { size: 24, w: 500, align: 'center', a: ss(seg(T, MEM, MEM + .3)) }); }],
      ['WORKS WITH OTHER AGENTS', TEAM, () => {}]];
    items.forEach(([s, t0, draw], k) => { const a = inOut(T, t0, OUT, .3); if (a <= 0) return; g.save(); g.globalAlpha = a; draw(); g.restore();
      text(s, 122, 300 + k * 52, { size: 30, w: 600, col: C.sig, a, track: 3 }); });
  },
  hud(T) {
    // the opening line, then the ten squares, then the title
    hud('Your AI doesn’t just answer anymore.', 120, 200, { size: 72, w: 600, track: -2 }, .3, PLAN - .2);
    hud('Ten new ways for things to go wrong.', 120, 200, { size: 72, w: 600, track: -2 }, TEN, TITLE - .2);
    const sa = inOut(T, TEN + .2, TITLE - .2, .3);
    for (let k = 0; k < 10; k++) { const a = sa * ss(seg(T, TEN + .3 + k * .14, TEN + .5 + k * .14)); if (a <= 0) continue;
      g.save(); g.globalAlpha = a; g.fillStyle = C.sig; g.beginPath(); g.roundRect(122 + k * 92, 260, 72, 72, 10); g.fill(); g.restore();
      text(String(k + 1).padStart(2, '0'), 158 + k * 92, 308, { size: 26, w: 600, col: C.paper, align: 'center', a }); }
    hud('OWASP TOP 10 FOR AGENTIC APPLICATIONS 2026', 124, 150, { size: 24, w: 500, col: C.mute, track: 3 }, TITLE);
    hud('The agentic Top 10,', 116, 250, { size: 112, w: 600, track: -2 }, TITLE + .2);
    hud('in stick figures.', 116, 370, { size: 112, w: 600, track: -2, col: C.sig }, TITLE + 1.4);
  },
  endAt: 1e9,
  cues: [['pop0', .3], ['tick0', ANS], ['tick1', PLAN + .3], ['tick2', PLAN + .5], ['tick3', PLAN + .7], ['pop1', ACT], ['node1', MEM], ['pop2', TEAM], ['pop3', TEAM + .2], ['clasp0', TEAM + .5], ['clasp1', TEAM + .7],
    ...[...Array(10)].map((_, k) => ['tick' + (k + 10), TEN + .3 + k * .14]), ['title', TITLE + .2], ['done', TITLE + 1.4]],
});
