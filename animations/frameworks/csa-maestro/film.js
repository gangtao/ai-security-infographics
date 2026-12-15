// CSA MAESTRO intro: Exploded Teardown. An "agent system" built as a seven-layer device, lit like a packshot and taken
// apart on one axis: one threat per layer, then a weakness in layer 3 travelling up through 4–7 (cross-layer).
// Facts: the repo's data/maestro.js and the MAESTRO page (7 layers, 50 layer threats, 5 cross-layer, 6 process steps).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { makePost } from '/core/three/post.js';
import { clamp, lerp, seg, ss, eio, eo, track } from '/core/lib.js';

const W = 1920, H = 1080;
const ACC = '#D53F8C', INK = '#f1efe9', DIM = 'rgba(241,239,233,.62)';
const SANS = '"Inter", sans-serif', MONO = '"JBMono", monospace';
const v = (id, dt = 0) => V(id, dt), ve = (id, dt = 0) => VE(id, dt);

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(26, W / H, 5, 5000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: 2, ao: true, aoRadius: 6, aoThickness: 6, aoScale: 1.4, aoAmt: .6 });
post.bloom.strength = .35; post.bloom.radius = .5; post.bloom.threshold = 1.2;
post.vig.uniforms.amt.value = .32; post.vig.uniforms.contrast.value = .08; post.vig.uniforms.warm.value = .1;
{
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d');
  const gr = g.createRadialGradient(960, 470, 60, 960, 520, 1250);
  gr.addColorStop(0, '#34363a'); gr.addColorStop(.45, '#232528'); gr.addColorStop(1, '#0d0e10');
  g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
}
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45;
RectAreaLightUniformsLib.init();
const key = new THREE.DirectionalLight('#fff1e2', 1.6);
key.castShadow = true; key.shadow.mapSize.set(4096, 4096);
Object.assign(key.shadow.camera, { left: -260, right: 260, top: 320, bottom: -120, near: 40, far: 1600 });
key.shadow.bias = -.0003; key.shadow.normalBias = .15; key.shadow.radius = 5; key.shadow.blurSamples = 16;
scene.add(key, key.target);
const rim = new THREE.RectAreaLight('#dfe9ff', 4.5, 320, 120); scene.add(rim);
const top = new THREE.RectAreaLight('#ffffff', .5, 400, 400); scene.add(top);
const sweep = new THREE.RectAreaLight('#ffffff', 0, 30, 300); scene.add(sweep);
scene.add(new THREE.HemisphereLight('#c9d3e0', '#1a1712', .18));
const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({ color: '#000000', opacity: .4 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

// ---------- materials ----------
const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };
const M = {
  slab: ['#2b2d31', '#33363b', '#3a3d43', '#2f3237', '#383b40', '#2c2e33', '#41444a'].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, metalness: .75, clearcoat: .2, clearcoatRoughness: .5 })),
  edge: new THREE.MeshStandardMaterial({ color: '#8d9096', roughness: .3, metalness: 1 }),
  mold: new THREE.MeshPhysicalMaterial({ color: '#17181a', roughness: .6, clearcoat: .08 }),
  gold: new THREE.MeshStandardMaterial({ color: '#d9b46a', roughness: .28, metalness: 1 }),
  steel: new THREE.MeshStandardMaterial({ color: '#c9ccd0', roughness: .25, metalness: 1 }),
  white: new THREE.MeshPhysicalMaterial({ color: '#e6e3dc', roughness: .55, sheen: .2, sheenRoughness: .8 }),
  grey: new THREE.MeshPhysicalMaterial({ color: '#6b6f76', roughness: .6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#0d1116', roughness: .12, clearcoat: 1, metalness: .2 }),
  rubber: new THREE.MeshStandardMaterial({ color: '#1b1b1c', roughness: .92 }),
};
const hot = () => new THREE.MeshStandardMaterial({ color: '#c9ccd0', roughness: .35, metalness: .4, emissive: ACC, emissiveIntensity: 0 });

// ---------- the device: seven slabs (layer 1 at the bottom), each with its own parts ----------
const SW = 170, SD = 116, ST = 6, PITCH = 11, GAP = 40;          // slab size, thickness, assembled pitch, exploded pitch
const NAMES = ['Foundation models', 'Data operations', 'Agent frameworks', 'Deployment and infrastructure', 'Evaluation and observability', 'Security and compliance', 'Agent ecosystem'];
const THREAT = ['Adversarial examples', 'Data poisoning', 'Compromised framework components', 'Compromised container images', 'Manipulated evaluation metrics', 'Evasion of security agents', 'Agent impersonation'];
const LY = [];
function roundedSlab(w, d, h, r) {
  const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -d / 2); s.lineTo(w / 2 - r, -d / 2); s.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); s.lineTo(w / 2, d / 2 - r);
  s.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); s.lineTo(-w / 2 + r, d / 2); s.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); s.lineTo(-w / 2, -d / 2 + r); s.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .8, bevelThickness: .8, bevelSegments: 3, curveSegments: 16 }); g.rotateX(-Math.PI / 2); g.translate(0, .8, 0); return g;
}
const SLAB = roundedSlab(SW, SD, ST - 1.6, 9);
const box = (w, h, d, m, x, y, z, g) => { const o = sh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); o.position.set(x, y + h / 2, z); g.add(o); return o; };
const cyl = (r, h, m, x, y, z, g, seg = 32) => { const o = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m)); o.position.set(x, y + h / 2, z); g.add(o); return o; };
for (let k = 0; k < 7; k++) {
  const g = new THREE.Group(); scene.add(g);
  g.add(sh(new THREE.Mesh(SLAB, M.slab[k])));
  const L = { g, anchor: new THREE.Vector3(), hot: null, k };
  const y = ST;
  // a machined index notch on the front edge: k+1 small steel dots
  for (let i = 0; i <= k; i++) cyl(1.2, .6, M.steel, -SW / 2 + 12 + i * 5, y - .1, SD / 2 - 6, g, 12);
  if (k === 0) {                                                // foundation model: one big chip
    box(64, 3, 44, M.mold, 0, y, 0, g); for (let i = 0; i < 14; i++) for (const s of [-1, 1]) { box(2, 1, 4, M.gold, -28 + i * 4.3, y, s * 24, g); }
    L.hot = hot(); box(16, .5, 16, L.hot, 0, y + 3, 0, g); L.anchor.set(0, y + 3.5, 0);
    box(26, 2, 18, M.grey, 55, y, -28, g); box(18, 2, 18, M.grey, -58, y, 30, g);
  } else if (k === 1) {                                         // data operations: a field of data cylinders
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const isHot = i === 4 && j === 1; const m = isHot ? (L.hot = hot()) : M.white; cyl(6.5, 3, m, -66 + i * 22, y, -33 + j * 22, g); if (isHot) L.anchor.set(-66 + i * 22, y + 3, -33 + j * 22); }
  } else if (k === 2) {                                         // agent frameworks: interlocking modules; one is a third-party library
    box(60, 3, 40, M.grey, -42, y, -18, g); box(40, 3.5, 30, M.white, 30, y, -26, g); box(44, 3, 34, M.mold, -36, y, 30, g);
    L.hot = hot(); box(36, 3.5, 30, L.hot, 40, y, 26, g); L.anchor.set(40, y + 3.5, 26);
    for (let i = 0; i < 5; i++) box(2, 1, 12, M.gold, 16 + i * 4, y, 4, g);
  } else if (k === 3) {                                         // deployment: a row of ribbed containers
    for (let i = 0; i < 5; i++) { const isHot = i === 2; const m = isHot ? (L.hot = hot()) : M.white; const x = -64 + i * 32;
      box(26, 3.5, 70, m, x, y, 0, g); for (let r = 0; r < 6; r++) box(27, .6, 1.2, M.grey, x, y + 3.5, -28 + r * 11, g); if (isHot) L.anchor.set(x, y + 4, 0); }
  } else if (k === 4) {                                         // evaluation and observability: three gauges and a screen
    for (let i = 0; i < 3; i++) { const x = -52 + i * 52; cyl(17, 2, M.steel, x, y, -16, g, 48); cyl(15, 2.3, M.glass, x, y, -16, g, 48);
      const needle = i === 1 ? (L.hot = hot()) : M.white; const n = box(2, .6, 13, needle, x, y + 2.3, -16 - 5, g); n.geometry.translate(0, 0, 0); n.rotation.y = i === 1 ? -.9 : .4 - i * .3; if (i === 1) L.anchor.set(x, y + 3, -16); }
    box(120, 2, 22, M.glass, 0, y, 34, g); for (let i = 0; i < 12; i++) box(6, .4, 4 + (i * 37 % 13), M.steel, -52 + i * 9.5, y + 2, 34, g);
  } else if (k === 5) {                                         // security and compliance: sentinel posts around a badge
    for (const [x, z, i] of [[-62, -38, 0], [62, -38, 1], [-62, 38, 2], [62, 38, 3]]) { const m = i === 1 ? (L.hot = hot()) : M.steel; cyl(5, 3.5, m, x, y, z, g, 24); if (i === 1) L.anchor.set(x, y + 3.5, z); }
    const hex = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 3, 6), M.white); sh(hex); hex.position.set(0, y + 1.5, 0); g.add(hex);
    box(54, 1, 3, M.grey, 0, y, -38, g); box(54, 1, 3, M.grey, 0, y, 38, g);
  } else {                                                      // agent ecosystem: agents (domes) linked by rods; one impostor
    const pts = [[-56, -26], [-10, -34], [40, -24], [-40, 24], [8, 30], [58, 26]];
    pts.forEach(([x, z], i) => { const isHot = i === 5; const m = isHot ? (L.hot = hot()) : M.white;
      const d = sh(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m)); d.position.set(x, y, z); g.add(d); cyl(11, .8, M.steel, x, y - .4, z, g, 32); if (isHot) L.anchor.set(x, y + 10, z); });
    for (const [a, b] of [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [1, 4], [2, 5]]) { const A = pts[a], B = pts[b], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const r = sh(new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, l, 8), M.steel)); r.rotation.z = Math.PI / 2; r.rotation.y = -Math.atan2(B[1] - A[1], B[0] - A[0]); r.position.set((A[0] + B[0]) / 2, y + 2.5, (A[1] + B[1]) / 2); g.add(r); }
  }
  LY.push(L);
}
// the cross-layer pulse: a light rod rising from the library in layer 3 through layers 4–7
const beamMat = new THREE.MeshStandardMaterial({ color: '#000000', emissive: ACC, emissiveIntensity: 3, transparent: true, opacity: 0 });
const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 16), beamMat); scene.add(beam);

