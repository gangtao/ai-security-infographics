// ASI03 Identity and Privilege Abuse: a calendar agent that may only read asks a finance agent, which works with your full
// access, to pay an invoice; it pays, and nobody checks who really asked. Fix: one identity per agent with short-lived narrow
// keys, and every action tied to the person who started it.
const GY = 760, XU = 560, XC = 950, XF = 1340, XX = 1730;
const CAL = V('v4', 0.2), FIN = V('v5', 0.2), ASKT = V('v6', 0.3), PAY = V('v7', 0.4), RESET = V('v8', -0.4), IDS = V('v8', 0.5), BIND = V('v9', 0.2), HALT = V('v9', 1.4);
const ask = () => inOut(T_NOW, ASKT, RESET, .3);

run({
  EPI: { id: 'ASI03', n: 3, title: 'Identity and privilege abuse', gist: 'Agents borrow each other’s access, and nobody checks who is asking.', see: 'LLM02 Sensitive Information Disclosure · LLM03 Excessive Agency',
    hook: ['A small agent asked', 'a big one for a favour.'], fix: ['One identity per agent, short-lived narrow keys.', 'Tie each action to the person who started it.'],
    moral: ['A favour', 'is not a permission.'] },
  n: 3,
  pose(i, t) {
    const p = base(i, t);
    if (i === 0) { PZ.look(p, t, PAY, RESET, 1); PZ.point(p, t, BIND + .2, V('v10', -0.5), 1); }
    if (i === 1) { PZ.hit(p, t, ASKT); }
    if (i === 2) { PZ.look(p, t, ASKT, PAY, -1); PZ.give(p, t, PAY, RESET, 1); PZ.stop(p, t, HALT, V('v10', -0.4), -1); }
    return p;
  },
  world(T, P) {
    ground(330, 1880, GY + 34);
    const hookOn = T < V('v2', -0.3), ua = ss(seg(T, V('v4', -0.6), V('v4', -0.2)));
    const J0 = ua > 0 ? (g.save(), g.globalAlpha = ua, fig(P, 0, { x: XU, gy: GY, S: 290 })) : null; if (ua > 0) g.restore();
    const J1 = fig(P, 1, { x: XC, gy: GY, S: 220, t0: .5, on: ask() });
    const J2 = fig(P, 2, { x: XF, gy: GY, S: 330, t0: .8 });
    const hk = inOut(T, 1.6, V('v2', -0.5), .3);
    hands(J1, J2, ASKT, RESET); if (hookOn) hands(J1, J2, 1.6, V('v2', -0.5));
    if (ua > 0) text('YOU', XU, GY + 92, { ...LBL, a: ua });
    text('CALENDAR AGENT', XC, GY + 92, { ...LBL, a: ss(seg(T, .9, 1.3)) }); text('FINANCE AGENT', XF, GY + 92, { ...LBL, a: ss(seg(T, 1.2, 1.6)) });
    // what each may do
    const ca = inOut(T, CAL, RESET, .4), fa = inOut(T, FIN, RESET, .4);
    badge(XC, GY - 260, 'read: calendar', { a: ca });
    badge(XF, GY - 360, 'acts as you: full access', { a: fa, col: C.sig, size: 22 });
    if (fa > 0) flow([[XU + 60, GY - 300], [XU + 240, GY - 420], [XF - 150, GY - 370]], ss(seg(T, FIN + .4, FIN + 1.2)), { dash: [10, 12], col: C.mute, lw: 4, a: fa });
    if (fa > 0) text('your keys', XU + 250, GY - 440, { size: 24, w: 500, col: C.mute, a: fa * ss(seg(T, FIN + 1, FIN + 1.4)) });
    // the favour it asks
    const qa = inOut(T, ASKT + .2, RESET, .4);
    if (qa > 0) card(XC - 300, 290, [['REQUEST', 20, 500, C.mute], ['Please pay this invoice:', 30, 600], ['$48,000', 44, 600, C.sig]], { a: qa, edge: C.sig });
    // it pays
    const pa = inOut(T, PAY, RESET, .4);
    if (pa > 0) { doc(XX - 75, 520, 150, 190, { a: pa, title: 'UNKNOWN', tcol: C.sig, col: C.sig, n: 4 }); text('ACCOUNT', XX, 760, { ...LBL, col: C.sig, a: pa });
      for (let k = 0; k < 3; k++) { const u = (T - PAY - .3 - k * .35) * 1.2; if (u < 0 || u > 1) continue; envelope(lerp(XF + 120, XX - 60, u), 540 - Math.sin(Math.PI * u) * 70, 60, { a: pa, col: C.sig }); }
      badge(XC, GY - 330, 'who really asked?', { a: pa * ss(seg(T, PAY + 1.6, PAY + 2.0)), size: 22 }); }
    // the fix: identities with narrow, expiring keys; the request carries who started it, and the finance agent refuses
    const ia = inOut(T, IDS, V('v10', -0.6), .4);
    badge(XC, GY - 260, 'calendar-agent · read · 15 min', { a: ia, size: 18 });
    badge(XF, GY - 360, 'finance-agent · pay up to $500 · 15 min', { a: ia * ss(seg(T, IDS + .4, IDS + .8)), size: 18 });
    const ba = inOut(T, BIND, V('v10', -0.6), .4);
    if (ba > 0) { card(XC - 340, 410, [['REQUEST  $48,000', 24, 600], ['started by: no person', 24, 500, C.sig]], { a: ba, edge: C.sig, pad: 14 }); }
    if (T > HALT) checkPost((XC + XF) / 2 + 10, GY + 34, HALT, ss(seg(T, HALT + .3, HALT + .45)), 'CHECK');
  },
  cam: [[0, 1000, 600, 1], [V('v4', -0.4), 1000, 600, 1], [V('v5', 0.0), 1120, 580, 1.0], [V('v8', -0.4), 1120, 580, 1.0], [V('v8', 0.4), 1000, 600, 1.0]],
  cues: [['pop0', .5], ['pop1', .8], ['clasp0', 1.6], ['mv1', V('v4', -0.4)], ['pop2', CAL], ['pop3', FIN], ['clasp1', ASKT], ['tick0', ASKT + .2], ['pulse1', PAY + .3], ['node1', PAY + .9], ['node2', PAY + 1.3],
    ['pop4', IDS], ['pop5', IDS + .4], ['tick1', BIND], ['pop6', HALT], ['stop1', HALT + .35]],
});
