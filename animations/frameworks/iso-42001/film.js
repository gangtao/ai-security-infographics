// ISO/IEC 42001 intro: the standard read as an assembly manual. One printed sheet: a cover, clauses 4 to 10 as numbered steps
// in a snake (Plan 4–7, Do 8, Check 9, Act 10, then back to 4), Annex A as the parts box (38 controls in 9 groups) and the
// Statement of Applicability as the checked list. Engine parts: Lemo-Opuscar's instruction-manual demo (iso.js, rig.js,
// poses.js, page.js; MIT). Clause and control titles as numbered by ISO; all other words are ours.
import { PAL, makeView, setLW, LW, setFillOverride, box, cyl, blob, poly3, planeArrow, turnArrow, arrow2, cross, tick, roundRect, dashed } from './iso.js';
import { person } from './rig.js';
import { stand, read } from './poses.js';
import { FONT, magnifier } from './page.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const eio = (t) => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
const lerp = (a, b, t) => a + (b - a) * t;
const W = 1920, H = 1080;

// ---------------- the page ----------------
const CW = 1100, CH = 760, GX = 140, GY = 200;
const SLOT = { cover: [0, 0], 4: [1, 0], 5: [2, 0], 6: [3, 0], 7: [3, 1], 8: [2, 1], 9: [1, 1], 10: [0, 1], parts: [0, 2], soa: [2, 2] };
const cellO = (k) => [SLOT[k][0] * (CW + GX), SLOT[k][1] * (CH + GY)];
const PAGE = { w: 4 * CW + 3 * GX, h: 3 * CH + 2 * GY };
const WIDE = (k) => k === 'parts' || k === 'soa';
const cellC = (k) => { const [x, y] = cellO(k); return [x + (WIDE(k) ? CW + GX / 2 : CW / 2), y + CH / 2]; };

// ---------------- times ----------------
const STEP = { 4: V('v4', 0), 5: V('v5', 0), 6: V('v6', 0), 7: V('v7', 0), 8: V('v8', 0), 9: V('v9', 0), 10: V('v10', 0) };
const T = { cert: V('v2', 0.6), loop: V('v3', 2.6), parts: V('v11', 0), soa: V('v12', 0), end: V('v13', 0), logo: VE('v13', 0.4) };
const NAME = { 4: 'Context of the organization', 5: 'Leadership', 6: 'Planning', 7: 'Support', 8: 'Operation', 9: 'Performance evaluation', 10: 'Improvement' };
const PH = { 4: 'PLAN', 5: 'PLAN', 6: 'PLAN', 7: 'PLAN', 8: 'DO', 9: 'CHECK', 10: 'ACT' };
const ANNEX = [['A.2', 'Policies related to AI', 3], ['A.3', 'Internal organization', 2], ['A.4', 'Resources for AI systems', 5], ['A.5', 'Assessing impacts of AI systems', 4],
  ['A.6', 'AI system life cycle', 9], ['A.7', 'Data for AI systems', 5], ['A.8', 'Information for interested parties', 4], ['A.9', 'Use of AI systems', 3], ['A.10', 'Third-party and customer relationships', 3]];

// ---------------- camera ----------------
const ZW = Math.min(W / (PAGE.w + 300), H / (PAGE.h + 360));
const WHOLE = [PAGE.w / 2, PAGE.h / 2 + 60, ZW];
const ENDV = [PAGE.w / 2, (PAGE.h + 420) / 2 + 40, Math.min(W / (PAGE.w + 300), H / (PAGE.h + 900))];
const at = (k, z = 1.22) => { const c = cellC(k); return [c[0], c[1] + 20, z]; };
let KEYS = [];
function buildKeys() {
  KEYS = [[0, ...at('cover', 1.3)], [V('v3', -0.4), ...at('cover', 1.3)], [V('v3', 0.8), ...WHOLE], [V('v4', -0.8), ...WHOLE]];
  for (const k of [4, 5, 6, 7, 8, 9, 10]) { const t = STEP[k]; KEYS.push([t - .55, ...at(k)]); const nx = k < 10 ? STEP[k + 1] : T.parts; KEYS.push([nx - 1.0, ...at(k)]); }
  KEYS.push([T.parts - .2, ...at('parts', .76)], [T.soa - 1.0, ...at('parts', .76)], [T.soa - .2, ...at('soa', .76)], [T.end - .5, ...at('soa', .76)], [T.end + 1.0, ...ENDV], [FILM_DUR + 1, ...ENDV]);
}
function cam(t) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = eio(seg(t, a[0], b[0]));
  const za = Math.log(a[3]), zb = Math.log(b[3]), z = Math.exp(lerp(za, zb, k));
  // pan in screen space so a zoom keeps the path straight
  return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z };
}
let CM = null;
const S = (x, y) => [(x - CM.x) * CM.z + W / 2, (y - CM.y) * CM.z + H / 2];
const PG = (k, x, y) => { const [ox, oy] = cellO(k); return [ox + x, oy + y]; };
const view = (k, x, y, s) => { const p = S(...PG(k, x, y)); return makeView({ cx: p[0], cy: p[1], s: s * CM.z }); };