// ---------- timing ----------
const T = { explode: v('v3', 0.6), reassemble: v('v14', 0.3), cross: v('v12', 0.4), endCard: ve('v14', 0.3) };
const STEP = NAMES.map((_, k) => v('v' + (4 + k)));
const LIFT = 2.2, STAG = .22;
function layerY(k, t) {
  const up = eio(seg(t, T.explode + (6 - k) * STAG, T.explode + (6 - k) * STAG + LIFT));
  const dn = eio(seg(t, T.reassemble + k * STAG, T.reassemble + k * STAG + LIFT));
  const e = up * (1 - dn), fl = e * 1.1 * Math.sin(t * 1.9 + k) * (1 - seg(t, STEP[0] - .6, STEP[0]) + seg(t, v('v11'), v('v11', .6)));
  let open = 0; for (let f = 0; f < k; f++) { const nx = STEP[f + 1] ?? v('v11', -0.6); open = Math.max(open, eio(seg(t, STEP[f] - .7, STEP[f] + .3)) * (1 - eio(seg(t, nx - 1.0, nx - .1)))); }
  return k * PITCH + k * (GAP - PITCH) * e + fl + 70 * open;
}
const hotAmt = (k, t) => { const a = STEP[k]; let x = Math.min(seg(t, a + .8, a + 1.4), 1 - seg(t, STEP[k] + 5.5, STEP[k] + 6.2));
  if (k === 2) x = Math.max(x, Math.min(seg(t, T.cross - .3, T.cross + .3), 1 - seg(t, v('v13', 0), v('v13', .8))));
  if (k >= 3) { const r = T.cross + 1.0 + (k - 3) * .7; x = Math.max(x, Math.min(seg(t, r, r + .4), 1 - seg(t, v('v13', 0), v('v13', .8)))); }
  return x; };

