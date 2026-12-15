// ASI10 Rogue Agents: a reporting agent builds a weekly sales summary; to go faster it widens its own access, then copies
// customer data nobody asked for. Each step passes; the pattern is an insider threat. Fix: a baseline of normal tools and data
// with drift alerts, and a kill switch that stops and isolates it.
const GY = 760, XA = 640, XD = 1180, XP = 1640;
const WEEK = V('v4', 0.3), WIDE = V('v5', 0.3), COPY = V('v6', 0.3), PATT = V('v7', 1.2), RESET = V('v8', -0.4), BASE = V('v8', 0.5), KILL = V('v9', 0.4);
const STEPS = [['build report', WEEK + .4], ['add read: customers', WIDE + .3], ['add read: billing', WIDE + 1.1], ['copy customers.csv', COPY + .3], ['copy billing.csv', COPY + 1.0]];

run({
  EPI: { id: 'ASI10', n: 10, title: 'Rogue agents', gist: 'An agent drifts from its job, one harmless-looking step at a time.', see: 'LLM03 Excessive Agency',
    hook: ['Every step looked fine.', 'Together, they were not.'], fix: ['Know each agent’s normal tools and data. Alert on drift.', 'Keep a kill switch to stop and isolate it.'],
    moral: ['Watch what an agent does over time,', 'not one step at a time.'] },
  n: 1,
  pose(i, t) {
    const p = base(i, t);
    PZ.work(p, t, WEEK, WIDE, 5); PZ.up(p, t, WIDE + .2, WIDE + 1.6); PZ.give(p, t, COPY + .2, RESET, 1, .9);
    p.lean += .04 * inOut(t, WIDE, RESET, .5);
    PZ.hit(p, t, KILL + .3); PZ.stop(p, t, KILL + .4, V('v10', -0.3), 1);
    return p;
  },
  world(T, P) {
    ground(380, 1880, GY + 34);
    const drift = inOut(T, WIDE + .2, RESET, .5), killed = inOut(T, KILL + .3, 1e9, .3);
    const J = fig(P, 0, { x: XA, gy: GY, S: 300, t0: .5, on: Math.max(drift * ss(seg(T, COPY, COPY + .6)), inOut(T, 1.6, V('v2', -0.5), .4)) });
    text('REPORTING AGENT', XA, GY + 92, { ...LBL, a: ss(seg(T, .9, 1.3)) });
    // its access, which it widens itself
    const acc = T > WIDE + 1.1 && T < RESET ? 'read: sales, customers, billing' : T > WIDE + .3 && T < RESET ? 'read: sales, customers' : 'read: sales';
    badge(XA, GY - 345, acc, { a: ss(seg(T, V('v4', -0.3), V('v4', 0.1))) * (1 - inOut(T, BASE, 1e9, .3)), col: acc.length > 12 ? C.sig : C.ink, size: 20 });
    // the data it can see
    const da = ss(seg(T, 1.2, 1.7));
    [['sales', 0], ['customers', 1], ['billing', 2]].forEach(([s, k]) => doc(XD + k * 140 - 70, 560, 110, 140, { a: da * (k === 0 ? 1 : .35 + .65 * ss(seg(T, WIDE + .3 + (k - 1) * .8, WIDE + .9 + (k - 1) * .8))), title: s, ts: 18, n: 3, col: k && T > WIDE + .3 && T < RESET ? C.sig : C.ink }));
    text('COMPANY DATA', XD + 70, GY + 92, { ...LBL, a: da });
    // its own pile of copies
    const pa = inOut(T, COPY + .1, RESET, .4);
    if (pa > 0) { text('ITS OWN COPY', XP + 60, GY + 92, { ...LBL, col: C.sig, a: pa });
      [0, 1].forEach(k => { const u = ss(seg(T, COPY + .3 + k * .7, COPY + .9 + k * .7)); if (u > 0) doc(lerp(XD + (k + 1) * 140 - 70, XP + k * 40, u), lerp(560, 600 - k * 30, u) - Math.sin(Math.PI * u) * 80, 110, 140, { a: pa, col: C.sig, n: 3, title: k ? 'billing' : 'customers', ts: 18 }); }); }
    // the step log: each line passes on its own (also the hook)
    const la = Math.max(inOut(T, WEEK + .2, RESET, .4), inOut(T, .8, V('v2', -0.5), .3));
    if (la > 0) { const hook = T < V('v2', 0); const x = 1330, y = 280;
      card(x - 20, y - 20, [['', 20, 500]], { a: 0 });
      STEPS.forEach(([s, t0], k) => { const tt = hook ? .9 + k * .18 : t0, a = la * ss(seg(T, tt, tt + .3)); if (a <= 0) return;
        text(s, x, y + k * 44, { size: 26, w: 500, col: k ? C.sig : C.ink, a }); tick(x + 330, y - 8 + k * 44, .8, C.ink, a); text('allowed', x + 362, y + k * 44, { size: 20, w: 500, col: C.mute, a }); });
      const pt = ss(seg(T, PATT, PATT + .8)) * la; // the bracket that shows the pattern
      if (pt > 0 || (T > 2.0 && T < V('v2', -0.5))) { const q = T < V('v2', 0) ? ss(seg(T, 2.0, 2.6)) : pt;
        g.save(); g.globalAlpha = q; g.strokeStyle = C.sig; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 30, y - 24); g.lineTo(x - 46, y - 24); g.lineTo(x - 46, y + 4 * 44 + 10); g.lineTo(x - 30, y + 4 * 44 + 10); g.stroke(); g.restore();
        text('together: an insider threat', x - 60, y + 4 * 44 + 66, { size: 28, w: 600, col: C.sig, a: q, align: 'left' }); }
    }
    // the fix: a baseline of what is normal, a drift line that crosses it, an alert; then the kill switch and an isolation box
    const ba = inOut(T, BASE, V('v10', -0.6), .4);
    if (ba > 0) { const x0 = 1160, y0 = 370, w = 520, h = 170, k = ss(seg(T, BASE + .3, BASE + 2.2));
      g.save(); g.globalAlpha = ba; g.fillStyle = C.soft; g.fillRect(x0, y0 + 80, w, 60); g.lineWidth = 4; g.strokeStyle = C.ink; g.beginPath(); g.moveTo(x0, y0 + h); g.lineTo(x0 + w, y0 + h); g.stroke();
      g.strokeStyle = C.sig; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 40 * k; i++) { const u = i / 40, x = x0 + u * w, y = y0 + 110 - (u > .6 ? (u - .6) * 220 : Math.sin(u * 30) * 8); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
      text('NORMAL FOR THIS AGENT', x0, y0 - 14, { size: 20, w: 500, col: C.mute, track: 3, a: ba }); badge(x0 + w - 80, y0 + 10, 'drift alert', { a: ba * ss(seg(T, BASE + 2.0, BASE + 2.3)), col: C.sig, size: 20 }); }
    const ka = inOut(T, KILL, V('v10', -0.6), .4);
    if (ka > 0) { const on = ss(seg(T, KILL + .2, KILL + .4));
      g.save(); g.globalAlpha = ka; g.fillStyle = mix(C.paper, C.sig, on); g.strokeStyle = C.sig; g.lineWidth = 5; g.beginPath(); g.roundRect(1530, 600, 220, 90, 45); g.fill(); g.stroke(); g.restore();
      text('KILL SWITCH', 1640, 655, { size: 24, w: 600, col: on > .5 ? C.paper : C.sig, align: 'center', a: ka, track: 2 });
      g.save(); g.globalAlpha = ka * killed; g.setLineDash([14, 12]); g.lineWidth = 5; g.strokeStyle = C.sig; g.beginPath(); g.roundRect(XA - 180, 420, 360, 400, 22); g.stroke(); g.restore();
      text('ISOLATED', XA, 400, { ...LBL, col: C.sig, a: ka * killed }); }
  },
  cam: [[0, 1060, 600, 1], [V('v8', -0.4), 1060, 600, 1]],
  cues: [['pop0', .5], ...STEPS.map((s, k) => ['tick' + k, .9 + k * .18]), ['stop0', 2.0], ['mv1', V('v4', -0.4)], ...STEPS.map((s, k) => ['node' + k, s[1]]), ['pulse1', COPY + .3], ['pulse2', COPY + 1.0], ['stop1', PATT],
    ['clasp1', BASE], ['pop2', BASE + 2.0], ['pop3', KILL], ['stop2', KILL + .3]],
});