// ---------------- text register (readcheck) ----------------
let TXT = new Map();
function note(g, id, text, x, y) {
  if (g.globalAlpha < .5) return; const m = g.measureText(text), w = m.width, a = m.actualBoundingBoxAscent || 0, d = m.actualBoundingBoxDescent || 0;
  const al = g.textAlign, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
  TXT.set(id, { id, text, x0, y0: y - a, x1: x0 + w, y1: y + d });
}
export const texts = () => [...TXT.values()];
function label(g, k, txt, x, y, size, a = 1, weight = 600, col = PAL.ink, align = 'left') {
  if (a <= 0) return; const [sx, sy] = S(...PG(k, x, y));
  g.save(); g.globalAlpha = clamp(a); g.fillStyle = col; g.textAlign = align; g.textBaseline = 'alphabetic'; g.font = `${weight} ${size * CM.z}px ${FONT.num}`; g.fillText(txt, sx, sy);
  note(g, k + ':' + txt + ':' + x, txt, sx, sy); g.restore();
}
function rbox(g, k, x, y, w, h, r, fill, a = 1) { if (a <= 0) return; const [sx, sy] = S(...PG(k, x, y)); g.save(); g.globalAlpha = clamp(a); roundRect(g, sx, sy, w * CM.z, h * CM.z, r * CM.z, fill, LW); g.restore(); }

