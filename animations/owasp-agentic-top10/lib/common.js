// The episode template for the OWASP Agentic Top 10 stick-figure films.
// Loaded after engine.js (Lemo-Opuscar Stick-figure Explainer engine, MIT) and vo.js (voice timing), before the episode's film.js.
// An episode calls run({ EPI, world, pose, n, cam, cues }) and draws only its own world; this file draws the title column,
// the fix, the moral, the end card and the subtitles, and exports the page contract (DUR, render, EV, TEXTS, READY).
const TAU = Math.PI * 2;
C.sig = '#8934D9'; C.soft = '#E9DCF6';
let T_NOW = 0;
const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eo = x => 1 - Math.pow(1 - clamp(x), 3);

// ---------------------------------------------------------------- small maths
const popS = (t, t0) => { const u = seg(t, t0, t0 + .45); return u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI * 1.25) * .22 * (1 - u) + (ss(u) - 1) * (1 - u) * .9; };
const inOut = (t, a, b, f = .35) => ss(seg(t, a, a + f)) * (1 - ss(seg(t, b, b + f)));     // fade in at a, out at b
const qp = (A, Q, B, u) => [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * Q[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * Q[1] + u * u * B[1]];
function quadPart(A, Q, B, u0, u1, col, lw) {
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  for (let k = 0; k <= 24; k++) { const P = qp(A, Q, B, lerp(u0, u1, k / 24)); k ? g.lineTo(P[0], P[1]) : g.moveTo(P[0], P[1]); }
  g.stroke(); g.restore();
}

// ---------------------------------------------------------------- type
function hud(s, x, y, o, tin, tout = 1e9) {
  const a = ss(seg(T_NOW, tin, tin + .4)) * (1 - ss(seg(T_NOW, tout, tout + .35))); if (a <= 0) return;
  text(s, x, y + 18 * (1 - ss(seg(T_NOW, tin, tin + .45))), { ...o, a: a * (o.a ?? 1) });
}
function fitSize(s, size, w, max) { g.save(); g.font = `${w} ${size}px Jost`; const m = g.measureText(s).width; g.restore(); return m > max ? Math.floor(size * max / m) : size; }
const LBL = { size: 21, w: 500, col: C.mute, align: 'center', track: 3 };   // small caps labels under figures

// ---------------------------------------------------------------- things on the paper
// a panel: pale tint, rounded; lines = [[text, size, weight, colour?]]; o.x/o.y top-left, o.a alpha, o.edge = outline colour
function card(x, y, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return { w: 0, h: 0 };
  const pad = o.pad ?? 24; let w = o.w || 0, h = pad;
  for (const [s, size, wt] of lines) { g.save(); g.font = `${wt || 500} ${size}px Jost`; w = Math.max(w, g.measureText(s).width + pad * 2); g.restore(); h += size * 1.18; }
  h += pad * .55;
  g.save(); g.globalAlpha = a; g.fillStyle = o.fill || C.tint; g.beginPath(); g.roundRect(x, y, w, h, 14); g.fill();
  if (o.edge) { g.lineWidth = 4; g.strokeStyle = o.edge; g.stroke(); } g.restore();
  let yy = y + pad;
  for (const [s, size, wt, col] of lines) { yy += size * .95; text(s, x + pad, yy, { size, w: wt || 500, col: col || C.ink, a }); yy += size * .23; }
  return { w, h };
}
function strike(x0, x1, y, u, a = 1) { if (u <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = C.sig; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(lerp(x0, x1, u), y); g.stroke(); g.restore(); }
function tick(x, y, s, col = C.ink, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 6 * s; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 18 * s, y + 2 * s); g.lineTo(x - 4 * s, y + 16 * s); g.lineTo(x + 20 * s, y - 14 * s); g.stroke(); g.restore(); }
function cross(x, y, s, col = C.sig, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 6 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 16 * s, y - 16 * s); g.lineTo(x + 16 * s, y + 16 * s); g.moveTo(x + 16 * s, y - 16 * s); g.lineTo(x - 16 * s, y + 16 * s); g.stroke(); g.restore(); }
// a check post standing on the ground: a box on a stick, with a tick (or a cross once it holds)
function checkPost(x, gy, t0, held = 0, label = 'CHECK') {
  if (T_NOW < t0) return; const s = popS(T_NOW, t0), y = gy - 84;
  g.save(); g.translate(x, gy); g.scale(s, s); g.translate(-x, -gy);
  g.lineWidth = GUIDE + 2; g.strokeStyle = mix(C.ink, C.sig, held); g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x, gy); g.lineTo(x, y + 44); g.stroke();
  g.beginPath(); g.roundRect(x - 42, y - 40, 84, 84, 16); g.fillStyle = held > .5 ? C.soft : C.paper; g.fill(); g.stroke(); g.restore();
  if (held < .5) tick(x, y, s * .95, C.ink); else cross(x, y, s, C.sig);
  text(label, x, y - 62, { ...LBL, size: 20, a: ss(seg(T_NOW, t0 + .3, t0 + .7)) });
}
// a document: page with a folded corner and a few lines; o.title written on it
function doc(x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || C.ink, f = 22;
  g.save(); g.globalAlpha = a; g.lineWidth = 4; g.strokeStyle = col; g.lineJoin = 'round'; g.fillStyle = o.fill || C.paper;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + w - f, y); g.lineTo(x + w, y + f); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x + w - f, y); g.lineTo(x + w - f, y + f); g.lineTo(x + w, y + f); g.stroke();
  g.lineWidth = 3; g.strokeStyle = o.lines || C.tint; for (let k = 0; k < (o.n ?? 3); k++) { const yy = y + h * .45 + k * 14; if (yy > y + h - 10) break; g.beginPath(); g.moveTo(x + 14, yy); g.lineTo(x + w - 18 - (k % 2) * 16, yy); g.stroke(); }
  g.restore();
  if (o.title) text(o.title, x + 14, y + 30, { size: o.ts || 20, w: 600, col: o.tcol || col, a });
}
function envelope(x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .64, col = o.col || C.ink;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(o.rot || 0); g.lineWidth = 4; g.strokeStyle = col; g.lineJoin = 'round'; g.fillStyle = o.fill || C.paper;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 6); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(0, h * .08); g.lineTo(w / 2, -h / 2); g.stroke(); g.restore();
}
function lock(x, y, s = 1, col = C.ink, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.lineWidth = 5 * s; g.strokeStyle = col; g.fillStyle = C.paper;
  g.beginPath(); g.arc(x, y - 16 * s, 16 * s, Math.PI, 0); g.stroke(); g.beginPath(); g.roundRect(x - 26 * s, y - 16 * s, 52 * s, 42 * s, 8 * s); g.fill(); g.stroke();
  g.beginPath(); g.arc(x, y + 4 * s, 5 * s, 0, TAU); g.fillStyle = col; g.fill(); g.restore();
}
// a badge pinned to a figure's chest: a pill with a word (who it is, what it may do)
function badge(x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; g.save(); g.font = `600 ${o.size || 20}px Jost`; const w = g.measureText(s).width + 22, h = (o.size || 20) + 14; g.restore();
  g.save(); g.globalAlpha = a; g.fillStyle = o.fill || C.paper; g.strokeStyle = o.col || C.ink; g.lineWidth = 3; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
  text(s, x, y + (o.size || 20) * .36, { size: o.size || 20, w: 600, col: o.col || C.ink, align: 'center', a });
}
// a path drawn on as u goes 0 → 1, with an arrow head; dashed when o.dash
function flow(pts, u, o = {}) {
  if (u <= 0) return; const col = o.col || C.ink, lw = o.lw || 5, a = o.a ?? 1;
  let L = 0; const seg_ = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg_.push(d); L += d; }
  let left = L * clamp(u), end = pts[0], ang = 0;
  g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; if (o.dash) g.setLineDash(o.dash);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / seg_[i - 1]); end = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
    ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); g.lineTo(end[0], end[1]); left -= seg_[i - 1]; }
  g.stroke(); g.restore();
  if (o.head !== false) { g.save(); g.globalAlpha = a; arrowHead(end[0], end[1], ang, 16, col, lw); g.restore(); }
}
function ground(x0, x1, y, t0 = .2) {
  const u = ss(seg(T_NOW, t0, t0 + .6)), m = (x0 + x1) / 2;
  g.save(); g.lineCap = 'round'; g.strokeStyle = C.tint; g.lineWidth = LW; g.beginPath(); g.moveTo(m - (m - x0) * u, y); g.lineTo(m + (x1 - m) * u, y); g.stroke(); g.restore();
}
function dot(x, y, on, r = 10) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = mix(C.tint, C.sig, on); g.fill(); }
// a small crowd or stack of things popping in: n items from t0, every dt
function crowd(x, y, n, t0, dt, cols, s = 84, gap = 62, o = {}) {
  for (let k = 0; k < n; k++) { const sc = popS(T_NOW, t0 + k * dt); if (sc <= 0) continue;
    g.save(); g.globalAlpha = o.a ?? 1; figure({ x: x + (k % cols) * gap, gy: y + Math.floor(k / cols) * (s * 1.28), S: s * sc, col: o.col || C.ink, fill: o.fill || C.paper, lwk: .7 }, rest()); g.restore(); }
}