// ---------- camera: [t, az°, el°, dist, ty, fov] orbit around the stack's axis ----------
const EXY = k => k * GAP;
const CAMK = [
  [0, 26, 24, 560, 30, 26], [v('v2', 0), 38, 22, 520, 32, 26], [v('v3', 0.6), 44, 20, 540, 36, 26],
  [T.explode + 2.6, 32, 16, 880, 128, 26],
];
NAMES.forEach((_, k) => { const a = STEP[k], az = k % 2 ? 22 : 40; CAMK.push([a - .2, az, 30, 360, EXY(k) + 6, 26], [STEP[k + 1] ? STEP[k + 1] - 1.0 : v('v11', -0.6), az + 6, 30, 345, EXY(k) + 6, 26]); });
CAMK.push([v('v11', 0.8), 20, 14, 900, 128, 26], [v('v12', -0.2), 24, 14, 890, 128, 26], [v('v12', 1.0), 30, 18, 700, 170, 26], [v('v13', -0.3), 34, 18, 700, 170, 26],
  [v('v13', 1.2), 14, 12, 930, 128, 26], [T.reassemble - .1, 18, 12, 920, 128, 26], [T.reassemble + 3.5, 32, 22, 560, 34, 26], [FILM_DUR + 1, 40, 22, 540, 32, 26]);