// a drawing appears as line art first (fills = paper), then in colour over it
let LAY = null, NOW = 0;
function appear(g, t0, fn) {
  const a = seg(NOW, t0, t0 + .45), b = seg(NOW, t0 + .36, t0 + .86);
  if (a <= 0) return; if (b >= 1) { fn(g); return; }
  if (!LAY) { LAY = document.createElement('canvas'); LAY.width = W; LAY.height = H; }
  const lg = LAY.getContext('2d'); lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, 0, W, H); setFillOverride(PAL.paper); fn(lg); setFillOverride(null);
  g.save(); g.globalAlpha = ss(a); g.drawImage(LAY, 0, 0); g.restore();
  if (b > 0) { lg.clearRect(0, 0, W, H); fn(lg); g.save(); g.globalAlpha = ss(b); g.drawImage(LAY, 0, 0); g.restore(); }
}
function mixPal(a, b, k) { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), o = {};
  for (const key of ['top', 'z', 'x']) { const p = h(a[key]), q = h(b[key]); o[key] = '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); } return o; }
const NEW = (t0) => mixPal(PAL.neu, PAL.part, ss(seg(NOW, t0 + 3.2, t0 + 4.0)));   // new in this step: yellow, then white once fitted

// ---------------- small drawings (cm, y up) ----------------
function machine(v, o = {}) {
  box(v, [-45, 0, -35], [45, 92, 35], PAL.part);
  box(v, [-30, 52, 35], [30, 80, 36.5], { top: '#3a3936', z: '#3a3936', x: '#3a3936' });            // screen
  box(v, [-34, 22, 35], [-10, 30, 36.5], PAL.metal); box(v, [-4, 22, 35], [20, 30, 36.5], PAL.metal); // two slots
}
function people(v, list) { for (const [x, z, face, look, pose] of list) person(v, (pose || stand)([x, z], face, look)); }

// ---------------- cells ----------------
function stepHead(g, k, t0) {
  const a = ss(seg(NOW, t0 - .2, t0 + .3));
  label(g, k, String(k), 40, 170, 150, a, 700);
  label(g, k, NAME[k], 40, 228, 40, ss(seg(NOW, t0 + .2, t0 + .6)), 600);
  label(g, k, PH[k], CW - 40, 80, 30, a * .9, 700, '#6B6862', 'right');
}
function cover(g) {
  const a = ss(seg(NOW, .3, .9)), k = 'cover';
  label(g, k, 'AI security frameworks, explained', 40, 90, 36, a, 600, '#6B6862');
  label(g, k, 'ISO/IEC 42001', 36, 200, 110, a, 700);
  label(g, k, 'AI management system', 40, 260, 40, ss(seg(NOW, .8, 1.3)), 500, '#6B6862');
  appear(g, 1.1, (lg) => { const v = view(k, 360, 640, 2.4); machine(v); people(v, [[120, -90, 200, 'b'], [-70, 95, -70, 'a']]); v.flush(lg); });
  // the certificate (v2): a sheet with a blue tick stamp
  const c = ss(seg(NOW, T.cert, T.cert + .5));
  if (c > 0) { rbox(g, k, 640, 360, 380, 290, 14, '#FFFFFF', c);
    label(g, k, 'Certified', 680, 430, 40, c, 700); for (let i = 0; i < 3; i++) { const [x0, y0] = S(...PG(k, 680, 470 + i * 34)); g.save(); g.globalAlpha = c; g.fillStyle = '#CFCBC2'; g.fillRect(x0, y0, 230 * CM.z, 10 * CM.z); g.restore(); }
    const st = ss(seg(NOW, T.cert + .5, T.cert + .8)); if (st > 0) { const [x, y] = S(...PG(k, 950, 590)); g.save(); g.globalAlpha = st; g.strokeStyle = PAL.blue; g.lineWidth = 5 * CM.z; g.beginPath(); g.arc(x, y, 52 * CM.z * (1.4 - .4 * eo(st)), 0, 7); g.stroke(); g.restore(); tick(g, x, y, 56 * CM.z, 8 * CM.z); } }
}
function step4(g) { const k = 4, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 560, 580, 1.9);
    box(v, [-120, 0, -95], [120, 2, 95], NEW(t0));                          // the scope: a yellow plate under the organisation
    box(v, [-50, 2, -40], [50, 80, 40], PAL.part); box(v, [-20, 80, -15], [20, 100, 15], PAL.part);
    people(v, [[175, -30, 180, 'a'], [-40, 160, -90, 'b'], [110, 150, -120, 'a']]); v.flush(lg); }); }
function step5(g) { const k = 5, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 560, 600, 2.2);
    box(v, [-60, 0, -30], [60, 74, 30], PAL.part); box(v, [-20, 74, -14], [20, 76, 14], NEW(t0));   // the desk, the AI policy on it
    people(v, [[-15, -70, 90, 'b']]); v.flush(lg); }); }
function step6(g) { const k = 6, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 560, 640, 2.0);
    box(v, [-80, 0, -5], [80, 130, 5], PAL.part);                          // the risk board
    const sh = ss(seg(NOW, t0 + 2.4, t0 + 3.6));
    [[105, 110], [80, 70], [55, lerp(140, 50, sh)]].forEach(([y, L], i) => box(v, [-70, y - 8, 5], [-70 + L, y + 8, 9], i === 2 ? NEW(t0) : PAL.metal, { bias: 200 }));
    people(v, [[140, -70, 200, 'a']]); v.flush(lg); }); }
function step7(g) { const k = 7, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 520, 620, 2.1);
    box(v, [-70, 0, -18], [70, 6, 18], PAL.part); box(v, [-70, 60, -18], [70, 66, 18], PAL.part); box(v, [-70, 6, -18], [-64, 60, 18], PAL.part); box(v, [64, 6, -18], [70, 60, 18], PAL.part);
    [-58, -44, -30, -16, 2].forEach((x, i) => box(v, [x, 66, -14], [x + (i === 4 ? 16 : 12), 96 - (i % 2) * 6, 14], i === 4 ? NEW(t0) : PAL.part));
    people(v, [[110, -85, 190, 'b', read]]); v.flush(lg); }); }
