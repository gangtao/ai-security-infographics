// MITRE ATLAS intro: the sixteen tactics as a metro line; one attack on a support assistant rides it in the accent colour,
// stopping at seven stations with the technique it uses there; then mitigations close stations and the ride stops.
// Engine: Lemo-Opuscar's transit-map demo film.js + gl.js (MIT). Facts: ATLAS release 2026.11 (repo data/atlas.js).
import { clamp, lerp, seg, ss, eio, eo } from '/core/lib.js';

const DUR = FILM_DUR;
let H = null;
const ACC = '#D53F8C', INKD = '#1b1c1e';
const lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u));
function mixCam(a, b, u) { return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lz(a.z, b.z, u), tilt: lerp(a.tilt, b.tilt, u), head: lerp(a.head, b.head, u), ap: lerp(a.ap || 0, b.ap || 0, u) }; }
const ORDER = window.NET.ORDER;

// ---- the ride: [station, arrive time, technique id, technique name, what happens]
const STOPS = [
  ['RECO', V('v5', 0.2), 'AML.T0064', 'Gather RAG-Indexed Targets', 'finds the pages the assistant indexes'],
  ['RESD', V('v6', 0.2), 'AML.T0017', 'Develop Capabilities', 'writes a help article with a hidden prompt'],
  ['INIT', V('v7', 0.2), 'AML.T0093', 'Prompt Infiltration via Public-Facing Application', 'gets it onto a public page'],
  ['EXEC', V('v8', 0.2), 'AML.T0051', 'LLM Prompt Injection', 'the assistant follows the hidden prompt'],
  ['PERS', V('v9', 0.2), 'AML.T0070', 'RAG Poisoning', 'it fires for every customer who asks'],
  ['EXFL', V('v10', 0.2), 'AML.T0086', 'Exfiltration via AI Agent Tool Invocation', 'account details leave by email'],
  ['IMPC', V('v11', 0.2), 'AML.T0048', 'External Harms', 'customers and trust are harmed'],
];
const START = V('v4', 1.0), RESET = V('v12', -0.3);
// mitigations: [station, time, id, name]
const SIGS = [
  ['PERS', V('v13', 0.1), 'AML.M0033', 'Input and output validation'],
  ['EXEC', V('v13', 1.6), 'AML.M0020', 'Generative AI guardrails'],
  ['EXFL', V('v14', 0.1), 'AML.M0030', 'Restrict tool use on untrusted data'],
  ['EXFL', V('v14', 1.8), 'AML.M0029', 'Human in the loop'],
];
const RIDE2 = V('v15', 0.0), HALT = V('v15', 1.4), RED = V('v16', 0.3), MORAL = V('v16', 2.4), ENDC = VE('v16', 0.6);
const GROW0 = 7.0, GROW1 = 23.5;
const SHEET = [-1700, -1050, 2000, 1250];

const P = (path, a, b, t0, t1, extra = {}) => ({ path, a, b, t0, t1, year: '', ...extra });
const PHASES = [P('T', 'RECO', 'IMPC', GROW0, GROW1, { lin: true })];

// ---- where the attack dot is
const sAt = id => H.PATHS.T.st.find(q => q.id === id).s;
function dotS(t) {
  if (t >= RIDE2) return lerp(sAt('RECO'), sAt('EXEC') - 70, eio(seg(t, RIDE2, HALT)));
  let s = sAt('RECO');
  for (let i = 1; i < STOPS.length; i++) { const [a, , ] = STOPS[i - 1], [b, tb] = STOPS[i]; const t0 = tb - (i === 5 ? 2.2 : 1.2); if (t >= t0) s = lerp(sAt(a), sAt(b), eio(seg(t, t0, tb))); }
  return s;
}
const dotOn = t => t > START && t < RESET + .3 ? ss(seg(t, START, START + .3)) * (1 - ss(seg(t, RESET, RESET + .3))) : t > RIDE2 - .2 && t < MORAL ? ss(seg(t, RIDE2 - .2, RIDE2)) * (1 - ss(seg(t, MORAL - .5, MORAL))) : 0;
const dotPt = t => H.pointAt(H.PATHS.T, dotS(t));
const avg = (f, t, span) => { let x = 0, y = 0; for (let k = -4; k <= 4; k++) { const q = f(t + k * span / 8); x += q[0]; y += q[1]; } return [x / 9, y / 9]; };

