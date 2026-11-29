/* =========================================================
   CHERRY NAIL SALON
   ========================================================= */
(() => {
const $ = id => document.getElementById(id);
const r1 = n => Math.round(n * 10) / 10;

/* ---------- options ---------- */
const POLISH = [
  { id: 'baby', n: 'baby pink', c: '#f7c3d6' }, { id: 'hot', n: 'hot pink', c: '#ff3d97' }, { id: 'cherry', n: 'cherry red', c: '#c8102e' }, { id: 'wine', n: 'wine', c: '#6e0f2c' },
  { id: 'lilac', n: 'lilac', c: '#c9a8f0' }, { id: 'grape', n: 'grape', c: '#6c3cb4' }, { id: 'icy', n: 'icy blue', c: '#a9d0f5' }, { id: 'cobalt', n: 'cobalt', c: '#2456c8' },
  { id: 'mint', n: 'mint', c: '#9fe3c2' }, { id: 'white', n: 'snow white', c: '#fbfbfd' }, { id: 'black', n: 'black', c: '#1b1820' }, { id: 'nude', n: 'nude', c: '#e8bfa8' },
  { id: 'gpink', n: 'pink glitter', c: '#ff8cc4', fill: 'url(#gPink)', g: 1 }, { id: 'gsilver', n: 'silver glitter', c: '#d8e2ee', fill: 'url(#gSilver)', g: 1 },
  { id: 'ggold', n: 'gold glitter', c: '#e8c15a', fill: 'url(#gGold)', g: 1 }, { id: 'holo', n: 'holographic', c: '#d9c8f5', fill: 'url(#gHolo)', g: 1 },
];
const PO = Object.fromEntries(POLISH.map(p => [p.id, p]));
const TIPS = [{ id: 'twhite', n: 'french tip', c: '#ffffff' }, { id: 'tpink', n: 'pink tip', c: '#ff7fb6' }, { id: 'tgold', n: 'gold tip', c: '#e8c15a' }, { id: 'tblack', n: 'black tip', c: '#1b1820' }];
const STICKERS = [{ id: 'heart', n: 'heart', s: '♥', c: '#ff3d97' }, { id: 'star', n: 'star', s: '★', c: '#ffd34d' }, { id: 'snow', n: 'snowflake', s: '❄', c: '#ffffff' }, { id: 'cherry', n: 'cherries', s: '🍒' }, { id: 'butterfly', n: 'butterfly', s: '🦋' }, { id: 'flower', n: 'flower', s: '✿', c: '#fff' }, { id: 'bow', n: 'bow', s: '🎀' }];
const GEMS = [{ id: 'pgem', n: 'pink gem', c: '#ff5fa8' }, { id: 'bgem', n: 'blue gem', c: '#5fa8ff' }, { id: 'pearl', n: 'pearl', c: '#fffaf0' }, { id: 'rhine', n: 'rhinestone', c: '#eaf6ff' }, { id: 'stud', n: 'gold stud', c: '#e3b54f' }];
const RINGS = [{ id: 'heartring', n: 'heart ring', band: '#d9d9e0', stone: '#ff4f93', shape: 'heart' }, { id: 'flowerring', n: 'flower ring', band: '#d9d9e0', stone: '#a77cf0', shape: 'flower' }, { id: 'goldband', n: 'gold band', band: '#e3b54f' }, { id: 'icering', n: 'ice ring', band: '#e8eef7', stone: '#8ec5ff', shape: 'gem' }, { id: 'moodring', n: 'mood ring', band: '#c9c9d4', stone: 'url(#gHolo)', shape: 'oval' }];
const SHAPES = [{ id: 'round', n: 'round' }, { id: 'square', n: 'square' }, { id: 'almond', n: 'almond' }, { id: 'coffin', n: 'coffin' }, { id: 'stiletto', n: 'stiletto' }];
const SKINS = ['#fde4d3', '#f1c7a6', '#d39a6a', '#a86b44', '#6e4128'];

const ORDERS = [
  { id: 'holiday', icon: '🎄', n: 'Holiday Party', ask: 'red + gold with lots of sparkle!', col: ['cherry', 'wine', 'ggold', 'gsilver', 'white'], deco: ['tgold', 'star', 'stud', 'rhine', 'snow'], shapes: ['almond', 'coffin', 'square'], len: 'long', ring: true },
  { id: 'snow', icon: '❄', n: 'Snow Princess', ask: 'icy blue, white + silver. snowflakes pls ❄', col: ['icy', 'white', 'gsilver', 'holo', 'cobalt'], deco: ['snow', 'rhine', 'pearl', 'bgem', 'twhite'], shapes: ['almond', 'stiletto', 'coffin'], len: 'long', ring: true },
  { id: 'valentine', icon: '💌', n: 'Galentine’s', ask: 'pinks + reds with little hearts', col: ['baby', 'hot', 'cherry', 'gpink', 'white'], deco: ['heart', 'tpink', 'pgem', 'bow'], shapes: ['almond', 'round', 'coffin'], len: 'any', ring: true },
  { id: 'popstar', icon: '🎤', n: 'Y2K Pop Star', ask: 'hot pink, glitter, butterflies + bling!!', col: ['hot', 'gpink', 'holo', 'lilac', 'baby'], deco: ['butterfly', 'rhine', 'pgem', 'star', 'heart'], shapes: ['coffin', 'stiletto', 'square'], len: 'long', ring: true },
  { id: 'goth', icon: '🖤', n: 'Goth Night', ask: 'black + deep purple, pointy', col: ['black', 'grape', 'wine', 'gsilver'], deco: ['tblack', 'stud', 'star', 'rhine'], shapes: ['stiletto', 'almond'], len: 'long', ring: true },
  { id: 'clean', icon: '🤍', n: 'Clean Girl', ask: 'short, natural, a french tip. simple!', col: ['nude', 'baby', 'white'], deco: ['twhite', 'pearl'], shapes: ['round', 'square', 'almond'], len: 'short', ring: false, minimal: true },
];

/* ---------- hands geometry ---------- */
// each finger: base point, length, width, rotation (deg). Left hand drawn, right hand mirrored.
const FINGERS = [
  { name: 'pinky', bx: 166, by: 292, len: 100, w: 30, rot: -10 },
  { name: 'ring', bx: 203, by: 274, len: 138, w: 34, rot: -4 },
  { name: 'middle', bx: 243, by: 270, len: 152, w: 36, rot: 0 },
  { name: 'index', bx: 282, by: 278, len: 132, w: 34, rot: 6 },
  { name: 'thumb', bx: 300, by: 366, len: 104, w: 38, rot: 48 },
];
const HANDS = [{ id: 'L', dx: 0, flip: false }, { id: 'R', dx: 0, flip: true }];

let S = blank(), tool = { type: 'polish', id: 'hot' }, order = ORDERS[Math.floor(Math.random() * ORDERS.length)], mood = 'idle';
function blank() { return { skin: SKINS[1], shape: 'round', len: 'short', nails: Array.from({ length: 10 }, () => ({ p: null, tip: null, st: null, gem: null })), rings: Array(10).fill(null) } }

function nailPath(nw, base, tip, shape) {
  const h = nw / 2, bb = `Q0 ${r1(base + 5)} ${-h} ${base}`;
  switch (shape) {
    case 'square': return `M${-h} ${base}L${-h} ${tip + 3}Q${-h} ${tip} ${-h + 3} ${tip}L${h - 3} ${tip}Q${h} ${tip} ${h} ${tip + 3}L${h} ${base}${bb}Z`;
    case 'almond': return `M${-h} ${base}C${-h} ${tip + 12} ${-h * .5} ${tip} 0 ${tip - 4}C${h * .5} ${tip} ${h} ${tip + 12} ${h} ${base}${bb}Z`;
    case 'stiletto': return `M${-h} ${base}C${-h} ${tip + 14} ${-2} ${tip + 2} 0 ${tip - 12}C2 ${tip + 2} ${h} ${tip + 14} ${h} ${base}${bb}Z`;
    case 'coffin': return `M${-h} ${base}L${-h * .55} ${tip}L${h * .55} ${tip}L${h} ${base}${bb}Z`;
    default: return `M${-h} ${base}L${-h} ${tip + h}A${h} ${h} 0 0 1 ${h} ${tip + h}L${h} ${base}${bb}Z`;
  }
}
function fingerSVG(f, idx) {
  const n = S.nails[idx], skin = S.skin, line = shade(skin, .25);
  const w = f.w, len = f.len, nw = w - 9;
  const base = -len + 34, ext = S.len === 'long' ? (S.shape === 'stiletto' ? 30 : 24) : (S.shape === 'stiletto' ? 10 : 2);
  const tip = -len + 4 - ext;
  const d = nailPath(nw, base, tip, S.shape);
  const pol = n.p ? PO[n.p] : null;
  const clip = `nc${idx}`;
  let s = `<g class="finger" data-i="${idx}" transform="translate(${f.bx} ${f.by}) rotate(${f.rot})">`;
  s += `<rect x="${-w / 2}" y="${-len}" width="${w}" height="${len + 30}" rx="${w / 2}" fill="${skin}" stroke="${line}" stroke-width="2"/>`;
  s += `<path d="M${-w / 4} ${-len * .42}q${w / 4} 4 ${w / 2} 0M${-w / 4} ${-len * .38}q${w / 4} 3 ${w / 2} 0" stroke="${line}" stroke-width="1.2" fill="none" opacity=".5"/>`;
  // ring
  const rg = S.rings[idx] && RINGS.find(r => r.id === S.rings[idx]);
  if (rg) {
    const ry = -len * .18;
    s += `<rect x="${-w / 2 - 2}" y="${ry - 4}" width="${w + 4}" height="9" rx="4" fill="${rg.band}" stroke="${shade(rg.band === 'url(#gHolo)' ? '#c9c9d4' : rg.band, .35)}" stroke-width="1.4"/>`;
    if (rg.shape === 'heart') s += `<path d="M0 ${ry + 9}l-9-9a5.5 5.5 0 0 1 9-6 5.5 5.5 0 0 1 9 6z" fill="${rg.stone}" stroke="#fff" stroke-width="1.4"/>`;
    if (rg.shape === 'flower') s += [0, 72, 144, 216, 288].map(a => `<circle cx="${r1(Math.cos(a * Math.PI / 180) * 6)}" cy="${r1(ry + Math.sin(a * Math.PI / 180) * 6)}" r="4.5" fill="${rg.stone}" stroke="#fff" stroke-width=".8"/>`).join('') + `<circle cx="0" cy="${ry}" r="3.4" fill="#ffe27a"/>`;
    if (rg.shape === 'gem') s += `<path d="M0 ${ry - 10}l8 8-8 10-8-10z" fill="${rg.stone}" stroke="#fff" stroke-width="1.4"/>`;
    if (rg.shape === 'oval') s += `<ellipse cx="0" cy="${ry}" rx="9" ry="7" fill="${rg.stone}" stroke="#9a9aa8" stroke-width="1.4"/>`;
  }
  // nail
  s += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  s += `<path d="${d}" fill="${pol ? (pol.fill || pol.c) : mix(skin, '#ffffff', .45)}" stroke="${pol ? shade(pol.c, .3) : shade(skin, .15)}" stroke-width="1.6" class="nail"/>`;
  if (n.tip) { const t = TIPS.find(x => x.id === n.tip); s += `<g clip-path="url(#${clip})"><path d="M${-nw} ${tip + (base - tip) * .32}Q0 ${tip + (base - tip) * .5} ${nw} ${tip + (base - tip) * .32}L${nw} ${tip - 20}L${-nw} ${tip - 20}Z" fill="${t.c}"/></g>` }
  s += `<path d="M${-nw / 4} ${base - 6}L${-nw / 4} ${tip + 10}" stroke="#fff" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>`;
  const mid = tip + (base - tip) * .58;
  if (n.st) { const st = STICKERS.find(x => x.id === n.st); s += `<text x="0" y="${r1(mid + 5)}" text-anchor="middle" font-size="${Math.min(16, nw * .7)}" ${st.c ? `fill="${st.c}" stroke="rgba(0,0,0,.25)" stroke-width=".5"` : ''}>${st.s}</text>` }
  if (n.gem) { const g = GEMS.find(x => x.id === n.gem), gy = n.st ? base - 6 : mid; s += `<circle cx="0" cy="${r1(gy)}" r="4.2" fill="${g.c}" stroke="#fff" stroke-width="1.2"/><circle cx="-1.4" cy="${r1(gy - 1.4)}" r="1.2" fill="#fff"/>` }
  s += `<rect class="hit" x="${-w / 2 - 4}" y="${tip - 14}" width="${w + 8}" height="${len - (tip + len) + 40}" fill="transparent"/>`;
  return s + `</g>`;
}
function handSVG(h, hi) {
  const skin = S.skin, line = shade(skin, .25);
  let s = `<g transform="${h.flip ? 'translate(800 0) scale(-1 1)' : ''}">`;
  s += `<path d="M150 300C146 268 168 250 200 248L286 252C312 256 322 290 318 330C316 362 304 386 298 420L292 520L170 520L160 430C150 392 152 340 150 300Z" fill="${skin}" stroke="${line}" stroke-width="2"/>`;
  s += `<path d="M182 520l-4-60M282 520l4-60" stroke="${line}" stroke-width="1" opacity=".3"/>`;
  FINGERS.forEach((f, fi) => s += fingerSVG(f, hi * 5 + fi));
  return s + `</g>`;
}
function faceSVG() {
  const m = mood;
  const eyes = m === 'happy' ? `<path d="M34 50q8-9 16 0M70 50q8-9 16 0" stroke="#2a1820" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="42" cy="50" rx="7" ry="${m === 'meh' ? 3 : 8}" fill="#2a1820"/><ellipse cx="78" cy="50" rx="7" ry="${m === 'meh' ? 3 : 8}" fill="#2a1820"/><circle cx="44" cy="47" r="2.2" fill="#fff"/><circle cx="80" cy="47" r="2.2" fill="#fff"/>`;
  const mouth = m === 'happy' ? `<path d="M46 70q14 16 28 0z" fill="#b3173f"/>` : m === 'sad' ? `<path d="M48 78q12-10 24 0" stroke="#b3173f" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : m === 'meh' ? `<path d="M50 74h20" stroke="#b3173f" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M50 70q10 8 20 0" stroke="#b3173f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  const tears = m === 'sad' ? `<path d="M38 60q-3 14 0 22M82 60q3 14 0 22" stroke="#8fc0ef" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#ffe1ee"/><path d="M18 64C14 28 36 12 60 12S106 28 102 64C96 42 80 34 60 36S26 42 18 64Z" fill="#5a2c1c"/><circle cx="60" cy="64" r="40" fill="${S.skin}"/><path d="M22 60C24 34 40 24 60 26C82 24 98 36 98 60C90 44 76 38 60 40C42 38 30 46 22 60Z" fill="#5a2c1c"/><ellipse cx="34" cy="66" rx="7" ry="4" fill="#ff8fb4" opacity=".6"/><ellipse cx="86" cy="66" rx="7" ry="4" fill="#ff8fb4" opacity=".6"/>${eyes}${mouth}${tears}</svg>`;
}

/* ---------- colour helpers ---------- */
function shade(h, t) { if (!/^#/.test(h)) return '#999'; return mix(h, '#000000', t) }
function mix(a, b, t) { const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('') }

/* ---------- render ---------- */
function render() {
  $('hands').innerHTML = HANDS.map((h, i) => handSVG(h, i)).join('');
  $('client').innerHTML = faceSVG();
}
function bottleSVG(c, fill, cap = '#1b1820') {
  return `<svg viewBox="0 0 40 64"><rect x="14" y="2" width="12" height="20" rx="2" fill="${cap}"/><rect x="16" y="4" width="2.5" height="16" fill="#fff" opacity=".25"/><path d="M8 26Q8 22 13 22H27Q32 22 32 26V56Q32 62 26 62H14Q8 62 8 56Z" fill="${fill || c}" stroke="${shade(c, .3)}" stroke-width="1.4"/><path d="M12 28V54" stroke="#fff" stroke-width="2.6" opacity=".5" stroke-linecap="round"/></svg>`;
}
function buildPanels() {
  // polish rack
  $('rack').innerHTML = POLISH.map(p => `<button class="bottle${tool.type === 'polish' && tool.id === p.id ? ' on' : ''}" data-t="polish" data-id="${p.id}" title="${p.n}" aria-label="${p.n} polish">${bottleSVG(p.c, p.fill)}</button>`).join('');
  const t = $('tab').dataset.on || 'designs';
  let h = '';
  if (t === 'designs') {
    h += `<h4>TIPS</h4><div class="opts">${TIPS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="tip" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 30 40"><path d="M5 38V12A10 10 0 0 1 25 12V38Q15 42 5 38Z" fill="#f7c3d6" stroke="#c98a9c"/><path d="M5 16A10 10 0 0 1 25 16V12A10 10 0 0 0 5 12Z" fill="${x.c}" stroke="#c98a9c"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>STICKERS</h4><div class="opts">${STICKERS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="sticker" data-id="${x.id}" title="${x.n}"><b style="${x.c ? `color:${x.c};text-shadow:0 0 1px #000` : ''}">${x.s}</b><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>GEMS</h4><div class="opts">${GEMS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="gem" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="10" fill="${x.c}" stroke="#bbb"/><circle cx="11" cy="11" r="3" fill="#fff"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
  }
  if (t === 'rings') h += `<h4>RINGS</h4><p class="hint">pick a ring, then click a finger</p><div class="opts">${RINGS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="ring" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 40 40"><circle cx="20" cy="26" r="11" fill="none" stroke="${x.band.startsWith('url') ? '#c9c9d4' : x.band}" stroke-width="4"/>${x.stone ? `<circle cx="20" cy="13" r="7" fill="${x.stone}" stroke="#fff"/>` : ''}</svg><span>${x.n}</span></button>`).join('')}</div>`;
  if (t === 'shape') {
    h += `<h4>NAIL SHAPE</h4><div class="opts">${SHAPES.map(x => `<button class="opt${S.shape === x.id ? ' on' : ''}" data-t="shape" data-id="${x.id}"><svg viewBox="-14 -40 28 44"><path d="${nailPath(20, 0, -26, x.id)}" fill="#f7c3d6" stroke="#c98a9c" stroke-width="1.4"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>NAIL LENGTH</h4><div class="opts">${['short', 'long'].map(x => `<button class="opt${S.len === x ? ' on' : ''}" data-t="len" data-id="${x}"><svg viewBox="-14 -46 28 50"><path d="${nailPath(20, 0, x === 'long' ? -40 : -20, 'round')}" fill="#f7c3d6" stroke="#c98a9c" stroke-width="1.4"/></svg><span>${x}</span></button>`).join('')}</div>`;
    h += `<h4>SKIN TONE</h4><div class="opts">${SKINS.map(c => `<button class="sw${S.skin === c ? ' on' : ''}" data-t="skin" data-id="${c}" style="background:${c}" aria-label="skin tone"></button>`).join('')}</div>`;
  }
  $('opts').innerHTML = h;
  document.querySelectorAll('.tabbtn').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('toolName').textContent = toolLabel();
  $('remover').classList.toggle('on', tool.type === 'remover');
}
function toolLabel() {
  const f = { polish: POLISH, tip: TIPS, sticker: STICKERS, gem: GEMS, ring: RINGS }[tool.type];
  if (tool.type === 'remover') return 'polish remover — click a nail to clean it';
  const x = f && f.find(o => o.id === tool.id);
  return x ? `${x.n} — click a ${tool.type === 'ring' ? 'finger' : 'nail'} ✦` : '';
}
function apply(i) {
  const n = S.nails[i];
  if (tool.type === 'polish') { n.p = tool.id }
  if (tool.type === 'tip') { if (!n.p) n.p = 'baby'; n.tip = n.tip === tool.id ? null : tool.id }
  if (tool.type === 'sticker') n.st = n.st === tool.id ? null : tool.id;
  if (tool.type === 'gem') n.gem = n.gem === tool.id ? null : tool.id;
  if (tool.type === 'ring') S.rings[i] = S.rings[i] === tool.id ? null : tool.id;
  if (tool.type === 'remover') { S.nails[i] = { p: null, tip: null, st: null, gem: null }; S.rings[i] = null }
}

/* ---------- events ---------- */
$('hands').addEventListener('click', e => {
  const g = e.target.closest('.finger'); if (!g) return;
  const i = +g.dataset.i; apply(i); hideResult(); tone(tool.type === 'remover' ? 500 : 900 + Math.random() * 400, .05); render();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b || b.closest('#hands')) return;
  const t = b.dataset.t, id = b.dataset.id;
  if (['polish', 'tip', 'sticker', 'gem', 'ring'].includes(t)) tool = { type: t, id };
  if (t === 'shape') S.shape = id;
  if (t === 'len') S.len = id;
  if (t === 'skin') S.skin = id;
  tone(1000, .04); hideResult(); buildPanels(); render();
});
document.querySelectorAll('.tabbtn').forEach(b => b.onclick = () => { $('tab').dataset.on = b.dataset.tab; buildPanels() });
$('remover').onclick = () => { tool = { type: 'remover' }; buildPanels() };
$('allBtn').onclick = () => { if (tool.type === 'ring') return; for (let i = 0; i < 10; i++) { if (tool.type === 'remover') apply(i); else { const n = S.nails[i]; if (tool.type === 'polish') n.p = tool.id; if (tool.type === 'tip') { if (!n.p) n.p = 'baby'; n.tip = tool.id } if (tool.type === 'sticker') n.st = tool.id; if (tool.type === 'gem') n.gem = tool.id } } tone(1200, .08); hideResult(); render() };
$('resetBtn').onclick = () => { S = blank(); mood = 'idle'; hideResult(); buildPanels(); render() };
$('newOrder').onclick = () => { let o; do { o = ORDERS[Math.floor(Math.random() * ORDERS.length)] } while (o === order); order = o; showOrder(); hideResult(); mood = 'idle'; render() };
function showOrder() { $('orderIcon').textContent = order.icon; $('orderName').textContent = order.n; $('orderAsk').textContent = '“' + order.ask + '”' }

/* ---------- rating ---------- */
function rate() {
  const painted = S.nails.filter(n => n.p);
  const notes = [];
  let s = 0;
  s += painted.length / 10 * 20;
  if (painted.length < 10) notes.push(painted.length ? `only ${painted.length} of 10 nails are painted` : 'you didn’t paint anything!!');
  const match = painted.length ? painted.filter(n => order.col.includes(n.p)).length / painted.length : 0;
  s += match * 30;
  if (painted.length && match < .6) notes.push('those colors aren’t what she asked for');
  const cols = new Set(painted.map(n => n.p));
  s += cols.size <= 3 ? 12 : cols.size === 4 ? 6 : 2;
  if (cols.size > 3) notes.push('too many different polishes');
  s += (order.shapes.includes(S.shape) ? 10 : 2) + (order.len === 'any' || order.len === S.len ? 8 : 0);
  if (!order.shapes.includes(S.shape)) notes.push(`she wanted ${order.shapes.slice(0, 2).join(' or ')} nails`);
  if (order.len !== 'any' && order.len !== S.len) notes.push(`she asked for ${order.len} nails`);
  const decoNails = S.nails.filter(n => n.tip || n.st || n.gem).length;
  const used = new Set(S.nails.flatMap(n => [n.tip, n.st, n.gem]).filter(Boolean));
  if (order.minimal) { const extra = S.nails.filter(n => n.st || (n.gem && n.gem !== 'pearl')).length; s += extra ? 2 : 10; if (extra) notes.push('too much going on — she wanted simple'); }
  else s += decoNails === 0 ? 3 : decoNails <= 8 ? 10 : 6;
  if (!order.minimal && decoNails === 0) notes.push('add some designs or gems ✦');
  s += [...used].some(u => order.deco.includes(u)) ? 10 : (order.minimal && !used.size ? 6 : 0);
  const rings = S.rings.filter(Boolean).length;
  if (order.ring && rings >= 1 && rings <= 3) s += 4;
  if (rings > 4) { s -= 4; notes.push('so. many. rings.') }
  if (painted.length && match < .5) s = Math.min(s, 55);
  return { total: Math.max(0, Math.min(100, Math.round(s))), notes };
}
function hideResult() { $('result').classList.add('hidden'); $('stage').classList.remove('happy', 'sad'); if (mood !== 'idle') { mood = 'idle'; $('client').innerHTML = faceSVG() } }
$('doneBtn').onclick = () => {
  const r = rate(), good = r.total >= 70, ok = r.total >= 45;
  mood = good ? 'happy' : ok ? 'meh' : 'sad';
  $('client').innerHTML = faceSVG();
  $('stage').classList.remove('happy', 'sad'); void $('stage').offsetWidth; $('stage').classList.add(good ? 'happy' : 'sad');
  $('rPct').textContent = r.total + '%';
  $('rTitle').textContent = good ? (r.total >= 90 ? 'she’s OBSESSED 💅' : 'she loves them! ♡') : ok ? 'hmm... they’re okay' : 'she wants a refund 😭';
  $('rNotes').innerHTML = (good ? ['tips you generously ✦', ...r.notes.slice(0, 1)] : r.notes.slice(0, 3)).map(n => `<li>${n}</li>`).join('');
  $('result').classList.remove('hidden');
  good ? GameSound.win(r.total >= 95 ? 'Perfect!' : pick2(['Obsessed!', 'You go girl!', 'Gorgeous nails!'])) : ok ? GameSound.meh('Hmm... they’re okay.') : GameSound.lose('I want a refund!');
};

$('defs').innerHTML = `
<pattern id="gPink" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#ff8cc4"/><circle cx="2" cy="2" r="1.1" fill="#fff"/><circle cx="5.5" cy="5" r="1" fill="#ff3d97"/><circle cx="5" cy="1.5" r=".7" fill="#ffe0ef"/></pattern>
<pattern id="gSilver" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#cdd7e4"/><circle cx="2" cy="2" r="1.1" fill="#fff"/><circle cx="5.5" cy="5" r="1" fill="#8e9db3"/></pattern>
<pattern id="gGold" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#e1b450"/><circle cx="2" cy="2" r="1.1" fill="#fff3c4"/><circle cx="5.5" cy="5" r="1" fill="#a87a1f"/></pattern>
<linearGradient id="gHolo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc6e6"/><stop offset=".33" stop-color="#c9b4ff"/><stop offset=".66" stop-color="#a8ecff"/><stop offset="1" stop-color="#d4ffd9"/></linearGradient>`;
const pick2 = a => a[Math.floor(Math.random() * a.length)];
GameSound.init('salon');
showOrder(); buildPanels(); render();
window.__nails = { rate, set: o => { Object.assign(S, o); render(); buildPanels() }, S: () => S };
})();