// ---------------------------------------------------------------- figures
// poses: start from base(i, t) and add moves; angles: 0 = arm hanging, +π/2 pointing right, −π/2 left, ±π up
function base(i, t) {
  const p = rest(), ph = i * 1.93 + .4;
  p.hx += .005 * Math.sin(t * 1.25 + ph); p.lean += .012 * Math.sin(t * 1.05 + ph * 1.3);
  p.hy += .004 * (.5 + .5 * Math.sin(t * 2.1 + ph)); p.la -= .03 * Math.sin(t * 1.5 + ph); p.ra += .03 * Math.sin(t * 1.5 + ph + .7);
  return p;
}
const PZ = {
  hit(p, t, T, k = 1) { const c = bell(t, T - .2, T + .35); p.hy += .03 * c * k; p.lean -= .05 * c * k; p.head -= .12 * c * k; return p; },
  look(p, t, a, b, dir = 1, k = 1) { const L = inOut(t, a, b, .5) * k; p.head += .2 * dir * L; p.lean += .05 * dir * L; return p; },
  give(p, t, a, b, side = 1, k = 1) { const u = inOut(t, a, b, .35) * k; if (side > 0) { p.ra = lerp(p.ra, 1.45, u); p.rb = lerp(p.rb, .15, u); } else { p.la = lerp(p.la, -1.45, u); p.lb = lerp(p.lb, -.15, u); } return p; },
  point(p, t, a, b, side = 1) { const u = inOut(t, a, b, .3); if (side > 0) { p.ra = lerp(p.ra, 2.0, u); p.rb = lerp(p.rb, -.05, u); } else { p.la = lerp(p.la, -2.0, u); p.lb = lerp(p.lb, .05, u); } return p; },
  up(p, t, a, b) { const u = inOut(t, a, b, .25); p.la = lerp(p.la, -2.3, u); p.lb = lerp(p.lb, -.5, u); p.ra = lerp(p.ra, 2.3, u); p.rb = lerp(p.rb, .5, u); return p; },
  shrug(p, t, a, b) { const u = inOut(t, a, b, .3); p.la = lerp(p.la, -1.0, u); p.lb = lerp(p.lb, -1.4, u); p.ra = lerp(p.ra, 1.0, u); p.rb = lerp(p.rb, 1.4, u); p.head += .08 * u; return p; },
  work(p, t, a, b, rate = 5) { const u = inOut(t, a, b, .3); const w = Math.sin(t * rate) * u; p.ra = lerp(p.ra, 1.25 + .25 * w, u); p.rb = lerp(p.rb, .6 + .3 * w, u); p.la = lerp(p.la, -1.2 - .2 * w, u); p.lb = lerp(p.lb, -.6, u); p.head += .08 * u; return p; },
  stop(p, t, a, b, side = 1) { const u = inOut(t, a, b, .25); if (side > 0) { p.ra = lerp(p.ra, 1.6, u); p.rb = lerp(p.rb, -1.4, u); } else { p.la = lerp(p.la, -1.6, u); p.lb = lerp(p.lb, 1.4, u); } p.lean -= .03 * side * u; return p; },
};
// draw figure i of the simulated set; o: {x, gy, S, t0 (pop-in), on (0..1 accent), noL, noR, fill}
function fig(P, i, o) {
  const s = o.t0 != null ? popS(T_NOW, o.t0) : 1; if (s <= 0) return null;
  const on = o.on || 0, col = o.col || mix(C.ink, C.sig, on);
  const J = figure({ x: o.x, gy: o.gy, S: o.S * s, col, fill: o.fill || (on > .5 ? C.sig : C.paper), noL: o.noL, noR: o.noR, lwk: o.lwk }, P[i]);
  J.col = col; J.S = o.S; return J;
}
// joined hands between two drawn figures: they reach (c−.45 → c), clasp, and let go at `go`; run = [t0, t1] of an accent running across
function hands(A, B, c, go = 1e9, run = null, runOff = 1e9) {
  if (!A || !B || T_NOW < c - .45 || T_NOW >= go) return;
  const S = A.S, Sa = A.Sh, Sb = B.Sh, M = [(Sa[0] + Sb[0]) / 2, (Sa[1] + Sb[1]) / 2 + .17 * S], lw = Math.max(5, FIGS.A.w * clamp(Math.sqrt(S / 380), .6, 1.05));
  if (T_NOW < c) {
    const u = ss(seg(T_NOW, c - .45, c)), ha = A.aR[1], hb = B.aL[1];
    const Ea = [lerp(ha[0], M[0], u), lerp(ha[1], M[1], u)], Eb = [lerp(hb[0], M[0], u), lerp(hb[1], M[1], u)];
    quadPart(Sa, [lerp(Sa[0], Ea[0], .5) + 10, lerp(Sa[1], Ea[1], .5) + 30], Ea, 0, 1, A.col, lw);
    quadPart(Sb, [lerp(Sb[0], Eb[0], .5) - 10, lerp(Sb[1], Eb[1], .5) + 30], Eb, 0, 1, B.col, lw); return;
  }
  const tug = Math.sin(Math.PI * seg(T_NOW, c, c + .3)) * 10, Q = [M[0], 2 * (M[1] + tug) - (Sa[1] + Sb[1]) / 2];
  quadPart(Sa, Q, Sb, 0, .5, A.col, lw); quadPart(Sa, Q, Sb, .5, 1, B.col, lw);
  if (run) { const u = ss(seg(T_NOW, run[0], run[1])), f = 1 - ss(seg(T_NOW, runOff, runOff + .4)); if (u > 0 && f > 0) { g.save(); g.globalAlpha = f; quadPart(Sa, Q, Sb, 0, u, C.sig, lw * 1.05); g.restore(); } }
}
// one figure holds the other's hand only on its own side: a reach from A's right hand toward a point
function reachTo(A, P, u, col) { if (!A || u <= 0) return; const lw = Math.max(5, FIGS.A.w * clamp(Math.sqrt(A.S / 380), .6, 1.05)), E = [lerp(A.aR[1][0], P[0], u), lerp(A.aR[1][1], P[1], u)];
  quadPart(A.Sh, [lerp(A.Sh[0], E[0], .5), lerp(A.Sh[1], E[1], .5) + 24], E, 0, 1, col || A.col, lw); }

