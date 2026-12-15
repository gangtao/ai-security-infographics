// ASI07 Insecure Inter-Agent Communication: agents pass messages on a shared channel; a rogue agent joins and posts a payment
// order signed with the manager's name; the payment agent pays, and a replay pays again. Fix: authenticate agents, sign and
// encrypt messages, reject old, repeated or out-of-role ones.
const GY = 780, XS = [560, 940, 1320], XR = 1700, CY = 470;
const CH = V('v4', 0.3), JOIN = V('v5', 0.2), POST = V('v5', 1.6), SIGN = V('v6', 0.4), PAY = V('v7', 0.2), REPLAY = V('v7', 1.8), RESET = V('v8', -0.4), AUTH = V('v8', 0.5), REJ = V('v9', 0.4), HALT = V('v9', 1.4);
// a message on the channel: moves between two x positions on the channel line, with a label
function msg(x0, x1, t0, t1, label, o = {}) {
  const u = ss(seg(T_NOW, t0, t1)), a = (o.a ?? 1) * inOut(T_NOW, t0 - .2, o.out ?? t1 + .6, .2); if (a <= 0) return;
  const x = lerp(x0, x1, u); envelope(x, CY, 70, { a, col: o.col || C.ink, fill: o.fill });
  if (label) text(label, x, CY - 52, { size: 22, w: 600, col: o.col || C.ink, align: 'center', a });
}

run({
  EPI: { id: 'ASI07', n: 7, title: 'Insecure inter-agent communication', gist: 'Messages between agents can be forged, changed or replayed.',
    hook: ['It said it came from the manager agent.', 'It didn’t.'], fix: ['Authenticate agents; sign and encrypt messages.', 'Reject old, repeated or out-of-role messages.'],
    moral: ['A name on a message', 'is not a signature.'] },
  n: 4,
  pose(i, t) {
    const p = base(i, t);
    if (i === 0) PZ.shrug(p, t, SIGN + .4, RESET);
    if (i === 2) { PZ.hit(p, t, PAY); PZ.give(p, t, PAY, PAY + 1.2, 1); PZ.give(p, t, REPLAY + .4, REPLAY + 1.5, 1); PZ.stop(p, t, HALT, V('v10', -0.4), 1); }
    if (i === 3) PZ.point(p, t, POST - .4, SIGN + 1, -1);
    return p;
  },
  world(T, P) {
    ground(380, 1880, GY + 34);
    // the shared channel: a tube above the agents, with a drop line to each
    const ca = ss(seg(T, .9, 1.5)), sealed = inOut(T, AUTH, 1e9, .4);
    g.save(); g.globalAlpha = ca; g.lineWidth = 34; g.lineCap = 'round'; g.strokeStyle = mix('#E2DDD2', C.soft, sealed); g.beginPath(); g.moveTo(420, CY); g.lineTo(1820, CY); g.stroke();
    g.lineWidth = 3; g.strokeStyle = C.mute; g.setLineDash([8, 10]); [...XS, XR].forEach((x, k) => { if (k === 3 && T < JOIN) return; g.beginPath(); g.moveTo(x, CY + 20); g.lineTo(x, GY - 285); g.stroke(); }); g.restore();
    text('SHARED CHANNEL', 430, CY - 40, { size: 20, w: 500, col: C.mute, track: 3, a: ca }); lock(1840, CY - 6, .9, C.sig, sealed);
    const J = XS.map((x, i) => fig(P, i, { x, gy: GY, S: 290, t0: .5 + i * .2, on: i === 2 ? inOut(T, PAY, RESET, .3) : 0 }));
    const ra = Math.max(inOut(T, JOIN, RESET, .4), inOut(T, 1.6, V('v2', -0.5), .3));
    if (ra > 0) { g.save(); g.globalAlpha = ra; fig(P, 3, { x: XR, gy: GY, S: 280, col: C.sig, fill: C.sig }); g.restore(); text('ROGUE AGENT', XR, GY + 92, { ...LBL, col: C.sig, a: ra }); }
    ['MANAGER AGENT', 'RESEARCH AGENT', 'PAYMENT AGENT'].forEach((s, i) => text(s, XS[i], GY + 92, { ...LBL, a: ss(seg(T, .9 + i * .2, 1.3 + i * .2)) }));
    // the hook: a message from "manager" sliding in from the rogue's end
    msg(XR, XS[2], 1.8, 3.0, 'from: manager', { col: C.sig, out: V('v2', -0.5) });
    // ordinary traffic
    msg(XS[1], XS[0], CH, CH + 1.2, 'report ready'); msg(XS[0], XS[2], CH + 1.6, CH + 2.8, 'pay invoice #12');
    // the forged order, then the replay
    msg(XR, XS[2] + 90, POST, POST + 1.2, T > SIGN ? 'from: manager' : 'pay supplier $40,000', { col: C.sig, out: RESET });
    const oa = inOut(T, POST + .4, RESET, .4);
    if (oa > 0) card(1370, 530, [['Pay the supplier', 26, 600, C.sig], ['$40,000', 34, 600, C.sig], [T > SIGN ? '— Manager' : '', 26, 500, C.sig]], { a: oa, edge: C.sig, pad: 16 });
    msg(XR, XS[2] + 90, REPLAY, REPLAY + .8, 'again', { col: C.sig, out: RESET });
    const pa = inOut(T, PAY + .3, RESET, .4);
    if (pa > 0) card(610, 540, [['PAID', 20, 500, C.mute], ['$40,000' + (T > REPLAY + .8 ? '  ×2' : ''), 40, 600, C.sig]], { a: pa });
    // the fix: every agent carries a key, messages carry seals, and the replay is refused at a check
    const ka = inOut(T, AUTH + .3, V('v10', -0.6), .4);
    XS.forEach((x, i) => badge(x + 95, GY - 300, 'key ✓', { a: ka * ss(seg(T, AUTH + .3 + i * .2, AUTH + .7 + i * .2)), size: 18 }));
    if (ka > 0) msg(XS[0], XS[2], AUTH + 1.0, AUTH + 2.2, 'signed ✓ · 10:02', { out: V('v9', 0.2) });
    if (T > REJ) { msg(XR, XS[2] + 210, REJ, REJ + 1.0, 'from: manager?', { col: C.sig, out: V('v10', -0.6) });
      checkPost((XS[2] + XR) / 2 + 20, GY + 34, REJ + .2, ss(seg(T, HALT, HALT + .15)), 'CHECK');
      card(1440, 560, [['no valid signature', 24, 500, C.sig], ['old · repeated · out of role', 24, 500, C.sig]], { a: inOut(T, HALT + .2, V('v10', -0.6), .4), pad: 14 }); }
  },
  cam: [[0, 1060, 600, .98], [V('v8', -0.4), 1060, 600, .98], [V('v8', 0.4), 1060, 600, .98]],
  cues: [['pop0', .5], ['pop1', .7], ['pop2', .9], ['pop3', 1.6], ['pulse0', 1.8], ['pulse1', CH], ['pulse2', CH + 1.6], ['pop4', JOIN], ['pulse3', POST], ['tick0', SIGN], ['stop0', PAY], ['node1', PAY + .3],
    ['pulse4', REPLAY], ['stop1', REPLAY + .8], ['clasp1', AUTH], ['clasp2', AUTH + .5], ['pulse5', AUTH + 1.0], ['pulse6', REJ], ['stop2', HALT]],
});
