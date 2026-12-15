// MITRE ATLAS as a metro schematic (octilinear, G = 100 world units; x east, y south). One line runs through the sixteen
// tactics in matrix order (release 2026.11, data/atlas.js of the ai-security-infographics repo): eight on the top row
// left to right, a loop on the right, eight on the bottom row right to left.
// Stations: id: [x, y, name, sub, tier]
(function () {
const G = 100;
const T = [['RECO', 'Reconnaissance', 'AML.TA0002'], ['RESD', 'Resource Development', 'AML.TA0003'], ['ADAP', 'AI Attack Adaptation', 'AML.TA0001'],
  ['INIT', 'Initial Access', 'AML.TA0004'], ['MODL', 'AI Model Access', 'AML.TA0000'], ['EXEC', 'Execution', 'AML.TA0005'], ['PERS', 'Persistence', 'AML.TA0006'],
  ['PRIV', 'Privilege Escalation', 'AML.TA0012'], ['EVAS', 'Defense Evasion', 'AML.TA0007'], ['CRED', 'Credential Access', 'AML.TA0013'], ['DISC', 'Discovery', 'AML.TA0008'],
  ['LATR', 'Lateral Movement', 'AML.TA0015'], ['COLL', 'Collection', 'AML.TA0009'], ['C2', 'Command and Control', 'AML.TA0014'], ['EXFL', 'Exfiltration', 'AML.TA0010'],
  ['IMPC', 'Impact', 'AML.TA0011']];
const ST = {}, route = [];
T.forEach(([id, name, ta], k) => {
  const row = k < 8 ? 0 : 1, j = row ? 15 - k : k;
  ST[id] = [-12.6 + 3.6 * j, row ? 4 : -2, name, ta, 1];
  route.push(id);
  if (k === 7) route.push([14.6, -2], [16.6, 0], [16.6, 2], [14.6, 4]);
});
const LINES = [{ id: 'T', bullet: 'A', color: '#3B3F4A', route }];
function pt(it) {
  if (typeof it === 'string') { const s = ST[it]; if (!s) throw new Error('no station ' + it); return [s[0], s[1]]; }
  if (typeof it[0] === 'string') { const s = ST[it[0]]; return [s[0] + it[1], s[1] + it[2]]; }
  return [it[0], it[1]];
}
const sid = it => typeof it === 'string' ? it : (typeof it[0] === 'string' ? it[0] : null);
function expand(route) {
  const out = [], ids = []; let diagFirst = false;
  for (const it of route) {
    if (it === '/') { diagFirst = true; continue; }
    const p = pt(it);
    if (out.length) {
      const a = out[out.length - 1], dx = p[0] - a[0], dy = p[1] - a[1], ax = Math.abs(dx), ay = Math.abs(dy);
      if (ax > 1e-6 && ay > 1e-6 && Math.abs(ax - ay) > 1e-6) {
        const d = Math.min(ax, ay), sx = Math.sign(dx), sy = Math.sign(dy);
        out.push(diagFirst ? [a[0] + sx * d, a[1] + sy * d] : [p[0] - sx * d, p[1] - sy * d]); ids.push(null);
      }
    }
    out.push(p); ids.push(sid(it)); diagFirst = false;
  }
  return { pts: out, ids };
}
window.NET = { G, ST, LINES, WATER: [], LINKS: [], pt, sid, expand, ORDER: T.map(t => t[0]) };
})();