// ---------------------------------------------------------------- the standard column, end card and subtitles
let EPI = null, LOGO = null;
{ const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }
function stdHud(T) {
  const E = EPI, out1 = V('v2', -0.5), outT = V('v4', -0.4);
  hud(E.hook[0], 120, 220, { size: fitSize(E.hook[0], 92, 600, 1680), w: 600, track: -2 }, .4, out1);
  hud(E.hook[1], 120, 326, { size: fitSize(E.hook[1], 92, 600, 1680), w: 600, track: -2, col: C.sig }, E.hook2 ?? 1.6, out1);
  hud(`${E.id}  ·  OWASP TOP 10 FOR AGENTIC APPLICATIONS 2026  ·  RISK NO. ${E.n}`, 124, 132, { size: 22, w: 500, col: C.mute, track: 3 }, V('v2', 0.6), outT);
  hud(E.title, 116, 250, { size: fitSize(E.title, 112, 600, 1700), w: 600, track: -2 }, V('v2', 0.05), outT);
  hud(E.gist, 122, 314, { size: 34, w: 400, col: C.mute }, V('v2', 1.0), outT);
  if (E.see) hud('See also ' + E.see, 122, 366, { size: 26, w: 500, col: C.sig }, V('v2', 1.6), outT);
  hud('THE FIX', 124, 132, { size: 22, w: 500, col: C.mute, track: 3 }, V('v8', 0.2), V('v10', -0.6));
  hud(E.fix[0], 120, 230, { size: fitSize(E.fix[0], 80, 600, 1700), w: 600, track: -2 }, V('v8', 0.5), V('v10', -0.35));
  hud(E.fix[1], 122, 296, { size: 40, w: 500, col: C.sig }, V('v9', 0.1), V('v10', -0.35));
  hud(E.moral[0], 116, 230, { size: fitSize(E.moral[0], 112, 600, 1700), w: 600, track: -2 }, V('v10', -0.3));
  hud(E.moral[1], 116, 350, { size: fitSize(E.moral[1], 112, 600, 1700), w: 600, track: -2, col: C.sig }, V('v10', 0.4));
}
function endCard(T, t0) {
  const a = ss(seg(T, t0, t0 + .5)); if (a <= 0 || !LOGO) return;
  const w = 300, h = w * LOGO.height / LOGO.width, y = (EPI.endY ?? 440) + 16 * (1 - a), x = EPI.endX ?? 122;
  g.save(); g.globalAlpha = a; g.drawImage(LOGO, x, y, w, h); g.restore();
  text('timeplus.com', x + 4, y + h + 44, { size: 32, w: 500, col: C.mute, a });
}
function subs(T) {
  const s = VO.find(v => T >= v.t - .15 && T < v.t + v.d + .35); if (!s) return;
  const a = ss(seg(T, s.t - .15, s.t)) * (1 - ss(seg(T, s.t + s.d + .2, s.t + s.d + .35)));
  const keep = TXT; TXT = null;
  g.save(); g.fillStyle = C.sig; g.globalAlpha = a; g.fillRect(124, 990, 4, 46); g.restore();
  text(s.sub, 146, 1024, { size: 32, w: 500, col: C.ink, a });
  TXT = keep;
}
// camera keys: [t, x, y, z], eased between keys
function camAt(K, T) {
  if (!K || !K.length) return { x: 960, y: 600, z: 1 };
  let i = 0; while (i < K.length - 1 && T > K[i + 1][0]) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)], u = b === a ? 0 : eio(seg(T, a[0], b[0]));
  return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u) };
}

