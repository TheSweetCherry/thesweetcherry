/* shared doll drawing kit — used by dressup.js and makeover.js */
window.DollKit = (() => {
const NS = 'http://www.w3.org/2000/svg';

/* ---------- body geometry (viewBox 0 0 300 720) ---------- */
const table = t => y => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) { if (y <= t[i][0]) { const [y0, v0] = t[i - 1], [y1, v1] = t[i]; return v0 + (v1 - v0) * (y - y0) / (y1 - y0) } } return t[t.length - 1][1] };
const T_HW = table([[160,10],[164,15],[168,27],[172,37],[178,44],[190,43],[205,40],[220,35],[245,28],[266,24],[285,29],[305,36],[322,38],[345,38]]);
const L_CX = table([[345,131],[485,135],[642,138]]);
const L_HW = table([[345,19],[380,18],[430,15],[485,11],[520,11.5],[560,10],[600,8],[642,6]]);
const A_CX = table([[170,114],[230,103],[300,98],[380,95],[416,95]]);
const A_HW = table([[170,10],[200,9],[240,8],[290,7],[330,6.5],[372,5.5],[385,7],[400,7],[410,5.5],[418,2]]);
const tL = (y, p = 0) => 150 - T_HW(y) - p, tR = (y, p = 0) => 150 + T_HW(y) + p;
const legO = (y, p = 0) => L_CX(y) - L_HW(y) - p, legI = (y, p = 0) => L_CX(y) + L_HW(y) + p;
const armO = (y, p = 0) => A_CX(y) - A_HW(y) - p, armI = (y, p = 0) => A_CX(y) + A_HW(y) + p;
const span = (a, b, s = 10) => { const r = []; const d = a < b ? s : -s; for (let y = a; a < b ? y < b : y > b; y += d) r.push(y); r.push(b); return r };
const mir = pts => pts.map(([x, y, c]) => [300 - x, y, c]);
const r1 = n => Math.round(n * 10) / 10;