function step8(g) { const k = 8, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 520, 620, 2.2); machine(v);
    box(v, [52, 0, -20], [55, 50, 15], NEW(t0), { xf: (p) => [p[0] + (p[1]) * .25, p[1], p[2]] });   // the impact assessment, leaning on it
    people(v, [[115, -90, 200, 'a']]); v.flush(lg); }); }
function step9(g) { const k = 9, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 400, 620, 2.2); machine(v); people(v, [[105, -95, 200, 'b', read]]); v.flush(lg); });
  const a = ss(seg(NOW, t0 + 1.4, t0 + 1.9));
  if (a > 0) { const sp = S(...PG(k, 420, 470)), mc = S(...PG(k, 840, 430));
    g.save(); g.globalAlpha = a; magnifier(g, sp, mc[0], mc[1], 190 * CM.z, (gg) => {
      const r = 120 * CM.z, cx = mc[0], cy = mc[1] + 40 * CM.z; gg.lineWidth = LW * 1.2; gg.strokeStyle = PAL.ink;
      gg.beginPath(); gg.arc(cx, cy, r, Math.PI, 0); gg.stroke();
      for (let i = 0; i <= 6; i++) { const an = Math.PI + i * Math.PI / 6; gg.beginPath(); gg.moveTo(cx + Math.cos(an) * r * .82, cy + Math.sin(an) * r * .82); gg.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); gg.stroke(); }
      const an = Math.PI + Math.PI * lerp(.2, .72, eo(seg(NOW, t0 + 2.0, t0 + 3.2))); gg.lineWidth = LW * 2; gg.beginPath(); gg.moveTo(cx, cy); gg.lineTo(cx + Math.cos(an) * r * .78, cy + Math.sin(an) * r * .78); gg.stroke();
      gg.fillStyle = PAL.ink; gg.beginPath(); gg.arc(cx, cy, 9 * CM.z, 0, 7); gg.fill();
    }, { spotR: 40 * CM.z }); g.restore(); } }
function step10(g) { const k = 10, t0 = STEP[k]; stepHead(g, k, t0);
  appear(g, t0 + .3, (lg) => { const v = view(k, 540, 640, 2.2); machine(v);
    const u = ss(seg(NOW, t0 + .8, t0 + 1.8)); if (u > 0) turnArrow(v, [0, 100, 0], [0, 1, 0], [1, 0, 0], 85, -.4, -.4 + 4.6 * u, 16, { fill: NOW < t0 + 4 ? PAL.neu.z : PAL.ink });
    people(v, [[-110, 70, -20, 'a']]); v.flush(lg); }); }