// ---------------------------------------------------------------- run
function run(o) {
  EPI = o.EPI;
  const P0 = o.n ? simulate(o.n, o.pose, -1.5, FILM_DUR + .1) : null;
  const ENDC = o.endAt ?? V('v10', 2.2);
  function render(T) {
    T_NOW = T; paper();
    const c = o.cam ? (typeof o.cam === 'function' ? o.cam(T) : camAt(o.cam, T)) : { x: 960, y: 600, z: 1 };
    g.save(); g.setTransform(c.z, 0, 0, c.z, W / 2 - c.x * c.z, H / 2 - c.y * c.z); o.world(T, P0 ? P0.at(T) : null); g.restore();
    if (EPI.std !== false) stdHud(T);
    if (o.hud) o.hud(T);
    endCard(T, ENDC); subs(T);
  }
  const std = EPI.std === false ? [] : [['title', V('v2', 0.05)], ['sil0', V('v8', -1.0)], ['turn', V('v8', -0.1)], ['done', V('v10', 0)]];
  const CUES = [['score_' + (o.score || 'kalimba'), 0], ...std, ['pop_end', ENDC], ...(o.cues || [])];
  window.DUR = FILM_DUR;
  window.render = render;
  window.EV = CUES.filter(c => c[1] != null && c[1] < FILM_DUR).map(([name, t]) => ({ t, type: 'cue', name }));
  window.TEXTS = t => { TXT = []; render(t); const r = TXT; TXT = null; return r.filter(b => b.x1 > 0 && b.x0 < W && b.y1 > 0 && b.y0 < H); };
  Promise.all(['600', '500', '400'].map(w => document.fonts.load(`${w} 40px Jost`))).then(() => {
    const go = () => { render(0); window.READY = true; }; LOGO ? go() : setTimeout(go, 400); });
}