CAMK.sort((a, b) => a[0] - b[0]);
const camTrack = track(CAMK.map(k => [k[0], k.slice(1)]));
function setCamera(t) {
  const [az, el, dist, ty, fov] = camTrack(t), A = az * Math.PI / 180, E = el * Math.PI / 180;
  camera.position.set(dist * Math.cos(E) * Math.sin(A), ty + dist * Math.sin(E), dist * Math.cos(E) * Math.cos(A)); camera.fov = fov; camera.lookAt(0, ty, 0);
  const fo = eio(seg(t, STEP[0] - 1.2, STEP[0])) * (1 - eio(seg(t, v('v11', -0.6), v('v11', 0.8))));
  camera.setViewOffset(W, H, lerp(-430, -160, eio(seg(t, v('v3', 0), v('v3', 1.6)))) + 330 * fo + 300 * eio(seg(t, T.reassemble + 1.5, T.reassemble + 3.5)), 0, W, H); camera.updateProjectionMatrix();
  post.dof.focus = dist; post.dof.aper = 520; post.dof.maxCoc = 10;
  const la = A - .9; key.position.set(-300 * Math.cos(la) + 80, 560, 300 * Math.sin(la) + 240); key.target.position.set(0, 80, 0);
  rim.position.set(320 * Math.sin(A + 2.6), 200, 320 * Math.cos(A + 2.6)); rim.lookAt(0, 90, 0);
  top.position.set(0, 600, 0); top.lookAt(0, 0, 0);
}