// ---- camera
const TITLE = { x: -760, y: -560, z: .92, tilt: 10, head: -3, ap: 6 }, WHOLE = { x: 170, y: 20, z: .57, tilt: 6, head: 0, ap: 2 };
const TOPV = { x: 170, y: 0, z: .57, tilt: 0, head: 0, ap: 0 };
function rideCam(t) { const d = avg(dotPt, clamp(t, START, V('v11', 1.5)), .8); const row2 = d[1] > 100; return { x: d[0] + 140, y: d[1] + (row2 ? 190 : 120), z: .98, tilt: 18, head: -4, ap: 10 }; }
const HALTV = () => { const n = H.SNODE.EXEC; return { x: n.cx - 120, y: n.cy - 120, z: 1.05, tilt: 16, head: -3, ap: 8 }; };
function camera(t) {
  if (t < 5.6) return TITLE;
  if (t < START - 1.4) return mixCam(TITLE, WHOLE, eio(seg(t, 5.6, 7.6)));
  if (t < RESET) return mixCam(WHOLE, rideCam(t), eio(seg(t, START - 1.4, START + .2)));
  if (t < RIDE2 - .4) return mixCam(rideCam(RESET), WHOLE, eio(seg(t, RESET, RESET + 1.4)));
  if (t < RED) return mixCam(WHOLE, HALTV(), eio(seg(t, RIDE2 - .4, RIDE2 + .8)));
  return mixCam(HALTV(), TOPV, eio(seg(t, RED, RED + 1.8)));
}