function parts(g) {
  const k = 'parts', t0 = T.parts, a = ss(seg(NOW, t0, t0 + .5)); if (a <= 0) return;
  label(g, k, 'Annex A', 40, 110, 72, a, 700); label(g, k, 'Reference controls', 40, 160, 34, a, 500, '#6B6862');
  label(g, k, '38×', 2*CW + GX - 40, 120, 96, ss(seg(NOW, t0 + 1.0, t0 + 1.5)), 700, PAL.ink, 'right');
  const bx = 40, by = 220, bw = 2 * CW + GX - 80, bh = 500, cw = bw / 9;
  rbox(g, k, bx, by, bw, bh, 22, '#FFFFFF', a);
  ANNEX.forEach(([id, nm, n], i) => {
    const b = ss(seg(NOW, t0 + .8 + i * .3, t0 + 1.2 + i * .3)); if (b <= 0) return;
    const x = bx + cw * i;
    if (i) { const [x0, y0] = S(...PG(k, x, by + 30)), [, y1] = S(...PG(k, x, by + bh - 30)); g.save(); g.globalAlpha = b; dashed(g, [x0, y0], [x0, y1], { dash: [2, 8] }); g.restore(); }
    label(g, k, n + '×', x + 26, by + 70, 42, b, 700);
    label(g, k, id, x + 26, by + bh - 40, 34, b, 700);
    const nmA = nm.split(' '), mid = Math.ceil(nmA.length / 2);
    label(g, k, nmA.slice(0, mid).join(' '), x + 26, by + bh - 116, 20, b, 500, '#4a4740'); label(g, k, nmA.slice(mid).join(' '), x + 26, by + bh - 88, 20, b, 500, '#4a4740');
    const v = view(k, x + cw / 2, by + 290, 1.7); const hi = ss(seg(NOW, t0 + .8 + i * .3, t0 + 1.2 + i * .3)) * (1 - ss(seg(NOW, t0 + 4.4, t0 + 5.2)));
    for (let j = 0; j < n; j++) { const col = j % 3, row = Math.floor(j / 3), x0 = -32 + col * 24 - row * 4, z0 = -10 + row * 26;
      box(v, [x0, 0, z0], [x0 + 18, 8 + (i % 3) * 4, z0 + 18], hi > .5 ? PAL.neu : PAL.part); }
    g.save(); g.globalAlpha = b; v.flush(g); g.restore();
  });
}
function soa(g) {
  const k = 'soa', t0 = T.soa, a = ss(seg(NOW, t0, t0 + .5)); if (a <= 0) return;
  label(g, k, 'Statement of Applicability', 40, 110, 64, a, 700);
  label(g, k, 'Every Annex A control: applied, or left out with a reason', 40, 160, 32, a, 500, '#6B6862');
  const bx = 40, by = 210, bw = 2 * CW + GX - 80, rh = 52;
  rbox(g, k, bx, by, bw, 9 * rh + 40, 16, '#FFFFFF', a);
  ANNEX.forEach(([id, nm], i) => {
    const b = ss(seg(NOW, t0 + .6 + i * .35, t0 + .9 + i * .35)); if (b <= 0) return;
    const y = by + 52 + i * rh, out = i === 8;
    label(g, k, id, bx + 30, y + 8, 28, b, 700); label(g, k, nm, bx + 150, y + 8, 28, b, 500);
    const [tx, ty] = S(...PG(k, bx + 1240, y)); g.save(); g.globalAlpha = b; (out ? cross : tick)(g, tx, ty, 30 * CM.z, 6 * CM.z); g.restore();
    label(g, k, out ? 'one control left out: no external customers (example)' : 'applied', bx + 1290, y + 8, 26, b, 500, out ? PAL.red : '#4a4740');
  });
}
function pdca(g) {
  const a = ss(seg(NOW, T.loop, T.loop + .6)) * (1 - ss(seg(NOW, V('v4', -0.4), V('v4', 0.2))));
  if (a <= 0) return;
  const big = (k, s) => { const c = cellC(k); label(g, String(k), s, CW / 2, CH / 2 + 60, 170, a * .9, 700, '#C9C4B8', 'center'); };
  big(5, 'PLAN'); big(8, 'DO'); big(9, 'CHECK'); big(10, 'ACT');
  const P = (k, x, y) => S(...PG(k, x, y));
  g.save(); g.globalAlpha = a;
  arrow2(g, [P(10, CW / 2, -40), P(10, CW / 2, -GY + 60), P(4, CW / 2 - 300, CH + 70)], 22 * CM.z * 2.2, { headW: 60 * CM.z * 2.2, headL: 52 * CM.z * 2.2 });
  g.restore();
}
function endBlock(g) {
  const e = ss(seg(NOW, T.logo, T.logo + .6)); if (e <= 0 || !LOGO) return;
  const [x, y] = S(PAGE.w - 900, PAGE.h + 40), w = 620 * CM.z * 1.4, h = LOGO.height / LOGO.width * w;
  g.save(); g.globalAlpha = e; g.drawImage(LOGO, x, y, w, h); g.fillStyle = '#4a4740'; g.font = `600 ${56 * CM.z * 1.4}px ${FONT.num}`; g.textBaseline = 'alphabetic';
  g.fillText('timeplus.com', x + 10, y + h + 70 * CM.z * 1.4); note(g, 'tp', 'timeplus.com', x + 10, y + h + 70 * CM.z * 1.4); g.restore();
  const m = ss(seg(NOW, T.end + 1.2, T.end + 1.8));
  if (m > 0) { const [mx, my] = S(0, PAGE.h + 40); g.save(); g.globalAlpha = m; g.fillStyle = PAL.ink; g.font = `700 ${72 * CM.z * 1.4}px ${FONT.num}`; g.textBaseline = 'top';
    g.fillText('Run the loop. Use the parts list.', mx, my); note(g, 'moral', 'Run the loop. Use the parts list.', mx, my + 60); g.restore(); }
}
let LOGO = null; { const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }

// ---------------- paper and subtitles ----------------
let PAPER = null;
function paperTex() { const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d'); g.fillStyle = PAL.paper; g.fillRect(0, 0, 1024, 1024);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i++) { const x = r() * 1024, y = r() * 1024, an = r() * Math.PI, l = 4 + r() * 16; g.strokeStyle = r() < .5 ? 'rgba(120,105,80,0.05)' : 'rgba(255,255,255,0.22)'; g.lineWidth = .6 + r() * .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l * .4); g.stroke(); }
  return c; }
function paper(g) { if (!PAPER) PAPER = paperTex(); const z = CM.z, ox = ((-CM.x * z + W / 2) % 1024 + 1024) % 1024, oy = ((-CM.y * z + H / 2) % 1024 + 1024) % 1024;
  for (let x = ox - 1024; x < W; x += 1024) for (let y = oy - 1024; y < H; y += 1024) g.drawImage(PAPER, x, y); }
function subs(g, t) {
  const v = VO.find(v => t >= v.t - .15 && t < v.t + v.d + .35); if (!v) return;
  const o = ss(seg(t, v.t - .15, v.t)) * (1 - ss(seg(t, v.t + v.d + .2, v.t + v.d + .35)));
  g.save(); g.globalAlpha = o; g.font = `500 32px ${FONT.num}`; const w = g.measureText(v.sub).width;
  g.fillStyle = 'rgba(244,241,234,.92)'; g.fillRect(70, 990, w + 50, 56);
  g.fillStyle = '#F2C230'; g.fillRect(70, 994, 8, 48); g.fillStyle = 'rgba(30,29,27,.86)'; g.textBaseline = 'alphabetic'; g.fillText(v.sub, 96, 1030); g.restore();
}

// ---------------- the film ----------------
export function setup() { buildKeys(); }
export function render(g, t) {
  NOW = t; TXT = new Map(); CM = cam(t); setLW(clamp(2.6 * Math.pow(CM.z, .55), .7, 6.5));
  g.setTransform(1, 0, 0, 1, 0, 0); paper(g);
  // the step frames are printed thin lines; each appears as its step comes up (all of them for the whole-page view at v3)
  const show = (k) => k === 'cover' ? 1 : k === 'parts' ? (NOW > T.parts - .5 ? 1 : 0) : k === 'soa' ? (NOW > T.soa - .5 ? 1 : 0) : ss(seg(NOW, Math.min(STEP[k] - .6, V('v3', .6)), Math.min(STEP[k] - .2, V('v3', 1.4))));
  for (const k of Object.keys(SLOT)) { const a = show(k); if (a <= 0) continue; const [x, y] = S(...cellO(k)); const w = (WIDE(k) ? 2 * CW + GX : CW) * CM.z;
    g.save(); g.globalAlpha = a; g.strokeStyle = '#C9C4B8'; g.lineWidth = 2; g.strokeRect(x, y, w, CH * CM.z); g.restore(); }
  pdca(g);
  cover(g); step4(g); step5(g); step6(g); step7(g); step8(g); step9(g); step10(g); parts(g); soa(g); endBlock(g);
  subs(g, t);
}
export function events() {
  const C = [['score_marimba', 0], ['title', .4], ['tick0', T.cert + .5], ['mv0', V('v3', -0.4)], ['pulse0', T.loop],
    ...[4, 5, 6, 7, 8, 9, 10].flatMap(k => [['mv' + k, STEP[k] - .55], ['pop' + k, STEP[k] + .3]]),
    ['mv11', T.parts - .2], ...ANNEX.map((_, i) => ['node' + i, T.parts + .8 + i * .3]), ['mv12', T.soa - .2], ...ANNEX.map((_, i) => ['tick' + (i + 1), T.soa + .6 + i * .35]),
    ['sil0', V('v11', -0.9)], ['turn', V('v11', -0.1)], ['done', T.end + 1.2], ['pop99', T.logo]];
  return C.filter(c => c[1] < FILM_DUR).map(([name, t]) => ({ t, type: 'cue', name }));
}