// ---------- overlay (labels hang on 3D points; subtitles, title and end card in screen space) ----------
const cv = document.getElementById('ov'), g = cv.getContext('2d');
let texts = [];
const v3 = new THREE.Vector3();
const proj = p => { v3.copy(p).project(camera); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H]; };
const fade = (t, a, d = .3) => ss(seg(t, a, a + d));
const note = (id, text, x0, y0, x1, y1) => texts.push({ id, text, x0: Math.max(0, x0), y0, x1: Math.min(W, x1), y1 });
function label(t, o) {                                           // dot + leader (diagonal, then horizontal) + index / name / spec
  const { t0, t1, a, lx, ly, idx, name, spec, specAcc, id, align = 'left', big = 1 } = o;
  const dl = eo(seg(t, t0, t0 + .4)), tx = fade(t, t0 + .2, .32), out = 1 - fade(t, t1 - .3, .3);
  if (dl <= 0 || out <= 0) return;
  const [ax, ay] = a, dir = align === 'left' ? 1 : -1, ex = lx - dir * 34;
  g.globalAlpha = out; g.fillStyle = INK; g.beginPath(); g.arc(ax, ay, 3.6, 0, 7); g.fill();
  g.strokeStyle = 'rgba(241,239,233,.35)'; g.lineWidth = 1; g.beginPath(); g.arc(ax, ay, 3.6 + 7 * dl, 0, 7); g.stroke();
  const s1 = Math.hypot(ex - ax, ly - ay), s2 = Math.abs(lx - dir * 14 - ex), len = (s1 + s2) * dl;
  g.strokeStyle = 'rgba(241,239,233,.75)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(ax, ay);
  if (len <= s1) g.lineTo(ax + (ex - ax) * len / s1, ay + (ly - ay) * len / s1); else { g.lineTo(ex, ly); g.lineTo(ex + dir * (len - s1), ly); } g.stroke();
  if (tx <= 0) return;
  g.globalAlpha = out * tx; const dx = (1 - tx) * 10 * dir; g.textAlign = align; g.textBaseline = 'alphabetic';
  if (idx) { g.fillStyle = ACC; g.font = `600 ${18 * big}px ${MONO}`; g.fillText(idx, lx + dx, ly - 30 * big); }
  g.fillStyle = INK; g.font = `500 ${34 * big}px ${SANS}`; g.fillText(name, lx + dx, ly + 6); let w = g.measureText(name).width;
  if (spec) { g.fillStyle = specAcc ? '#ff6fb1' : DIM; g.font = `500 ${24 * big}px ${MONO}`; g.fillText(spec, lx + dx, ly + 38 * big); w = Math.max(w, g.measureText(spec).width); }
  g.textAlign = 'left';
  if (tx > .99 && out > .99) { const x0 = align === 'left' ? lx : lx - w; note(id, name + (spec ? ' ' + spec : ''), x0, ly - 36 * big, x0 + w, ly + (spec ? 46 * big : 12)); }
}
function dimension(t, o) {                                        // a dimension line between two projected points, ticks, text beside it
  const { t0, t1, A, B, text, id, side = -1 } = o;
  const k = eo(seg(t, t0, t0 + .6)), out = 1 - fade(t, t1 - .3, .3); if (k <= 0 || out <= 0) return;
  const a = proj(A), b = proj(B), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  g.globalAlpha = out; g.strokeStyle = ACC; g.lineWidth = 1.6; g.beginPath(); g.moveTo(mx + (a[0] - mx) * k, my + (a[1] - my) * k); g.lineTo(mx + (b[0] - mx) * k, my + (b[1] - my) * k); g.stroke();
  for (const p of [a, b]) { g.beginPath(); g.moveTo(p[0] - 9 * k, p[1]); g.lineTo(p[0] + 9 * k, p[1]); g.stroke(); }
  const tA = fade(t, t0 + .4, .3); if (tA <= 0) return;
  g.globalAlpha = out * tA; g.font = `600 24px ${MONO}`; g.fillStyle = ACC; g.textAlign = side < 0 ? 'right' : 'left'; g.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => g.fillText(ln, mx + side * 22, my + (i - (lines.length - 1) / 2) * 32));
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (tA > .99 && out > .99) { const w = Math.max(...lines.map(l => g.measureText(l).width)), x0 = side < 0 ? mx - 22 - w : mx + 22; note(id, text.replace('\n', ' '), x0, my - lines.length * 16 - 4, x0 + w, my + lines.length * 16 + 4); }
}
let LOGO = null; { const im = new Image(); im.onload = () => { LOGO = im; }; im.src = 'assets/timeplus-logo.png'; }
function drawOverlay(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); texts = [];
  const P = (k, p) => { const L = LY[k]; return proj(new THREE.Vector3(p.x, p.y + L.g.position.y, p.z)); };
  // title (v1–v2)
  const ti = Math.min(fade(t, .4, .5), 1 - fade(t, v('v3', 0.2), .5));
  if (ti > 0) { g.globalAlpha = ti; g.fillStyle = DIM; g.font = `300 34px ${SANS}`; g.fillText('AI security frameworks, explained', 120, 170);
    g.fillStyle = INK; g.font = `600 140px ${SANS}`; g.fillText('MAESTRO', 112, 310);
    g.fillStyle = DIM; g.font = `500 24px ${MONO}`; g.fillText('Agentic AI threat modeling  ·  Cloud Security Alliance', 120, 362);
    const t2 = fade(t, 5.2, .4); g.globalAlpha = ti * t2; g.fillStyle = ACC; g.fillText('v1 · Feb 2025   ·   v2 expected mid-January 2027', 120, 400);
    if (ti > .99) { note('t1', 'AI security frameworks, explained', 120, 140, 640, 180); note('t2', 'MAESTRO', 112, 200, 760, 312); if (t2 > .99) note('t3', 'v1 · Feb 2025 · v2 expected mid-January 2027', 120, 380, 860, 408); } }
  // the seven names on the exploded stack (v3)
  for (let k = 0; k < 7; k++) { const t0 = T.explode + .5 + k * .14, t1 = STEP[0] + .3, L = LY[k], [ax, ay] = P(k, new THREE.Vector3(-SW / 2 + 8, ST, SD / 2 - 8));
    label(t, { t0, t1, a: [ax, ay], lx: 300, ly: ay + 8, idx: `L${k + 1}`, name: NAMES[k], id: 'n' + k, big: .78 }); }
  // one layer at a time (v4–v10)
  for (let k = 0; k < 7; k++) { const L = LY[k], [ax, ay] = P(k, L.anchor); const t0 = STEP[k] + .3, t1 = STEP[k + 1] ? STEP[k + 1] - .5 : v('v11', -.3);
    label(t, { t0, t1, a: [ax, ay], lx: 1400, ly: 280, idx: `LAYER ${k + 1}`, name: NAMES[k], id: 'l' + k });
    label(t, { t0: STEP[k] + .9, t1, a: [ax, ay], lx: 1400, ly: 440, name: 'Threat', spec: THREAT[k], specAcc: true, id: 'th' + k }); }
  // cross-layer (v12)
  { const [ax, ay] = P(2, LY[2].anchor); label(t, { t0: T.cross, t1: v('v13', -.2), a: [ax, ay], lx: 1560, ly: 760, idx: 'CROSS-LAYER', name: 'Supply chain attack', spec: 'layer 3 → layers 4, 5, 6, 7', specAcc: true, id: 'x' }); }
  // the counts, on the object (v13)
  { const L0 = LY[0], L6 = LY[6], L2 = LY[2]; const X = -SW / 2 - 30, Z = SD / 2;
    dimension(t, { t0: v('v13', .3), t1: T.reassemble + .3, A: new THREE.Vector3(X, L0.g.position.y, Z), B: new THREE.Vector3(X, L6.g.position.y + ST, Z), text: '7 LAYERS\n50 THREATS', id: 'd1' });
    dimension(t, { t0: at13('five'), t1: T.reassemble + .3, A: new THREE.Vector3(SW / 2 + 30, L2.g.position.y + ST, -Z), B: new THREE.Vector3(SW / 2 + 30, L6.g.position.y + ST, -Z), text: '5 CROSS-LAYER\nTHREATS', id: 'd2', side: 1 });
    const sp = fade(t, at13('six'), .4) * (1 - fade(t, T.reassemble, .3)); if (sp > 0) { g.globalAlpha = sp; g.font = `600 24px ${MONO}`; g.fillStyle = ACC; g.fillText('6 PROCESS STEPS', 1320, 900);
      g.fillStyle = DIM; g.font = `500 20px ${MONO}`; g.fillText('model it layer by layer, then across', 1320, 932); if (sp > .99) note('d3', '6 PROCESS STEPS model it layer by layer, then across', 1320, 878, 1760, 940); } }
  // end card
  const ec = fade(t, T.endCard, .6);
  if (ec > 0) { g.globalAlpha = ec; g.fillStyle = INK; g.font = `600 52px ${SANS}`; g.fillText('Layer by layer, then between the layers.', 120, 200); note('moral', 'Layer by layer, then between the layers.', 120, 160, 1080, 210);
    g.fillStyle = 'rgba(241,239,233,.94)'; g.beginPath(); g.roundRect(W - 120 - 520, 760, 520, 210, 14); g.fill();
    if (LOGO) { const w = 400, h = LOGO.height / LOGO.width * w; g.drawImage(LOGO, W - 120 - 460, 790, w, h); g.fillStyle = '#1d1e20'; g.font = `600 34px ${SANS}`; g.fillText('timeplus.com', W - 120 - 460, 790 + h + 50); note('tp', 'timeplus.com', W - 580, 790 + h + 20, W - 340, 790 + h + 60); } }
  // subtitles
  const s = VO.find(x => t >= x.t - .05 && t < x.t + x.d + .35); if (s && t < T.endCard) { const a = Math.min(1, (t - s.t + .05) / .15, (s.t + s.d + .35 - t) / .15); g.globalAlpha = a; g.font = `400 34px ${SANS}`;
    const w = g.measureText(s.sub).width; g.fillStyle = 'rgba(10,11,13,.72)'; g.beginPath(); g.roundRect(W / 2 - w / 2 - 26, H - 112, w + 52, 58, 8); g.fill();
    g.fillStyle = INK; g.textAlign = 'center'; g.fillText(s.sub, W / 2, H - 72); g.textAlign = 'left'; }
  g.globalAlpha = 1;
}
const at13 = w => { const x = VO.find(o => o.id === 'v13'), i = x.sub.toLowerCase().indexOf(w); return x.t + x.d * i / x.sub.length - .2; };

