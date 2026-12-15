// NIST AI RMF intro: Whiteboard Explainer. One board: the title, a team with a support chatbot, the core (Govern in the
// middle, Map → Measure → Manage turning around it), the seven trustworthy-AI characteristics, the 2.0 draft note.
// Engine: Lemo-Opuscar's whiteboard demo engine/wb.js (MIT). Facts: AI RMF 1.0 (NIST AI 100-1), as on the repo's page.
import * as W from './engine/wb.js';
import { clamp, lerp, TAU, mulberry } from '/core/lib.js';

const { INK } = W;
const ACC = '#D53F8C';
export async function build() {
  await W.loadFont('tech', 'fonts/EMSTech.json');
  const tl = new W.Timeline();
  const K = new W.Pen('black', INK.black, { park: [2200, 1320] });
  const B = new W.Pen('blue', INK.blue, { park: [2100, 1420] });
  const A = new W.Pen('accent', ACC, { park: [2350, 1150] });
  const PENS = [K, B, A];
  const T = W.text;
  const D = (pen, shapes, a, b, o = {}) => tl.draw(pen, shapes, a, { by: b, ...o });
  const v = (id, dt = 0) => V(id, dt), ve = (id, dt = 0) => VE(id, dt);

  // ghosts of old lessons
  const ghosts = [], gR = mulberry(31);
  for (let i = 0; i < 40; i++) {
    const x = gR() * 7600 + 200, y = gR() * 4100 + 200, k = gR(), o = { w: 12, alpha: .05 + gR() * .05, color: gR() < .2 ? '#8aa0c8' : '#9aa0a8' };
    if (k < .3) ghosts.push(...T(['sprint 4', 'Q3', 'todo', 'v1.2', 'retro', 'ok!', 'API', 'p95'][i % 8], x, y, { h: 50 + gR() * 40, ...o }));
    else if (k < .55) ghosts.push(W.circle(x, y, 40 + gR() * 110, o));
    else if (k < .8) ghosts.push(...W.arrow(x, y, x + (gR() - .5) * 500, y + (gR() - .5) * 300, o));
    else ghosts.push(W.line(x, y, x + 200 + gR() * 500, y + (gR() - .5) * 80, o));
  }

  // ───────── A · title (v1–v3)
  D(K, T('AI security frameworks, explained', 300, 520, { h: 64, w: 8 }), v('v1', 0.1), v('v1', 2.8));
  D(K, T('NIST AI RMF', 290, 820, { h: 210, w: 18 }), v('v1', 3.0), v('v1', 6.6), { minGap: .03, maxGap: .08 });
  D(A, W.curve([[280, 890], [1000, 876], [1720, 894], [2050, 872]], { w: 16, over: 26 }), v('v1', 6.7), v('v1', 7.3));
  D(K, T('AI Risk Management Framework 1.0', 300, 1000, { h: 56, w: 7 }), v('v2', -0.6), v('v2', 1.4));
  D(B, T('voluntary', 300, 1160, { h: 64, w: 8 }), v('v2', 0.3), v('v2', 1.3));
  D(B, T('outcomes, not a checklist', 760, 1160, { h: 64, w: 8 }), v('v2', 2.0), v('v2', 4.0));
  // the numbers
  const NB = [[300, 1460, '4', 'functions'], [1050, 1460, '19', 'categories'], [1900, 1460, '72', 'subcategories']];
  NB.forEach(([x, y, n, s], i) => { const t0 = v('v3', 1.2 + i * 2.6);
    D(K, T(n, x, y, { h: 150, w: 15 }), t0, t0 + .7); D(K, T(s, x, y + 90, { h: 54, w: 7 }), t0 + .7, t0 + 1.5); });
  D(A, W.circle(370, 1400, 120, { w: 9, a0: -2.4 }), v('v3', 1.9), v('v3', 2.5));

  // ───────── B · the team and their chatbot (v4)
  const TM = [1050, 2900];
  const person = (x, y, s = 1) => [W.circle(x, y - 150 * s, 40 * s, { w: 8 }), W.line(x, y - 110 * s, x, y + 20 * s, { w: 8 }), W.line(x, y - 70 * s, x - 60 * s, y - 10 * s, { w: 7 }), W.line(x, y - 70 * s, x + 60 * s, y - 10 * s, { w: 7 }),
    W.line(x, y + 20 * s, x - 45 * s, y + 130 * s, { w: 7 }), W.line(x, y + 20 * s, x + 45 * s, y + 130 * s, { w: 7 })];
  D(K, [...person(TM[0] - 380, TM[1]), ...person(TM[0] - 200, TM[1] + 30), ...person(TM[0] - 20, TM[1])], v('v4', 0.1), v('v4', 1.6), { minGap: .02, maxGap: .05 });
  const bot = [W.roundRect(TM[0] + 220, TM[1] - 360, 380, 260, 50, { w: 10 }), W.line(TM[0] + 300, TM[1] - 100, TM[0] + 260, TM[1] - 20, { w: 9 }),
    W.circle(TM[0] + 340, TM[1] - 250, 22, { w: 8 }), W.circle(TM[0] + 480, TM[1] - 250, 22, { w: 8 }), W.curve([[TM[0] + 330, TM[1] - 180], [TM[0] + 410, TM[1] - 150], [TM[0] + 490, TM[1] - 180]], { w: 8 })];
  D(B, bot, v('v4', 1.5), v('v4', 2.6));
  D(K, T('support chatbot', TM[0] + 160, TM[1] + 70, { h: 54, w: 7 }), v('v4', 2.5), v('v4', 3.6));
  D(A, W.arrow(TM[0] + 650, TM[1] - 220, TM[0] + 1050, TM[1] - 380, { w: 8, head: 26, curve: [TM[0] + 880, TM[1] - 220] }), v('v4', 3.4), v('v4', 3.9));
  D(B, T('ship it?', TM[0] + 780, TM[1] - 440, { h: 60, w: 8 }), v('v4', 3.6), v('v4', 4.2));

  // ───────── C · the core (v5–v9)
  const C = [4300, 2200], R = 470, RO = 1180;
  const FN = { MAP: [C[0] + RO * Math.cos(-Math.PI / 6 * 3.0), C[1] + RO * Math.sin(-Math.PI / 6 * 3.0)],   // top
    MEASURE: [C[0] + RO * Math.cos(Math.PI / 6), C[1] + RO * Math.sin(Math.PI / 6)],                               // lower right
    MANAGE: [C[0] + RO * Math.cos(Math.PI * 5 / 6), C[1] + RO * Math.sin(Math.PI * 5 / 6)] };                     // lower left
  D(K, W.circle(C[0], C[1], R, { w: 13, a0: -2.0 }), v('v5', 0.1), v('v5', 1.0));
  D(K, T('GOVERN', C[0], C[1] + 30, { h: 120, w: 13, align: 'center' }), v('v5', 0.8), v('v5', 1.9));
  const GN = ['who owns AI risk', 'policies', 'training'];
  GN.forEach((s, i) => D(B, T(s, C[0], C[1] + 130 + i * 70, { h: 46, w: 6, align: 'center' }), v('v5', 3.6 + i * 1.6), v('v5', 4.6 + i * 1.6)));
  const fnBox = (name, t0, notes, nd) => { const [x, y] = FN[name];
    D(K, W.circle(x, y, 400, { w: 12, a0: -2.2 }), t0, t0 + .8);
    D(K, T(name, x, y - 70, { h: 88, w: 11, align: 'center' }), t0 + .7, t0 + 1.6);
    notes.forEach((s, i) => D(B, T(s, x, y + 40 + i * 64, { h: 44, w: 6, align: 'center' }), t0 + nd[i], t0 + nd[i] + 1.1)); };
  fnBox('MAP', v('v6', 0.0), ['who uses it?', 'what could go wrong?', 'for whom?'], [1.4, 2.6, 4.0]);
  fnBox('MEASURE', v('v7', 0.0), ['how often wrong?', 'leaks data?', 'fair to people?'], [1.3, 2.8, 4.2]);
  fnBox('MANAGE', v('v8', 0.0), ['fix the biggest', 'accept some', 'plan for incidents'], [1.4, 3.2, 5.2]);
  // the loop: Map → Measure → Manage → Map, round the outside, in the accent
  const arcArrow = (a0, a1, t0, t1) => { const pts = []; for (let i = 0; i <= 24; i++) { const a = a0 + (a1 - a0) * i / 24; pts.push([C[0] + (RO + 40) * Math.cos(a) , C[1] + (RO + 40) * Math.sin(a)]); }
    const n = pts.length; D(A, [W.curve(pts, { w: 14 }), ...W.arrow(pts[n - 3][0], pts[n - 3][1], pts[n - 1][0], pts[n - 1][1], { w: 14, head: 40 }).slice(1)], t0, t1); };
  arcArrow(-Math.PI / 2 + .36, Math.PI / 6 - .36, v('v9', 0.6), v('v9', 1.7));
  arcArrow(Math.PI / 6 + .36, Math.PI * 5 / 6 - .36, v('v9', 1.8), v('v9', 2.9));
  arcArrow(Math.PI * 5 / 6 + .36, Math.PI * 3 / 2 - .36, v('v9', 3.0), v('v9', 4.1));
  D(A, T('every release, every new use', C[0], C[1] + RO + 330, { h: 60, w: 8, align: 'center' }), v('v9', 1.0), v('v9', 3.4));
  // Govern underneath: dashed spokes to the three
  ['MAP', 'MEASURE', 'MANAGE'].forEach((n, i) => { const [x, y] = FN[n], dx = x - C[0], dy = y - C[1], l = Math.hypot(dx, dy);
    D(K, W.dashed([[C[0] + dx / l * (R + 20), C[1] + dy / l * (R + 20)], [x - dx / l * 420, y - dy / l * 420]], { w: 6, dash: 30, gap: 24 }), v('v9', 4.4 + i * .5), v('v9', 4.9 + i * .5)); });

  // ───────── D · trustworthy AI (v10–v11)
  const TX = 5900;
  D(K, T('TRUSTWORTHY AI', TX, 700, { h: 104, w: 12 }), v('v10', 0.3), v('v10', 2.0));
  D(A, W.curve([[TX - 10, 760], [TX + 500, 750], [TX + 1080, 770]], { w: 14, over: 20 }), v('v10', 2.1), v('v10', 2.6));
  D(B, T('7 characteristics', TX, 860, { h: 56, w: 7 }), v('v10', 3.4), v('v10', 4.6));
  const CH = ['valid and reliable', 'safe', 'secure and resilient', 'explainable', 'privacy-enhanced', 'fair', 'accountable and transparent'];
  const chT = [0.2, 2.0, 3.0, 4.9, 6.2, 7.8, 8.6];
  CH.forEach((s, i) => { const y = 1060 + i * 150, t0 = v('v11', chT[i]);
    D(K, T(s, TX + 110, y, { h: 62, w: 8 }), t0, t0 + .9);
    D(A, [W.line(TX + 10, y - 30, TX + 40, y, { w: 9 }), W.line(TX + 40, y, TX + 80, y - 60, { w: 9 })], t0 + .8, t0 + 1.05); });
  D(K, W.curve([[TX + 20, 1040], [TX + 20, 1600], [TX + 25, 2100]], { w: 7 }), v('v11', 9.6), v('v11', 10.0));

  // ───────── E · versions (v12), the line to remember (v13)
  const VX = 5950, VY = 2650;
  D(K, W.roundRect(VX - 40, VY - 130, 1500, 470, 40, { w: 9 }), v('v12', 0.0), v('v12', .9));
  D(B, T('draft 2.0: out for comment', VX + 30, VY, { h: 62, w: 8 }), v('v12', 0.6), v('v12', 2.8));
  D(K, T('1.0: the version in force', VX + 30, VY + 170, { h: 62, w: 8 }), v('v12', 3.4), v('v12', 5.4));
  D(A, W.circle(VX + 120, VY + 145, 100, { w: 9, a0: -2.5 }), v('v12', 5.5), v('v12', 6.0));
  D(K, T('Govern underneath.', 300, 3720, { h: 100, w: 11 }), v('v13', 0.0), v('v13', 1.6));
  D(A, T('Map, measure and manage around it.', 300, 3900, { h: 100, w: 11 }), v('v13', 1.7), v('v13', 3.9));
  tl.end();

  // the logo, printed like a sticker at the bottom right once the line is written
  const ENDC = ve('v13', 0.3);
  let LOGO = null; { const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }

  // ───────── camera: [t, x, y, z, roll, ease]
  const cam = new W.Camera([
    [0, 1250, 800, .95, 0, 'l'],
    [v('v2', -0.6), 1300, 880, .92, 0, 'io'],
    [v('v3', 0.4), 1300, 1150, .85, 0, 'io'],
    [v('v3', 9.5), 1350, 1200, .86, 0, 'l'],
    [v('v4', -0.2), 1300, 2650, .9, 0, 'io'],
    [v('v4', 4.2), 1350, 2620, .92, 0, 'l'],
    [v('v5', -0.1), 4300, 2300, .85, 0, 'io'],
    [v('v5', 7.5), 4300, 2330, .88, 0, 'l'],
    [v('v6', 0.2), FN.MAP[0], FN.MAP[1] + 60, 1.0, 0, 'io'],
    [v('v6', 5.4), FN.MAP[0], FN.MAP[1] + 70, 1.02, 0, 'l'],
    [v('v7', 0.2), FN.MEASURE[0], FN.MEASURE[1] + 40, 1.0, 0, 'io'],
    [v('v7', 5.6), FN.MEASURE[0], FN.MEASURE[1] + 50, 1.02, 0, 'l'],
    [v('v8', 0.2), FN.MANAGE[0], FN.MANAGE[1] + 40, 1.0, 0, 'io'],
    [v('v8', 7.0), FN.MANAGE[0], FN.MANAGE[1] + 50, 1.02, 0, 'l'],
    [v('v9', 0.4), 4300, 2380, .37, 0, 'io'],
    [v('v9', 6.8), 4300, 2390, .375, 0, 'l'],
    [v('v10', 0.2), 6650, 1380, .64, 0, 'io'],
    [v('v11', 10.0), 6650, 1420, .65, 0, 'l'],
    [v('v12', 0.2), 6700, 2780, .8, 0, 'io'],
    [v('v12', 6.4), 6700, 2790, .82, 0, 'l'],
    [v('v13', 0.0), 4000, 2280, .235, 0, 'io'],
    [FILM_DUR, 4000, 2290, .238, 0, 'l'],
  ]);

  const board = new W.Board(tl, { ghosts });
  board.objs.push({ draw: (ctx, t, c) => { const e = clamp((t - ENDC) / .6); if (e <= 0 || !LOGO) return; const w = 1500, h = LOGO.height / LOGO.width * w;
    W.applyCam(ctx, c); ctx.globalAlpha = e; ctx.drawImage(LOGO, 5950, 3420, w, h);
    ctx.fillStyle = '#23262c'; ctx.font = '150px AD'; ctx.textBaseline = 'alphabetic'; ctx.fillText('timeplus.com', 6000, 3420 + h + 170); } });
  board.objs.push({ draw: (ctx, t, c) => { for (const p of PENS) W.drawMarker(ctx, p, W.penPose(p, t, cam), c, t); } });

  // ───────── subtitles: one card per narration line, two rows when long
  board.overlays.push({ draw: (ctx, t) => {
    const s = VO.find(s => t >= s.t - .1 && t < s.t + s.d + .35); if (!s) return;
    const a = Math.min(1, (t - s.t + .1) / .12, (s.t + s.d + .35 - t) / .12);
    ctx.font = '40px AD'; let rows = [s.sub];
    if (ctx.measureText(s.sub).width > 1500) { const ws = s.sub.split(' '); let best = 1, bd = 1e9;
      for (let i = 1; i < ws.length; i++) { const d = Math.abs(ctx.measureText(ws.slice(0, i).join(' ')).width - ctx.measureText(ws.slice(i).join(' ')).width); if (d < bd) { bd = d; best = i; } }
      rows = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
    const w = Math.max(...rows.map(r => ctx.measureText(r).width)) + 64, h = 66 + (rows.length - 1) * 48, y0 = 1040 - h;
    ctx.globalAlpha = a * .9; ctx.fillStyle = '#fdfcf8'; ctx.shadowColor = 'rgba(30,30,40,.18)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4;
    ctx.beginPath(); ctx.roundRect(960 - w / 2, y0, w, h, 14); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.globalAlpha = a; ctx.fillStyle = ACC; ctx.fillRect(960 - w / 2 + 22, y0 + h - 12, 36, 4);
    ctx.fillStyle = '#23262c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; rows.forEach((r, i) => ctx.fillText(r, 960, y0 + 35 + i * 48));
  } });

  const off = new OffscreenCanvas(1920, 1080), oc = off.getContext('2d');
  function render(ctx, t) {
    const dt = 1 / 30, a = cam.at(t), b = cam.at(Math.max(0, t - dt));
    const sp = Math.hypot((a.x - b.x) * a.z, (a.y - b.y) * a.z) + Math.abs(Math.log(a.z / b.z)) * 900;
    const N = sp > 14 ? Math.min(10, Math.ceil(sp * .5 / 4)) : 1;
    if (N === 1) { board.render(ctx, t, cam); return; }
    const ov = board.overlays; board.overlays = [];
    for (let i = 0; i < N; i++) { board.render(oc, t - dt * .5 * i / (N - 1), cam); ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(off, 0, 0); }
    ctx.globalAlpha = 1; board.overlays = ov; for (const o of ov) { ctx.save(); o.draw(ctx, t); ctx.restore(); }
  }
  const CUES = [['score_marimba', 0], ['title', v('v1', 3.0)], ['sil0', v('v9', -0.8)], ['turn', v('v9', 0.4)], ['done', v('v13', 1.7)], ['pop9', ENDC]]
    .map(([name, t]) => ({ t, type: 'cue', name }));
  const ev = [...tl.ev, ...CUES].sort((a, b) => a.t - b.t);
  return { dur: FILM_DUR, render, ev };
}