/* smooth closed path through points; a point with 3rd value true is a sharp corner */
function smooth(pts, closed = true) {
  const n = pts.length; if (n < 2) return '';
  const P = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
const P = (pts, fill, stroke, extra = '') => `<path d="${smooth(pts)}" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" ${extra}/>`;
const L = (pts, stroke, w = 1.4, extra = '') => `<path d="${smooth(pts, false)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

/* ---------- garment builders ---------- */
function sleeve(side, y0, y1, p, fill, stroke, cuff) {
  let pts = [...span(y0, y1, 12).map(y => [armO(y, p), y]), [armO(y1, p), y1, 1], [armI(y1, p), y1, 1], ...span(y1, y0 + 22, 12).map(y => [armI(y, p), y])];
  if (side === 'R') pts = mir(pts);
  let s = P(pts, fill, stroke);
  if (cuff) { let c = [[armO(y1 - 9, p + 1), y1 - 9], [armI(y1 - 9, p + 1), y1 - 9], [armI(y1, p + 1), y1, 1], [armO(y1, p + 1), y1, 1]]; if (side === 'R') c = mir(c); s += P(c, cuff, stroke) }
  return s;
}
function bothSleeves(y0, y1, p, fill, stroke, cuff) { return sleeve('L', y0, y1, p, fill, stroke, cuff) + sleeve('R', y0, y1, p, fill, stroke, cuff) }

function neckPts(neck) {
  switch (neck) {
    case 'turtle': return [[160, 166], [161, 140], [150, 136], [139, 140], [140, 166]];
    case 'v': return [[156, 167], [150, 205, 1], [144, 167]];
    case 'scoop': return [[162, 168], [150, 190], [138, 168]];
    default: return [[159, 166], [150, 174], [141, 166]];
  }
}
/* upper body piece: neckline -> hem, optional flare below waist */
function bodice({ neck = 'crew', hem = 300, p = 2, flare = 0, top = 170, hemCurve = 0 }) {
  const edge = y => { let x = tL(y, p); if (y > 322 && flare) x = tL(322, p) - flare * (y - 322) / (hem - 322); return x };
  let left;
  if (neck === 'strap' || neck === 'tube' || neck === 'halter') {
    const ty = neck === 'tube' ? 196 : 192;
    left = span(ty, hem, 10).map(y => [edge(y), y]);
    const right = mir(left).reverse();
    const hemPts = [[edge(hem), hem, 1], [150, hem + hemCurve], [300 - edge(hem), hem, 1]];
    const topPts = neck === 'halter' ? [[tR(ty, p), ty, 1], [157, 170], [150, 150, 1], [143, 170], [tL(ty, p), ty, 1]]
      : [[tR(ty, p), ty, 1], [150, ty + 7], [tL(ty, p), ty, 1]];
    return [...left.slice(0, -1), ...hemPts, ...right.slice(1, -1), ...topPts];
  }
  left = span(top, hem, 10).map(y => [edge(y), y]);
  const right = mir(left).reverse();
  return [...neckPts(neck).slice(-1), ...left.slice(0, -1), [edge(hem), hem, 1], [150, hem + hemCurve], [300 - edge(hem), hem, 1], ...right.slice(1), ...neckPts(neck).slice(0, -1)];
}
function pants({ waist = 300, hem = 648, p = 2, flare = 10, bootTop = null }) {
  const fl = y => { const h = bootTop ? Math.min(hem, bootTop) : hem; if (bootTop) return 0; return y > 470 ? flare * (y - 470) / (h - 470) : 0 };
  const H = bootTop ? Math.min(hem, bootTop + 8) : hem;
  const lo = [...span(waist, 345, 10).map(y => [tL(y, p), y]), ...span(355, H, 14).map(y => [legO(y, p) - fl(y), y])];
  const li = span(H, 356, 14).map(y => [legI(y, p) + Math.min(fl(y) * .3, 3), y]);
  const left = [...lo.slice(0, -1), [legO(H, p) - fl(H), H, 1], [legI(H, p) + Math.min(fl(H) * .3, 3), H, 1], ...li.slice(1), [150, 352, 1]];
  const right = mir(left.slice(0, -1)).reverse();
  return [[tL(waist, p), waist, 1], ...left.slice(1), ...right.slice(0, -1), [tR(waist, p), waist, 1]];
}
function skirtPts({ waist = 296, hem = 380, p = 3, flare = 14, curve = 4 }) {
  const edge = y => y <= 322 ? tL(y, p) : tL(322, p) - flare * (y - 322) / (hem - 322);
  const left = span(waist, hem, 10).map(y => [edge(y), y]);
  return [[edge(waist), waist, 1], ...left.slice(1, -1), [edge(hem), hem, 1], [150, hem + curve], [300 - edge(hem), hem, 1], ...mir(left.slice(1, -1)).reverse(), [300 - edge(waist), waist, 1]];
}
function coatPanels({ hem = 360, p = 5, gap = 6, flare = 6 }) {
  const edge = y => y <= 322 ? tL(y, p) : tL(322, p) - flare * (y - 322) / Math.max(1, hem - 322);
  const side = span(176, hem, 10).map(y => [edge(y), y]);
  const left = [[141, 164], [128, 168], ...side, [edge(hem), hem, 1], [150 - gap, hem, 1], [150 - gap, 236, 1], [141, 166, 1]];
  return [left, mir(left)];
}
function legPiece(side, top, p, extraTop = 0) {
  // boot shaft from top down to ankle, joined to a foot
  const out = span(top, 636, 12).map(y => [legO(y, p + (y < top + 14 ? extraTop : 0)), y]);
  const inn = span(636, top, 12).map(y => [legI(y, p + (y < top + 14 ? extraTop : 0)), y]);
  let pts = [[legO(top, p + extraTop), top, 1], ...out.slice(1), [legO(642, p) - 1, 648], [125 - p * .4, 668], [124 - p * .4, 676, 1], [140 + p * .4, 677, 1], [146 + p * .4, 664], [legI(636, p), 640], ...inn.slice(1, -1), [legI(top, p + extraTop), top, 1]];
  return side === 'R' ? mir(pts) : pts;
}
function footPts(side, p = 0) {
  let pts = [[131 - p, 640], [128 - p, 656], [125 - p, 668], [127 - p, 676], [133, 677 + p * .3], [140 + p, 674], [145 + p, 664], [145.5 + p, 650], [144 + p, 640]];
  return side === 'R' ? mir(pts) : pts;
}

const DEFS = `
<pattern id="pPlaid" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#a3183f"/><rect x="0" y="9" width="24" height="6" fill="#5a0b23" opacity=".75"/><rect x="9" y="0" width="6" height="24" fill="#5a0b23" opacity=".75"/><rect x="0" y="11.3" width="24" height="1.4" fill="#ffe2c8" opacity=".8"/><rect x="11.3" y="0" width="1.4" height="24" fill="#ffe2c8" opacity=".8"/><rect x="0" y="2" width="24" height="1" fill="#1a0610" opacity=".5"/><rect x="2" y="0" width="1" height="24" fill="#1a0610" opacity=".5"/></pattern>
<pattern id="pPlaidSoft" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#c5304f"/><rect x="0" y="8" width="22" height="6" fill="#1d1d2a" opacity=".55"/><rect x="8" y="0" width="6" height="22" fill="#1d1d2a" opacity=".55"/><rect x="0" y="10.5" width="22" height="1" fill="#f5e6c0"/><rect x="10.5" y="0" width="1" height="22" fill="#f5e6c0"/></pattern>
<pattern id="pLeo" width="34" height="30" patternUnits="userSpaceOnUse"><rect width="34" height="30" fill="#d9a76a"/><g fill="none" stroke="#3a2216" stroke-width="2.6" stroke-linecap="round"><path d="M5 6c3-3 7-2 8 1M8 11c-3 1-5-1-5-3"/><path d="M22 4c3 0 5 2 5 5M20 9c0 2 2 3 4 3"/><path d="M14 20c2-3 6-3 8 0M15 25c2 1 5 1 6-1"/><path d="M2 22c2-2 5-1 5 1M30 20c2 1 3 3 2 5"/></g><g fill="#7a4a26"><ellipse cx="9" cy="8" rx="2.4" ry="1.8"/><ellipse cx="24" cy="8" rx="2" ry="1.8"/><ellipse cx="18" cy="22" rx="2.5" ry="1.7"/></g></pattern>
<pattern id="pKnit" width="12" height="10" patternUnits="userSpaceOnUse"><rect width="12" height="10" fill="#f3e6d2"/><path d="M0 0l3 5 3-5M6 0l3 5 3-5M0 5l3 5 3-5M6 5l3 5 3-5" fill="none" stroke="#d8c3a4" stroke-width="1.2"/></pattern>
<pattern id="pCable" width="20" height="18" patternUnits="userSpaceOnUse"><rect width="20" height="18" fill="#f1e3cf"/><path d="M4 0c4 4 4 5 0 9s-4 5 0 9M16 0c-4 4-4 5 0 9s4 5 0 9" fill="none" stroke="#d2b994" stroke-width="2"/><path d="M10 0v18" stroke="#e0ccad" stroke-width="1"/></pattern>
<pattern id="pRib" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#2f5d3f"/><rect width="1.6" height="10" fill="#244a32"/></pattern>
<pattern id="pCord" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#b98352"/><rect width="2" height="10" fill="#a87244"/></pattern>
<pattern id="pDenim" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#5a7fb0"/><path d="M0 6L6 0" stroke="#4b6d9a" stroke-width="1.4"/></pattern>
<pattern id="pDenimL" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#86a6cf"/><path d="M0 6L6 0" stroke="#7495c0" stroke-width="1.2"/></pattern>
<pattern id="pSeqG" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e0b453"/><circle cx="2" cy="2" r="1.6" fill="#fff1bd"/><circle cx="6" cy="6" r="1.6" fill="#b9892c"/></pattern>
<pattern id="pSeqB" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#1e1a24"/><circle cx="2" cy="2" r="1.5" fill="#6f6680"/><circle cx="6" cy="6" r="1.5" fill="#3b3447"/></pattern>
<pattern id="pSilver" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#cfdcec"/><circle cx="2" cy="2" r="1.5" fill="#fff"/><circle cx="6" cy="6" r="1.5" fill="#a9bdd6"/></pattern>
<pattern id="pVelvet" width="40" height="60" patternUnits="userSpaceOnUse"><rect width="40" height="60" fill="#7c1232"/><path d="M8 0c6 20-6 40 0 60M28 0c-6 20 6 40 0 60" stroke="#a8244d" stroke-width="5" fill="none" opacity=".55"/></pattern>
<pattern id="pFuzz" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#f7a9c6"/><path d="M1 2l2 1M5 5l2-1M3 7l1-2" stroke="#fff" stroke-width=".9" opacity=".7"/></pattern>
<pattern id="pSherpa" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#f3e9da"/><circle cx="2" cy="2" r="1.8" fill="#e4d6c0"/><circle cx="7" cy="6" r="1.8" fill="#e4d6c0"/></pattern>
<pattern id="pQuilt" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#1f1b22"/><path d="M0 0H12M0 0V12" stroke="#3d3544" stroke-width="1.4"/></pattern>
<radialGradient id="gBlush"><stop offset="0" stop-color="#ff6f9a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6f9a" stop-opacity="0"/></radialGradient>`;
const fuzzyEdge = (pts, r, fill, stroke) => pts.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`).join('');