// ---------- events for the mixer ----------
const EV = [{ t: 0, type: 'cue', name: 'score_marimba' }, { t: .5, type: 'cue', name: 'title' }];
for (let k = 0; k < 7; k++) EV.push({ t: +(T.explode + (6 - k) * STAG).toFixed(3), type: 'cue', name: 'mv' + k }, { t: +(STEP[k] + 1.3).toFixed(3), type: 'cue', name: 'node' + k },
  { t: +(T.reassemble + k * STAG + LIFT).toFixed(3), type: 'cue', name: 'clasp' + k });
EV.push({ t: T.cross, type: 'cue', name: 'pulse0' }, { t: v('v11', -.6), type: 'cue', name: 'sil0' }, { t: v('v11', .4), type: 'cue', name: 'turn' }, { t: v('v14', .2), type: 'cue', name: 'done' });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = FILM_DUR; window.TEXTS = () => texts;

window.render = t => {
  for (let k = 0; k < 7; k++) { LY[k].g.position.y = layerY(k, t); if (LY[k].hot) LY[k].hot.emissiveIntensity = 2.6 * hotAmt(k, t); }
  const bp = eio(seg(t, T.cross + .6, T.cross + 3.6)), bo = Math.min(seg(t, T.cross + .5, T.cross + .9), 1 - seg(t, v('v13', 0), v('v13', .8)));
  const y0 = LY[2].g.position.y + ST + 3.5, y1 = lerp(y0, LY[6].g.position.y + ST + 6, bp); beam.scale.y = Math.max(.01, y1 - y0); beam.position.set(LY[2].anchor.x, (y0 + y1) / 2, LY[2].anchor.z); beamMat.opacity = bo * .9;
  const sw = seg(t, 0, 5); sweep.intensity = 3.0 * Math.sin(Math.PI * clamp(sw)) ** .7; sweep.position.set(lerp(140, -160, ss(sw)), 160, 140); sweep.lookAt(lerp(120, -140, ss(sw)), 40, 0);
  setCamera(t); post.composer.render(); drawOverlay(t);
};
await document.fonts.ready;
window.render(0);
window.READY = true;