// ---- printing helpers
let LOGO = null; { const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }
function rt(c, R, id, s, x, y, size, a = 1) { if (!R || !R.regW) return; const w = c.measureText(s).width, al = c.textAlign, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; R.regW(id, s, x0, y - size * .9, x0 + w, y + size * .25, a, 12); }
function card(c, K, id, x, y, w, rows, a, edge) {
  if (a <= 0) return; const { F, INK } = K; let h = 30; for (const r of rows) h += r[1] * 1.28; h += 10;
  c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.12)'; c.shadowBlur = 18; c.shadowOffsetY = 4; c.fillStyle = '#f2eee5'; c.fillRect(x, y, w, h); c.restore();
  c.save(); c.globalAlpha = a; c.fillStyle = edge || INK; c.fillRect(x, y, 10, h * eo(clamp(a * 1.4))); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  let yy = y + 22; rows.forEach(([s, size, wt, col], k) => { yy += size * 1.2; c.font = F(wt, size); c.fillStyle = col || INK; c.fillText(s, x + 32, yy); rt(c, K, id + k, s, x + 32, yy, size, a); });
  c.restore(); return h;
}
function furniture(c, t, view, K) {
  const { F, INK, MUTED } = K;
  const x = -1380, y = -900, a = ss(seg(t, .4, .9)), m = ss(seg(t, MORAL, MORAL + .5));
  c.save(); c.globalAlpha = a; c.fillStyle = INK; c.fillRect(x, y, 14, 250 * eo(seg(t, .4, .9)));
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.globalAlpha = a * (1 - m);
  c.font = F(600, 34); c.fillStyle = '#4a4740'; c.fillText('AI security frameworks, explained', x + 46, y + 44); rt(c, K, 'c0', 'AI security frameworks, explained', x + 46, y + 44, 34, a * (1 - m));
  c.font = F(800, 92); c.fillStyle = INK; c.fillText('MITRE ATLAS', x + 42, y + 140); rt(c, K, 'c1', 'MITRE ATLAS', x + 42, y + 140, 92, a * (1 - m));
  const b = a * (1 - m) * ss(seg(t, V('v2', 0), V('v2', .5)));
  c.globalAlpha = b; c.font = F(500, 34); c.fillStyle = MUTED; c.fillText('Attacks on AI systems, from reconnaissance to impact', x + 46, y + 200); rt(c, K, 'c2', 'Attacks on AI systems, from reconnaissance to impact', x + 46, y + 200, 34, b);
  const n = ss(seg(t, V('v3', 2.2), V('v3', 3.0))) * (1 - m);
  if (n > 0) { c.globalAlpha = n; c.font = F(800, 64); c.fillStyle = INK; c.fillText('16', x + 44, y + 300); c.fillText('235', x + 330, y + 300);
    c.font = F(600, 30); c.fillStyle = '#4a4740'; c.fillText('tactics', x + 140, y + 300); c.fillText('techniques', x + 474, y + 300);
    rt(c, K, 'n1', '16 tactics', x + 44, y + 300, 64, n); rt(c, K, 'n2', '235 techniques', x + 330, y + 300, 64, n); }
  c.globalAlpha = m; c.fillStyle = INK; c.font = F(800, 88); c.fillText('Close one station,', x + 44, y + 110); c.fillStyle = ACC; c.fillText('and the journey stops.', x + 44, y + 216);
  rt(c, K, 'moral', 'Close one station, and the journey stops.', x + 44, y + 216, 88, m);
  c.restore();
  // the end block, top right
  const e = ss(seg(t, ENDC, ENDC + .6));
  if (e > 0 && LOGO) {
    const bx = 1060, by = -880, hh = LOGO.height / LOGO.width * 620;
    c.save(); c.globalAlpha = e; c.fillStyle = INK; c.fillRect(bx, by, 14, hh + 120);
    c.drawImage(LOGO, bx + 50, by + 10, 620, hh);
    c.font = F(600, 54); c.fillStyle = '#4a4740'; c.textAlign = 'left'; c.fillText('timeplus.com', bx + 58, by + hh + 100); rt(c, K, 'tp', 'timeplus.com', bx + 58, by + hh + 100, 54, e);
    c.restore();
  }
  // the target, printed under the map once the ride is announced
  const ta = ss(seg(t, V('v4', 0.4), V('v4', 1.0))) * (1 - ss(seg(t, STOPS[0][1] - .6, STOPS[0][1] - .1)));
  if (ta > 0) card(c, K, 'tg', -980, 20, 760, [['THE TARGET', 22, 700, '#4a4740'], ['A support assistant that answers', 34, 600], ['from the help pages it has indexed', 34, 600]], ta, ACC);
}
function annotations(c, t, view, K) {
  const { F, INK } = K;
  // the stops: a ring at the station and a card with the technique
  STOPS.forEach(([id, tr, tid, tname, what], i) => {
    const a = ss(seg(t, tr, tr + .3)) * (1 - ss(seg(t, RESET, RESET + .4))); if (a <= 0) return;
    const n = H.SNODE[id], k = t - tr;
    c.save(); c.globalAlpha = a; c.strokeStyle = ACC; c.lineWidth = 8; c.beginPath(); c.arc(n.cx, n.cy, 44, 0, 7); c.stroke();
    if (k < .8) { c.globalAlpha = a * (1 - k / .8); c.lineWidth = 5; c.beginPath(); c.arc(n.cx, n.cy, 44 + 130 * eo(k / .8), 0, 7); c.stroke(); }
    c.restore();
    const next = STOPS[i + 1], ca = a * (next ? 1 - ss(seg(t, next[1] - 1.0, next[1] - .5)) : 1);
    const row2 = n.cy > 100, w = Math.max(560, tname.length * 19.5 + 80), cx = clamp(n.cx - 120, -1680, 1900 - w), cy = row2 ? n.cy + 200 : n.cy + 150;
    card(c, K, 'st' + i, cx, cy, w, [[tid, 24, 700, ACC], [tname, 36, 700], [what, 28, 500, '#4a4740']], ca, ACC);
  });
  // the signals (mitigations): a post by the station, then a bar across the line
  SIGS.forEach(([id, t0, mid, mname], i) => {
    const a = ss(seg(t, t0, t0 + .4)) * (1 - ss(seg(t, MORAL + 1.2, MORAL + 1.8))); if (a <= 0) return;
    const n = H.SNODE[id], s = sAt(id) + (id === 'EXFL' ? 0 : 0), q = H.pointAt(H.PATHS.T, s);
    const row2 = n.cy > 100, two = SIGS.filter(g => g[0] === id).indexOf(SIGS[i]);
    c.save(); c.globalAlpha = a; c.fillStyle = INKD; c.fillRect(q[0] - 9, q[1] - 70, 18, 140); c.restore();
    const POS = [[760, -60], [60, -60], [-1290, 600], [-470, 600]][i], w = 640;
    card(c, K, 'sg' + i, POS[0], POS[1], w, [[mid, 30, 700, '#4a4740'], [mname, 40, 700]], a, INKD);
  });
  // the station that stays closed: a cross over it when the second ride arrives
  const ha = ss(seg(t, HALT, HALT + .2)) * (1 - ss(seg(t, MORAL + 1.2, MORAL + 1.8)));
  if (ha > 0) { const n = H.SNODE.EXEC; c.save(); c.globalAlpha = ha; c.strokeStyle = INKD; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(n.cx - 40, n.cy - 40); c.lineTo(n.cx + 40, n.cy + 40); c.moveTo(n.cx + 40, n.cy - 40); c.lineTo(n.cx - 40, n.cy + 40); c.stroke();
    const k = t - HALT; if (k < .9) { c.globalAlpha = ha * (1 - k / .9); c.lineWidth = 6; c.beginPath(); c.arc(n.cx, n.cy, 40 + 140 * eo(k / .9), 0, 7); c.stroke(); }
    c.font = F(800, 40); c.fillStyle = INKD; c.textAlign = 'center'; c.fillText('closed', n.cx, n.cy + 112); rt(c, K, 'cl', 'closed', n.cx, n.cy + 112, 40, ha); c.restore(); }
  // the attack: a dot in the accent colour
  const da = dotOn(t);
  if (da > 0) {
    const [x, y] = dotPt(t), p = (t * 1.6) % 1;
    c.save(); c.globalAlpha = da * (1 - p) * .8; c.strokeStyle = ACC; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 18 + 42 * p, 0, 7); c.stroke();
    c.globalAlpha = da; c.beginPath(); c.arc(x, y, 23, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(x, y, 18, 0, 7); c.fillStyle = ACC; c.fill();
    c.restore();
  }
}
// the attack's path so far, drawn over the line in the accent colour
function highlight(c, t, { PATHS, subPath }, top = false) {
  if (top) return; const a = dotOn(t); if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.strokeStyle = ACC; c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); subPath(c, PATHS.T, sAt('RECO'), dotS(t)); c.stroke(); c.restore();
}
function overlay(c, t, K) {
  const { F } = K;
  const v = VO.find(v => t >= v.t - .15 && t < v.t + v.d + .35);
  if (v) {
    const o = ss(seg(t, v.t - .15, v.t)) * (1 - ss(seg(t, v.t + v.d + .2, v.t + v.d + .35)));
    c.save(); c.globalAlpha = o; c.font = F(600, 32); const w = c.measureText(v.sub).width;
    c.fillStyle = 'rgba(27,28,30,.82)'; c.beginPath(); c.roundRect(56, 976, w + 56, 62, 10); c.fill();
    c.fillStyle = ACC; c.fillRect(56, 976, 8, 62);
    c.fillStyle = '#f2eee5'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(v.sub, 86, 1018); c.restore();
  }
}
const CUES = [['score_marimba', 0], ['title', .4], ['mv1', 5.6], ['pulse0', GROW0], ['tick0', V('v3', 2.2)], ['mv2', START - 1.4], ['pop0', START],
  ...STOPS.map(([, tr], i) => ['node' + i, tr]), ['sil0', V('v12', -1.0)], ['turn', V('v12', -0.1)], ...SIGS.map(([, t0], i) => ['clasp' + i, t0]),
  ['pulse1', RIDE2], ['stop1', HALT], ['done', MORAL], ['pop9', ENDC]].map(([name, t]) => ({ t, type: 'cue', name }));

export const DATA = {
  DUR, SHEET, PHASES, camera, furniture, annotations, overlay, highlight,
  drops: {}, noRoundel: ['T'],
  hubLabelScale: z => clamp(Math.pow(.85 / z, .6), 1, 1.3),
  LABEL_PREF: Object.fromEntries(ORDER.map((id, k) => [id, k < 8 ? (k % 2 ? 's' : 'n') : ((k - 8) % 2 ? 'n' : 's')])),
  cues: CUES,
  init(h) { H = h; },
};