/* ---------- shared hair (styles, dye, highlights, bangs, bling) ---------- */
/* ---------- colour helpers ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
/* ---------- hair ---------- */
const HAIR_COLORS = [
  { id: 'platinum', n: 'platinum', c: '#f3ecdc' }, { id: 'blonde', n: 'blonde', c: '#f2cf72' }, { id: 'caramel', n: 'caramel', c: '#c98d4e' },
  { id: 'brown', n: 'brown', c: '#6b3e26' }, { id: 'darkbrown', n: 'dark brown', c: '#3b2316' }, { id: 'black', n: 'black', c: '#1d1820' },
  { id: 'auburn', n: 'auburn', c: '#b5452c' }, { id: 'pink', n: 'bubblegum pink', c: '#f59cc8', fun: 'pink' }, { id: 'lavender', n: 'lavender', c: '#c4a6ee', fun: 'purple' },
  { id: 'blue', n: 'icy blue', c: '#8ab8f0', fun: 'icy' }, { id: 'red', n: 'cherry red', c: '#c4173f', fun: 'red' },
];
const hc = id => { const h = HAIR_COLORS.find(x => x.id === id) || HAIR_COLORS[1]; return { c: h.c, s: mix(h.c, '#140810', .5), hi: mix(h.c, '#ffffff', .45) } };
const HIGHLIGHTS = [
  { id: 'none', n: 'no highlights' }, { id: 'blonde', n: 'blonde streaks', c: '#f7df95' }, { id: 'pink', n: 'pink streaks', c: '#ff7fb6' },
  { id: 'blue', n: 'blue streaks', c: '#6fa8ff' }, { id: 'purple', n: 'purple streaks', c: '#a77cf0' },
  { id: 'chunky', n: 'chunky blonde (so 2002)', c: '#f7e2a6', chunky: true }, { id: 'chunkypink', n: 'chunky pink', c: '#ff8cc2', chunky: true },
];
const HAIR_STYLES = [
  { id: 'straight', n: 'long + sleek',
    back: [[150, 44], [114, 50], [100, 84], [102, 140], [100, 210], [102, 262, 1], [198, 262, 1], [200, 210], [198, 140], [200, 84], [186, 50]],
    front: [[106, 100], [106, 66], [126, 48], [150, 44], [174, 48], [194, 66], [194, 100], [186, 84], [176, 64], [158, 54], [150, 58], [142, 54], [124, 64], [114, 84]],
    extra: [[[107, 92], [114, 80], [119, 140], [114, 200], [112, 236, 1], [104, 236, 1], [104, 160]], [[193, 92], [186, 80], [181, 140], [186, 200], [188, 236, 1], [196, 236, 1], [196, 160]]] },
  { id: 'waves', n: 'big waves',
    back: [[150, 44], [112, 52], [96, 86], [98, 128], [92, 168], [96, 210], [88, 248], [100, 282], [124, 292], [150, 286], [176, 292], [200, 282], [212, 248], [204, 210], [208, 168], [202, 128], [204, 86], [188, 52]],
    front: [[106, 104], [104, 70], [124, 48], [152, 44], [180, 50], [196, 74], [194, 106], [186, 96], [180, 72], [164, 60], [140, 74], [124, 84], [117, 102], [118, 136], [112, 176], [118, 214], [108, 236], [98, 210], [102, 170], [100, 134]],
    extra: [[[194, 106], [196, 140], [200, 180], [196, 220], [188, 236], [182, 210], [186, 176], [182, 136], [183, 104]]] },
  { id: 'pony', n: 'high pony',
    back: [[166, 46], [190, 30], [210, 40], [214, 80], [222, 130], [214, 180], [224, 214], [206, 232], [198, 196], [204, 150], [196, 104], [186, 70]],
    front: [[110, 100], [106, 70], [122, 50], [150, 44], [176, 48], [192, 64], [194, 96], [186, 80], [172, 68], [150, 64], [132, 70], [118, 84]], band: [186, 46] },
  { id: 'spacebuns', n: 'space buns',
    back: [], buns: [[116, 44], [184, 44]],
    front: [[108, 100], [106, 70], [124, 50], [150, 44], [176, 50], [194, 70], [192, 100], [184, 80], [168, 64], [150, 60], [132, 64], [116, 80]],
    extra: [[[112, 82], [118, 88], [116, 130], [120, 160], [114, 164], [110, 128]], [[188, 82], [182, 88], [184, 130], [180, 160], [186, 164], [190, 128]]] },
  { id: 'pigtails', n: 'pigtails',
    back: [], tails: true,
    front: [[108, 100], [106, 68], [124, 50], [150, 44], [176, 50], [194, 68], [192, 100], [184, 80], [168, 62], [151, 56], [149, 56], [132, 62], [116, 80]] },
  { id: 'curls', n: 'big curls',
    back: [[150, 38], [118, 40], [94, 62], [88, 96], [80, 128], [86, 160], [80, 196], [92, 226], [116, 238], [150, 232], [184, 238], [208, 226], [220, 196], [214, 160], [220, 128], [212, 96], [206, 62], [182, 40]],
    front: [[104, 108], [98, 76], [112, 50], [136, 40], [156, 40], [182, 46], [200, 70], [200, 108], [190, 92], [184, 74], [170, 66], [158, 74], [146, 64], [130, 72], [118, 84], [114, 100]], curls: true },
  { id: 'bob', n: 'flippy bob',
    back: [[150, 44], [112, 50], [96, 82], [96, 126], [88, 150], [104, 150, 1], [196, 150, 1], [212, 150], [204, 126], [204, 82], [188, 50]],
    front: [[100, 140], [98, 84], [114, 54], [146, 44], [178, 50], [198, 78], [202, 140], [212, 152], [194, 150, 1], [186, 120], [182, 88], [170, 68], [150, 76], [128, 72], [118, 96], [114, 128], [108, 152, 1], [88, 152]] },
];
const HAIR_BLING = [{ id: 'none', n: 'nothing' }, { id: 'butterflies', n: 'butterfly clips' }, { id: 'headband', n: 'headband' }, { id: 'bandana', n: 'bandana' }, { id: 'stars', n: 'star clips' }];
function hairParts(st, id) {
  const H = HAIR_STYLES.find(h => h.id === st.hair) || HAIR_STYLES[0], col = hc(st.color);
  const hp = (pts, extra = '') => `<path d="${smooth(pts)}" fill="${col.c}" stroke="${col.s}" stroke-width="1.8" ${extra}/>`;
  const hl = HIGHLIGHTS.find(h => h.id === st.hl);
  let back = '', front = '';
  if (H.back.length) back += hp(H.back);
  if (H.buns) back += H.buns.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${col.c}" stroke="${col.s}" stroke-width="1.8"/><path d="M${x - 12} ${y - 4}q12-10 24 0M${x - 10} ${y + 6}q10 6 20 0" stroke="${col.s}" fill="none" stroke-width="1.2"/>`).join('');
  if (H.tails) back += [[[114, 92], [100, 120], [92, 170], [96, 220], [108, 250], [112, 214], [110, 170], [118, 120]], [[186, 92], [200, 120], [208, 170], [204, 220], [192, 250], [188, 214], [190, 170], [182, 120]]].map(p => hp(p)).join('');
  const BG = BANGS.find(b => b.id === (st.bangs || 'none'));
  const frontShapes = [H.front, ...(H.extra || []), ...((BG && BG.pts) || [])];
  front += frontShapes.map(p => hp(p)).join('');
  if (H.curls) front += [[100, 120], [96, 150], [104, 180], [92, 196], [200, 120], [204, 150], [196, 180], [208, 196], [120, 54], [150, 42], [180, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${col.c}" stroke="${col.s}" stroke-width="1.4"/>`).join('');
  if (H.tails) front += `<circle cx="114" cy="96" r="5" fill="#f07aa8"/><circle cx="186" cy="96" r="5" fill="#f07aa8"/>`;
  if (H.band) front += `<ellipse cx="${H.band[0]}" cy="${H.band[1]}" rx="6" ry="8" fill="#f07aa8" stroke="#b13c75" stroke-width="1.4" transform="rotate(30 ${H.band[0]} ${H.band[1]})"/>`;
  front += L([[132, 58], [150, 52], [168, 58]], col.hi, 3, 'opacity=".55"');
  // highlights, kept inside the hair with a clip
  if (hl && hl.id !== 'none') {
    const cf = `hf${id}`, cb = `hb${id}`;
    const clipF = `<clipPath id="${cf}">${frontShapes.map(p => `<path d="${smooth(p)}"/>`).join('')}</clipPath>`;
    const lines = hl.chunky ? [[[124, 50], [116, 80], [113, 140], [110, 240]], [[176, 50], [184, 80], [187, 140], [190, 240]]] : [[[150, 44], [132, 58], [118, 90], [112, 140], [108, 220]], [[150, 44], [140, 52], [128, 72]], [[150, 44], [168, 58], [182, 90], [188, 140], [192, 220]], [[150, 44], [160, 52], [172, 72]], [[150, 44], [122, 54], [108, 80]], [[150, 44], [178, 54], [192, 80]]];
    front += clipF + `<g clip-path="url(#${cf})">${lines.map(l => L(l, hl.c, hl.chunky ? 14 : 5, 'opacity=".95"')).join('')}</g>`;
    if (H.back.length) back += `<clipPath id="${cb}"><path d="${smooth(H.back)}"/></clipPath><g clip-path="url(#${cb})">${[96, 108, 192, 204, 120, 180].map(x => L([[x, 60], [x - 2, 160], [x + 2, 300]], hl.c, hl.chunky ? 12 : 5, 'opacity=".85"')).join('')}</g>`;
  }
  // bling
  const b = st.bling;
  if (b === 'butterflies') front += [[128, 62, -20], [172, 62, 20], [118, 80, -30]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0c-8-8-14-2-10 4 3 4 8 2 10-4zM0 0c8-8 14-2 10 4-3 4-8 2-10-4z" fill="${['#ff7fb6', '#8ab8f0', '#a77cf0'][i]}" stroke="#fff" stroke-width="1"/></g>`).join('');
  if (b === 'headband') front += L([[108, 84], [114, 60], [132, 46], [150, 42], [168, 46], [186, 60], [192, 84]], '#f07aa8', 6);
  if (b === 'bandana') front += `<path d="M104 78Q150 30 196 78L196 70Q150 26 104 70Z" fill="#c4173f" stroke="#7d0f28" stroke-width="1.4"/>` + [116, 132, 150, 168, 184].map(x => `<circle cx="${x}" cy="${62 - Math.abs(x - 150) * .18}" r="2" fill="#fff"/>`).join('');
  if (b === 'stars') front += [[124, 66], [134, 56], [176, 66]].map(([x, y]) => `<text x="${x}" y="${y}" font-size="13" text-anchor="middle" fill="#ffe27a" stroke="#c99a2e" stroke-width=".6">★</text>`).join('');
  return { back, front };
}

const BANGS = [
  { id: 'none', n: 'no bangs' },
  { id: 'blunt', n: 'blunt bangs', pts: [[[110, 92], [111, 66], [128, 51], [150, 47], [172, 51], [189, 66], [190, 92], [184, 83, 1], [168, 84, 1], [150, 85, 1], [132, 84, 1], [116, 83, 1]]] },
  { id: 'side', n: 'side-swept', pts: [[[110, 98], [109, 66], [127, 50], [154, 45], [178, 51], [192, 70], [191, 94], [182, 74], [166, 63], [146, 69], [128, 80], [117, 94]]] },
  { id: 'curtain', n: 'curtain bangs', pts: [[[150, 50], [132, 55], [116, 70], [110, 104], [118, 96], [127, 80], [140, 67], [150, 62]], [[150, 50], [168, 55], [184, 70], [190, 104], [182, 96], [173, 80], [160, 67], [150, 62]]] },
  { id: 'wispy', n: 'wispy bangs', pts: [[[112, 90], [112, 64], [129, 51], [150, 47], [171, 51], [188, 64], [188, 90], [182, 80], [176, 88], [169, 79], [162, 87], [155, 79], [148, 87], [141, 79], [134, 87], [127, 79], [120, 88], [116, 80]]] },
];

/* ---------- shared winter/Y2K pieces (drawings) ---------- */
const furArms = p => fuzzyEdge([...span(176, 368, 14).map(y => [armO(y, p), y]), ...span(176, 368, 14).map(y => [300 - armO(y, p), y])], 5, '#fbf8f4', '#efe7dc');
const WEAR = {
  sequintop: () => L([[138, 193], [133, 172]], '#6f88a8', 1.6) + L([[162, 193], [167, 172]], '#6f88a8', 1.6) + P(bodice({ neck: 'strap', hem: 266, p: 1.5, hemCurve: 6 }), 'url(#pSilver)', '#6f88a8'),
  velvetcorset: () => L([[138, 193], [133, 172]], '#7d0f28', 1.6) + L([[162, 193], [167, 172]], '#7d0f28', 1.6) + P(bodice({ neck: 'strap', hem: 278, p: 1.5, hemCurve: 8 }), '#b3123a', '#7d0f28') + [206, 222, 238, 254].map(y => L([[146, y], [154, y + 8]], '#ffd6e0', 1.2) + L([[154, y], [146, y + 8]], '#ffd6e0', 1.2)).join('') + L([[132, 214], [134, 270]], '#e0476b', 2, 'opacity=".5"'),
  fuzzycrop: () => bothSleeves(172, 372, 5, 'url(#pFuzz)', '#c7638b', '#f590b5') + P(bodice({ neck: 'scoop', hem: 262, p: 5 }), 'url(#pFuzz)', '#c7638b'),
  fairisle: () => bothSleeves(172, 372, 4, '#dce9fb', '#5d7fae', '#5d93e6') + P(bodice({ neck: 'crew', hem: 300, p: 4 }), '#dce9fb', '#5d7fae') + `<rect x="${tL(214, 4)}" y="210" width="${tR(214, 4) - tL(214, 4)}" height="18" fill="#5d93e6"/>` + [126, 140, 154, 168].map(x => `<text x="${x}" y="224" font-size="12" fill="#fff" text-anchor="middle">❄</text>`).join('') + L([[tL(240, 4), 240], [tR(240, 4), 240]], '#f07aa8', 2, 'stroke-dasharray="4 3"'),
  leomini: () => P(skirtPts({ waist: 292, hem: 366, flare: 6, curve: 2 }), 'url(#pLeo)', '#6b4422'),
  leatherflares: c => P(pants({ waist: 300, hem: 662, p: 2.5, flare: 14, bootTop: c.bootTop }), '#1c181f', '#000') + L([[132, 360], [133, 560]], '#4a4452', 2, 'opacity=".7"') + L([[168, 360], [167, 560]], '#4a4452', 2, 'opacity=".7"'),
  skater: () => P(skirtPts({ waist: 282, hem: 356, flare: 30, curve: 5 }), '#fff', '#9fb6dc') + [-30, -15, 0, 15, 30].map(o => L([[150 + o * .7, 296], [150 + o * 1.3, 356]], '#cddcf3', 1.2)).join(''),
  santadress: () => P(bodice({ neck: 'tube', hem: 372, p: 2, flare: 18, hemCurve: 3 }), '#c4173f', '#7d0f28') + fuzzyEdge(span(tL(196, 2), tR(196, 2), 6).map(x => [x, 198]), 5, '#fff', '#e8dfe8') + fuzzyEdge(span(tL(322, 2) - 18, tR(322, 2) + 18, 6).map(x => [x, 375]), 5.5, '#fff', '#e8dfe8'),
  goldmini: () => P(bodice({ neck: 'halter', hem: 360, p: 1.5, flare: 8, hemCurve: 2 }), 'url(#pSeqG)', '#9a6f1f'),
  knitdress: () => bothSleeves(172, 372, 4, 'url(#pKnit)', '#a8916f', '#e6d6bd') + P(bodice({ neck: 'turtle', hem: 400, p: 4, flare: 8, hemCurve: 3 }), 'url(#pKnit)', '#a8916f'),
  furcoat: () => { const [a, b] = coatPanels({ hem: 420, p: 9, gap: 9, flare: 14 }); return bothSleeves(170, 368, 9, '#fbf8f4', '#cfc5b8') + furArms(9) + P(a, '#fbf8f4', '#cfc5b8') + P(b, '#fbf8f4', '#cfc5b8') + fuzzyEdge([...a, ...b].filter((_, i) => i % 2 === 0), 6, '#fbf8f4', '#efe7dc') },
  leojacket: () => { const [a, b] = coatPanels({ hem: 306, p: 8, gap: 10, flare: 0 }); return bothSleeves(170, 366, 7, 'url(#pLeo)', '#6b4422', '#c99556') + P(a, 'url(#pLeo)', '#6b4422') + P(b, 'url(#pLeo)', '#6b4422') + fuzzyEdge([[124, 170], [132, 176], [138, 190], [140, 206], [176, 170], [168, 176], [162, 190], [160, 206], [116, 168], [184, 168], [150, 162]], 7, '#d9a76a', '#9b6a3c') },
  furshrug: () => { const [a, b] = coatPanels({ hem: 214, p: 7, gap: 16, flare: 0 }); return bothSleeves(170, 286, 7, '#ffc0db', '#d46a9a') + P(a, '#ffc0db', '#d46a9a') + P(b, '#ffc0db', '#d46a9a') + fuzzyEdge([...a, ...b], 5.5, '#ffc0db', '#f08cb8') + fuzzyEdge(span(armO(286, 8), armI(286, 8), 5).map(x => [x, 286]).concat(span(300 - armI(286, 8), 300 - armO(286, 8), 5).map(x => [x, 286])), 5, '#ffc0db', '#f08cb8') },
  lilacpuffer: () => { const [a, b] = coatPanels({ hem: 286, p: 10, gap: 3, flare: 0 }); return bothSleeves(170, 370, 9, '#cdb6f4', '#7b5bb3', '#b79be8') + [214, 250, 286, 330].map(y => L([[armO(y, 9), y], [armI(y, 9), y]], '#7b5bb3', 1.2) + L([[300 - armO(y, 9), y], [300 - armI(y, 9), y]], '#7b5bb3', 1.2)).join('') + P(a, '#cdb6f4', '#7b5bb3') + P(b, '#cdb6f4', '#7b5bb3') + [204, 236, 266].map(y => L([[tL(y, 10), y], [147, y + 2]], '#7b5bb3', 1.2) + L([[tR(y, 10), y], [153, y + 2]], '#7b5bb3', 1.2)).join('') },
  camelfur: () => { const [a, b] = coatPanels({ hem: 446, p: 6, gap: 6, flare: 16 }); return bothSleeves(170, 368, 5, '#c8945e', '#7c5530') + P(a, '#c8945e', '#7c5530') + P(b, '#c8945e', '#7c5530') + P([[tL(272, 7), 266, 1], [tR(272, 7), 266, 1], [tR(272, 7), 276, 1], [tL(272, 7), 276, 1]], '#b5844f', '#7c5530') + fuzzyEdge([[120, 168], [128, 176], [136, 188], [142, 204], [180, 168], [172, 176], [164, 188], [158, 204], [112, 166], [188, 166], [150, 160], [132, 162], [168, 162]], 8, '#f6efe4', '#d9ccb8') },
  furboots: () => ['L', 'R'].map(s => P(legPiece(s, 556, 10), '#fbf8f4', '#cfc5b8')).join('') + fuzzyEdge(span(legO(556, 12), legI(556, 12), 5).map(x => [x, 556]).concat(span(300 - legI(556, 12), 300 - legO(556, 12), 5).map(x => [x, 556])), 6.5, '#fff', '#e2d9cc'),
  leoboots: () => ['L', 'R'].map(s => { const h = s === 'L' ? [[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]] : mir([[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]]); return P(h, '#3a2216', '#000') + P(legPiece(s, 486, 3), 'url(#pLeo)', '#6b4422') }).join(''),
  skates: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return L(m([[136, 680], [136, 692]]), '#9aa4b6', 2) + L(m([[118, 694], [152, 694]]), '#c9d2df', 3) + P(legPiece(s, 596, 4), '#fff', '#9fb6dc') + [606, 618, 630].map(y => L(m([[132, y], [144, y + 3]], ), '#f07aa8', 1.2)).join('') }).join(''),
  furhat: () => P([[108, 76, 1], [110, 40], [126, 26], [150, 22], [174, 26], [190, 40], [192, 76, 1]], '#fbf8f4', '#cfc5b8') + fuzzyEdge([[108, 74], [114, 56], [116, 40], [126, 28], [138, 23], [150, 21], [162, 23], [174, 28], [184, 40], [186, 56], [192, 74], [120, 76], [134, 78], [150, 78], [166, 78], [180, 76]], 7, '#fbf8f4', '#efe7dc'),
  earmuffs: () => L([[112, 92], [118, 56], [150, 38], [182, 56], [188, 92]], '#c4517f', 4) + `<circle cx="112" cy="98" r="15" fill="url(#pFuzz)" stroke="#c4517f" stroke-width="1.6"/><circle cx="188" cy="98" r="15" fill="url(#pFuzz)" stroke="#c4517f" stroke-width="1.6"/>`,
  beanie: () => P([[108, 80], [112, 54], [130, 38], [150, 34], [170, 38], [188, 54], [192, 80, 1]], '#9cc4ec', '#4c7fd0') + P([[106, 70, 1], [194, 70, 1], [196, 86, 1], [104, 86, 1]], '#7fb0ee', '#4c7fd0') + `<circle cx="150" cy="28" r="12" fill="#fff" stroke="#cddcf3"/>`,
  stole: () => fuzzyEdge(span(108, 192, 7).map(x => [x, 174 + Math.abs(x - 150) * .12]), 9, '#fbf8f4', '#efe7dc') + fuzzyEdge(span(114, 186, 8).map(x => [x, 184 + Math.abs(x - 150) * .1]), 8, '#fbf8f4', '#efe7dc'),
  leobag: () => L([[198, 398], [214, 376], [232, 396]], '#3a2216', 2.6) + P([[190, 394, 1], [240, 394, 1], [242, 430, 1], [188, 430, 1]], 'url(#pLeo)', '#6b4422') + `<rect x="210" y="402" width="10" height="6" rx="1" fill="#e3b54f"/>`,
};

return { WEAR, hex, toHex, mix, HAIR_COLORS, hc, HIGHLIGHTS, HAIR_STYLES, HAIR_BLING, BANGS, hairParts, NS, table, T_HW, L_CX, L_HW, A_CX, A_HW, tL, tR, legO, legI, armO, armI, span, mir, r1, smooth, P, L, sleeve, bothSleeves, neckPts, bodice, pants, skirtPts, coatPanels, legPiece, footPts, DEFS, fuzzyEdge };
})();
