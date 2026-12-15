// ================= common.js: the episode template (LLM02–LLM10, intro, outro) =================
// Voice first: timeline.json (written by lib/plan.py from the voice durations) gives each line's start; the page is timed to it.
//   V('v4', 0.3)  = 0.3 s after line v4 starts      VE('v4') = the moment v4 stops speaking
// An episode's film.js defines EP = { page(), shots(), cues() } and the page layout follows the LLM01 grammar:
//   hook (right) → header (top) → you (left) → assistant (middle) → the turn → what goes wrong (bottom right)
//   → the whole page with "the fix" (top right) → the moral (bottom left) → the Timeplus sticker.
let VO = {}, VD = {}, CUE = {};
const V = (id, dt = 0) => VO[id] + dt;
const VE = (id, dt = 0) => VO[id] + VD[id] + dt;
const q5 = t => { t = clamp(t); return t < .5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2; };
const EASE = { lin: t => t, eio, q5 };
let KEYS = [], RIDE = null;

function buildPage() {
  for (const [id, t] of window.TLJ.vo) { VO[id] = t; VD[id] = window.VDUR[id]; }
  window.DUR = window.TLJ.dur;
  EP.page();
  KEYS = EP.shots().sort((a, b) => a[0] - b[0]);
  RIDE = EP.ride ? EP.ride() : null;
  CUE = Object.assign({ end: window.DUR }, EP.cues());
}

// ---------- the parts every episode shares ----------
function measure(s, size, f) { ctx.save(); ctx.font = `${size}px ${f}`; const w = ctx.measureText(s).width; ctx.restore(); return w; }
function header(id, title, line, tTag, tRib, tLine) {
  tag(330, 80, id, tTag);
  const tw = measure(title, 54, FT), s = Math.min(54, Math.floor(54 * 640 / tw)), w = Math.max(560, measure(title, s, FT) + s * 1.6);
  ribbon(960, 112, w, 86, title, s, tRib, { f: FT, td: 0.9 });
  TXT(line, 960, 214, 28, { f: FN, align: 'center', col: INK2 }, tLine, 1.0);
}
function fixBox(l1, l2, t0, t2) {   // top right, written while the narration gives the fix
  const fb = rrect(1420, 44, 450, 196, 26); dropShadow(fb, 9, 10, t0 + 0.3); FILL(fb, t0); INK_(fb, { closed: true, w: 3.2, amp: 1.4 }, t0, 0.3);
  TXT('the fix', 1645, 100, 38, { f: FT, align: 'center' }, t0 + 0.35, 0.35);
  MST(bez([1585, 112], [1625, 118], [1670, 117], [1706, 110], 16), { col: GRY2, w: 8 }, t0 + 0.7, 0.15);
  const fit = s => Math.min(30, Math.floor(30 * 360 / measure(s, 30, FN)));
  INK_(ell(1462, 152, 7, 7, 0, TAU, 16), { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0 + 1.3, 0.06);
  TXT(l1, 1482, 162, fit(l1), { f: FN }, t0 + 1.4, 0.9);
  INK_(ell(1462, 206, 7, 7, 0, TAU, 16), { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t2, 0.06);
  TXT(l2, 1482, 216, fit(l2), { f: FN }, t2 + 0.1, 0.75);
}
function moral(l1, l2, t0) {   // bottom left, then the Timeplus sticker under it
  box(120, 812, 760, 150, t0, 0.36);
  const s = Math.min(44, Math.floor(44 * 680 / Math.max(measure(l1, 44, FT), measure(l2, 44, FT))));
  const e1 = TXT(l1, 500, 876, s, { f: FT, align: 'center' }, t0 + 0.4, 0.9);
  const e2 = TXT(l2, 500, 928, s, { f: FT, align: 'center' }, e1 + 0.1, 0.7);
  const w2 = measure(l2, s, FT) / 2 + 20;
  MST(bez([500 - w2, 944], [500 - w2 / 3, 952], [500 + w2 / 3, 950], [500 + w2, 942], 20), { col: YEL, w: 9 }, e2 + 0.1, 0.3);
  return { swash: e2 + 0.1, logo: e2 + 0.6 };
}
function logoAt(t) { addEl(t, 0.22, 'sticker', p => sticker(500, 1034, p)); }
// the standard closing shots: the whole page for the fix, then down to the moral and the sticker
function endShots(tPull, tMoral) {
  return [[tPull - 0.2, -1], [tPull + 1.0, 960, 600, 0.86, 'eio'], [tMoral - 0.6, 960, 600, 0.86, 'lin'],
    [tMoral + 0.3, 466, 935, 1.78, 'eio'], [window.DUR, 440, 945, 1.85, 'lin']];
}

// ---------- camera: keys [t, x, y, zoom, ease]; a key [t, -1] holds the previous framing until t ----------
function keyList() {
  const K = []; for (const k of KEYS) { if (k[1] === -1) { const p = K[K.length - 1]; K.push([k[0], p[1], p[2], p[3], 'lin']); } else K.push(k); }
  return K;
}
let KL = null;
function keyCam(t) {
  if (!KL) KL = keyList();
  if (t <= KL[0][0]) return { x: KL[0][1], y: KL[0][2], z: KL[0][3] };
  for (let i = 1; i < KL.length; i++) {
    const a = KL[i - 1], b = KL[i];
    if (t <= b[0]) { const u = (EASE[b[4]] || eio)((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) }; }
  }
  const k = KL[KL.length - 1]; return { x: k[1], y: k[2], z: k[3] };
}
function cam(t) {   // optional ride: the centre trails a pen tip (RIDE = { pts, t0, d, off, axis })
  const c = keyCam(t);
  if (RIDE && t > RIDE.t0 && t < RIDE.t0 + RIDE.d + 0.2) {
    const p = clamp((t - RIDE.t0) / RIDE.d), P = RIDE.pts, i = p * (P.length - 1), j = Math.floor(i), f = i - j, nx = P[Math.min(P.length - 1, j + 1)];
    const w = clamp((t - RIDE.t0) / 0.2) * clamp((RIDE.t0 + RIDE.d + 0.2 - t) / 0.2);
    c.x = lerp(c.x, lerp(P[j][0], nx[0], f) + (RIDE.off || 0), w);
  }
  return c;
}
const toScreen = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];
window.TEXTS = t => {
  const c = cam(t), out = [];
  PAGE_TEXTS.forEach(({ T, t0 }, i) => {
    if (t < t0) return;
    const x0 = T.x + T.chars[0].ox, x1 = x0 + T.tot, y0 = T.y - T.size * 0.85, y1 = T.y + T.size * 0.3;
    const [a0, b0] = toScreen(c, x0, y0), [a1, b1] = toScreen(c, x1, y1);
    out.push({ id: 'p' + i, text: T.s, x0: a0, y0: b0, x1: a1, y1: b1 });
  });
  return out;
};
