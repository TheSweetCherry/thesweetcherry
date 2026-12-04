/* =========================================================
   CHERRY NAIL SALON: the shift
   pick a tech, clock in, keep every client happy before they walk out
   ========================================================= */
(() => {
const $ = id => document.getElementById(id);
const r1 = n => Math.round(n * 10) / 10;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- tools ---------- */
const POLISH = [
  { id: 'baby', n: 'baby pink', c: '#f7c3d6' }, { id: 'hot', n: 'hot pink', c: '#ff3d97' }, { id: 'cherry', n: 'cherry red', c: '#c8102e' }, { id: 'wine', n: 'wine', c: '#6e0f2c' },
  { id: 'lilac', n: 'lilac', c: '#c9a8f0' }, { id: 'grape', n: 'grape', c: '#6c3cb4' }, { id: 'icy', n: 'icy blue', c: '#a9d0f5' }, { id: 'cobalt', n: 'cobalt', c: '#2456c8' },
  { id: 'mint', n: 'mint', c: '#9fe3c2' }, { id: 'orange', n: 'tangerine', c: '#ff8a3d' }, { id: 'white', n: 'snow white', c: '#fbfbfd' }, { id: 'black', n: 'black', c: '#1b1820' },
  { id: 'nude', n: 'nude', c: '#e8bfa8' }, { id: 'gpink', n: 'pink glitter', c: '#ff8cc4', fill: 'url(#gPink)' }, { id: 'gsilver', n: 'silver glitter', c: '#d8e2ee', fill: 'url(#gSilver)' },
  { id: 'ggold', n: 'gold glitter', c: '#e8c15a', fill: 'url(#gGold)' }, { id: 'holo', n: 'holographic', c: '#d9c8f5', fill: 'url(#gHolo)' }, { id: 'chrome', n: 'chrome', c: '#cfd6e0', fill: 'url(#gChrome)' },
];
const PO = Object.fromEntries(POLISH.map(p => [p.id, p]));
const PATTERNS = [
  { id: 'stripes', n: 'stripes' }, { id: 'polka', n: 'polka dots' }, { id: 'leopard', n: 'leopard' }, { id: 'zebra', n: 'zebra' },
  { id: 'flowers', n: 'flowers' }, { id: 'hearts', n: 'hearts' }, { id: 'checker', n: 'checkers' }, { id: 'marble', n: 'marble' }, { id: 'aura', n: 'aura glow' },
];
const TIPS = [{ id: 'twhite', n: 'french tip', c: '#ffffff' }, { id: 'tpink', n: 'pink tip', c: '#ff7fb6' }, { id: 'tgold', n: 'gold tip', c: '#e8c15a' }, { id: 'tblack', n: 'black tip', c: '#1b1820' }];
const STICKERS = [{ id: 'heart', n: 'heart', s: '♥', c: '#ff3d97' }, { id: 'star', n: 'star', s: '★', c: '#ffd34d' }, { id: 'sstar', n: 'silver star', s: '★', c: '#e6ecf5' }, { id: 'snow', n: 'snowflake', s: '❄', c: '#ffffff' }, { id: 'smiley', n: 'smiley', s: '☻', c: '#ffd34d' }, { id: 'cherry', n: 'cherries', s: '🍒' }, { id: 'butterfly', n: 'butterfly', s: '🦋' }, { id: 'flower', n: 'daisy', s: '✿', c: '#fff' }, { id: 'bow', n: 'bow', s: '🎀' }];
const GEMS = [{ id: 'pgem', n: 'pink gem', c: '#ff5fa8' }, { id: 'bgem', n: 'blue gem', c: '#5fa8ff' }, { id: 'pearl', n: 'pearl', c: '#fffaf0' }, { id: 'rhine', n: 'rhinestone', c: '#eaf6ff' }, { id: 'stud', n: 'gold stud', c: '#e3b54f' }];
const RINGS = [{ id: 'heartring', n: 'heart ring', band: '#d9d9e0', stone: '#ff4f93', shape: 'heart' }, { id: 'flowerring', n: 'flower ring', band: '#d9d9e0', stone: '#a77cf0', shape: 'flower' }, { id: 'goldband', n: 'gold band', band: '#e3b54f' }, { id: 'icering', n: 'ice ring', band: '#e8eef7', stone: '#8ec5ff', shape: 'gem' }, { id: 'moodring', n: 'mood ring', band: '#c9c9d4', stone: 'url(#gHolo)', shape: 'oval' }];
const SHAPES = [{ id: 'round', n: 'round' }, { id: 'square', n: 'square' }, { id: 'almond', n: 'almond' }, { id: 'coffin', n: 'coffin' }, { id: 'stiletto', n: 'stiletto' }];
const NAME = id => (PO[id] || PATTERNS.find(x => x.id === id) || TIPS.find(x => x.id === id) || STICKERS.find(x => x.id === id) || GEMS.find(x => x.id === id) || {}).n || id;

/* ---------- the techs (our girls) and the clients ---------- */
const TECHS = [{ id: 'coco', n: 'Cherry', img: 'girl-coco.png' }, { id: 'mei', n: 'Yaz', img: 'girl-mei.png' }, { id: 'yara', n: 'Yara', img: 'girl-yara.png' }, { id: 'nia', n: 'Flo', img: 'girl-nia.png' }];
// pat = seconds she'll wait in the lobby, svc = seconds she'll sit still at your table
const CLIENTS = {
  sasha: { n: 'Sasha', hand: '1', pat: 95, svc: 100, ask: 'icy blue with little snowflakes ❄ short + cute pls!',
    o: { col: ['icy', 'white', 'gsilver', 'cobalt'], deco: ['snow'], shapes: ['round', 'almond', 'square'], len: 'short' },
    hi: 'hiii, I booked for 9! ☕', wait: 'ummm… is it almost my turn?', mad: 'I literally BOOKED. bye 🙄', love: 'OBSESSED. posting these rn 📸', meh: 'they’re… fine I guess', bad: 'my roommate could do better 😭' },
  priya: { n: 'Priya', hand: '2', pat: 85, svc: 115, ask: 'I’m getting MARRIED tomorrow 💍 pearl french tips, almond, long. PERFECT please.',
    o: { col: ['baby', 'nude', 'white'], need: ['twhite', 'pearl'], deco: ['twhite', 'pearl'], shapes: ['almond'], len: 'long', strict: true },
    hi: 'the bride has ARRIVED 👰', wait: 'I have a dress fitting after this…', mad: 'I can’t believe this. on my WEDDING week?!', love: 'I’m going to CRY they’re perfect 😭💍', meh: 'hmm… I wanted perfect, not okay', bad: 'my wedding is RUINED 😱' },
  lexi: { n: 'Lexi', hand: '3', pat: 50, svc: 90, ask: 'pink polka dots and smiley faces!! 🙂💗',
    o: { col: ['hot', 'baby', 'gpink'], pat: ['polka'], deco: ['smiley', 'heart'], shapes: ['round', 'square'], len: 'short' },
    hi: 'omg hiii, my mom’s paying 💳', wait: 'this is taking FOREVERRR', mad: 'ugh I’m so bored, I’m leaving', love: 'the cutest nails in my WHOLE school 🎀', meh: 'kinda cute I guess', bad: 'ew… I’m wearing gloves to school' },
  diane: { n: 'Diane', hand: '4', pat: 38, svc: 50, ask: 'I have TWO minutes. Short. Nude. One colour. GO.',
    o: { col: ['nude', 'baby'], deco: [], shapes: ['square', 'round'], len: 'short', minimal: true },
    hi: '📱 “yes, I’m at the salon, 5 minutes”', wait: 'I don’t have time for this', mad: 'unbelievable. I’m billing you for my time', love: 'efficient. I’ll be back. ⭐', meh: 'acceptable', bad: 'I asked for SIMPLE' },
  kiki: { n: 'Kiki', hand: '4', pat: 62, svc: 100, ask: 'chrome or aura nails, long coffin, rhinestones ✨ it’s for content',
    o: { col: ['chrome', 'holo', 'lilac', 'baby'], pat: ['aura'], patOptional: true, deco: ['rhine', 'pgem'], shapes: ['coffin'], len: 'long', anyOf: [['chrome', 'holo'], ['aura']] },
    hi: 'hey besties, we’re live 🎥', wait: 'my followers are waiting babe', mad: 'I’m posting a 1-star review rn 📸', love: 'the LIGHTING on these 😍 going viral', meh: 'meh, I’ll put a filter on it', bad: 'I can’t post this. I just can’t' },
  raven: { n: 'Raven', hand: '3', pat: 68, svc: 110, ask: 'black stilettos. zebra or stripes. silver stars. don’t mess this up.',
    o: { col: ['black', 'grape', 'wine'], pat: ['zebra', 'stripes', 'checker'], deco: ['sstar', 'star', 'stud'], shapes: ['stiletto'], len: 'long', strict: true },
    hi: '…hey.', wait: '*sighs loudly*', mad: 'whatever. this place is so lame', love: 'okay… these are actually sick 🖤', meh: 'they’re not terrible', bad: 'I look like a cupcake. no.' },
  rose: { n: 'Glamma Rose', hand: '4', pat: 140, svc: 165, ask: 'darling, EXTRA long stilettos. leopard, gold, gems, a ring… EVERYTHING!',
    o: { col: ['ggold', 'cherry', 'wine', 'nude'], pat: ['leopard'], deco: ['stud', 'rhine', 'pgem', 'tgold'], shapes: ['stiletto', 'coffin'], len: 'long', ring: true, extra: true },
    hi: 'good morning, sweethearts 💋🐩', wait: 'I’ve waited longer for a cab in 1962', mad: 'in MY day, salons had manners!', love: 'FABULOUS. I’m 85 and I’ve never looked better 💅', meh: 'cute, but where’s the drama, honey?', bad: 'I wanted glamour, not a hospital manicure' },
  gloria: { n: 'Auntie Gloria', hand: '2', pat: 55, svc: 115, walkin: true, ask: 'EMERGENCY, sweetie! my daughter’s wedding is TONIGHT. gold glitter, flowers, rhinestones!',
    o: { col: ['ggold', 'hot', 'cherry', 'baby'], pat: ['flowers'], deco: ['rhine', 'pearl'], shapes: ['almond', 'round'], len: 'long', ring: true },
    hi: 'no appointment, but it’s an EMERGENCY!', wait: 'sweetie, the wedding starts at 6!!', mad: 'I’ll go to the salon at the mall! 😤', love: 'BEAUTIFUL! I’m telling all my friends 🥰', meh: 'okay lang… it’ll do', bad: 'ay, what is THIS? 😱' },
};
const IMG = (id, mood) => `cust-${id}-${mood}.webp`;

/* ---------- hands ---------- */
const HANDIMG = {"1": {"w": 535, "h": 748, "left": true, "skin": "#facbb4", "nail": "#f5ccc3", "nails": [{"x": 95.9, "y": 234.6, "ang": -18.1, "L": 49.8, "w": 17.3}, {"x": 182.5, "y": 137.2, "ang": -4.9, "L": 59.5, "w": 22.6}, {"x": 269.3, "y": 99.0, "ang": -2.0, "L": 61.0, "w": 23.7}, {"x": 358.5, "y": 132.5, "ang": 6.0, "L": 57.3, "w": 22.7}, {"x": 436.3, "y": 338.8, "ang": 18.5, "L": 62.6, "w": 17.2}]}, "2": {"w": 535, "h": 748, "left": false, "skin": "#d79c7a", "nail": "#e3b6a4", "nails": [{"x": 99.2, "y": 341.6, "ang": -16.1, "L": 66.0, "w": 21.1}, {"x": 195.6, "y": 132.9, "ang": -1.2, "L": 61.0, "w": 25.9}, {"x": 271.6, "y": 97.0, "ang": 1.1, "L": 61.0, "w": 25.2}, {"x": 343.4, "y": 140.1, "ang": -1.1, "L": 62.1, "w": 24.0}, {"x": 427.6, "y": 231.4, "ang": 8.5, "L": 51.2, "w": 17.6}]}, "3": {"w": 535, "h": 748, "left": false, "skin": "#fad6c0", "nail": "#f7c8bf", "nails": [{"x": 102.4, "y": 330.1, "ang": -23.1, "L": 63.1, "w": 18.8}, {"x": 190.0, "y": 129.2, "ang": -4.7, "L": 60.1, "w": 23.4}, {"x": 284.5, "y": 94.5, "ang": 2.8, "L": 62.2, "w": 25.0}, {"x": 361.0, "y": 138.1, "ang": 5.0, "L": 61.9, "w": 22.8}, {"x": 442.2, "y": 230.1, "ang": 15.9, "L": 51.9, "w": 17.2}]}, "4": {"w": 535, "h": 748, "left": false, "skin": "#854d35", "nail": "#e0aea0", "nails": [{"x": 114.1, "y": 301.1, "ang": -17.4, "L": 57.2, "w": 14.1}, {"x": 186.8, "y": 113.7, "ang": -4.2, "L": 54.4, "w": 20.2}, {"x": 265.1, "y": 78.0, "ang": 0.5, "L": 56.5, "w": 21.9}, {"x": 339.5, "y": 118.0, "ang": 2.6, "L": 55.1, "w": 19.9}, {"x": 407.5, "y": 202.3, "ang": 9.8, "L": 46.1, "w": 14.3}]}};
const GAP = 40;

/* ---------- state ---------- */
let tech = null, day = 1, S = blank('1'), tool = { type: 'polish', id: 'hot' };
let game = null;
function blank(hand) { return { hand, shape: 'almond', len: 'short', nails: Array.from({ length: 10 }, () => ({ p: null, pat: null, tip: null, st: null, gem: null })), rings: Array(10).fill(null) } }

/* ---------- sound effects (made live, no files) ---------- */
let AC = null;
function ac() { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C() } if (AC && AC.state === 'suspended') AC.resume(); return AC }
const sfxOn = () => { try { return !window.GameSound || !GameSound.sfx || GameSound.sfx() } catch (e) { return true } };
function tone(f, t0, dur, type = 'sine', vol = .15, glide) {
  const a = ac(); if (!a || !sfxOn()) return; const t = a.currentTime + t0, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .05);
}
function noise(t0, dur, vol = .1, freq = 3000) {
  const a = ac(); if (!a || !sfxOn()) return; const t = a.currentTime + t0, b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
}
const SFX = {
  bell() { tone(1318, 0, .6, 'sine', .18); tone(1046, .28, .9, 'sine', .16); tone(2637, 0, .3, 'sine', .04) },
  phone() { for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) { tone(i % 2 ? 480 : 440, r * .9 + i * .045, .05, 'square', .05) } },
  register() { noise(0, .06, .15, 4000); tone(2093, .06, .25, 'triangle', .12); tone(2637, .12, .45, 'triangle', .12) },
  huff() { tone(240, 0, .45, 'sawtooth', .07, 110) },
  brush() { noise(0, .07, .05, 2500) },
  pop() { tone(900 + Math.random() * 400, 0, .07, 'sine', .08) },
  tick() { tone(1800, 0, .03, 'square', .03) },
  yay() { [0, .1, .2].forEach((t, i) => tone([1046, 1318, 1568][i], t, .25, 'triangle', .1)) },
};


/* ---------- customer voices (one at a time) ---------- */
const VOX = {}; let vNow = null;
function say(id, kind) {
  if (!sfxOn()) return; const k = id + '-' + kind;
  try {
    if (!VOX[k]) { VOX[k] = new Audio(`salon-${k}.mp3`); VOX[k].preload = 'auto' }
    if (vNow && !vNow.paused) { if (kind === 'hi') return; vNow.pause() }
    vNow = VOX[k]; vNow.currentTime = 0; vNow.volume = .95; vNow.play().catch(() => { });
  } catch (e) { }
}

/* ---------- drawing nails ---------- */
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
function nailInner(n, nw, base, tip, clip, bare) {
  const pol = n.p ? PO[n.p] : null, d = nailPath(nw, base, tip, S.shape);
  let s = `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  s += `<path d="${d}" fill="${pol ? (pol.fill || pol.c) : bare}" stroke="${pol ? shade(pol.c, .3) : '#4a2a22'}" stroke-width="1.5" class="nail"/>`;
  if (n.pat) s += `<g clip-path="url(#${clip})"><rect x="${-nw}" y="${tip - 20}" width="${nw * 2}" height="${base - tip + 30}" fill="url(#p_${n.pat})"/></g>`;
  if (n.tip) { const t = TIPS.find(x => x.id === n.tip); s += `<g clip-path="url(#${clip})"><path d="M${-nw} ${tip + (base - tip) * .32}Q0 ${tip + (base - tip) * .5} ${nw} ${tip + (base - tip) * .32}L${nw} ${tip - 20}L${-nw} ${tip - 20}Z" fill="${t.c}"/></g>` }
  s += `<path d="M${r1(-nw / 4)} ${base - 5}L${r1(-nw / 4)} ${r1(tip + 8)}" stroke="#fff" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>`;
  const mid = tip + (base - tip) * .55;
  if (n.st) { const st = STICKERS.find(x => x.id === n.st); s += `<text x="0" y="${r1(mid + 4)}" text-anchor="middle" font-size="${r1(Math.min(14, nw * .72))}" ${st.c ? `fill="${st.c}" stroke="rgba(0,0,0,.35)" stroke-width=".6"` : ''}>${st.s}</text>` }
  if (n.gem) { const g = GEMS.find(x => x.id === n.gem), gy = n.st ? base - 5 : mid; s += `<circle cx="0" cy="${r1(gy)}" r="3.8" fill="${g.c}" stroke="#fff" stroke-width="1.1"/><circle cx="-1.3" cy="${r1(gy - 1.3)}" r="1.1" fill="#fff"/>` }
  return s;
}
function nailSVG(f, idx, isThumb) {
  const H = HANDIMG[S.hand], n = S.nails[idx];
  const nw = r1(f.w * 1.32), L = f.L, fw = r1(nw * 1.5);
  const ext = S.len === 'long' ? L * (S.shape === 'stiletto' ? .62 : .48) : (S.shape === 'stiletto' ? 8 : 0);
  const base = 3, tip = r1(-L * 1.02 - ext);
  let s = `<g class="finger" data-i="${idx}" transform="translate(${f.x} ${f.y}) rotate(${f.ang})">`;
  const rg = S.rings[idx] && RINGS.find(r => r.id === S.rings[idx]);
  if (rg) {
    const ry = r1(L * (isThumb ? 1.15 : 1.8));
    s += `<rect x="${-fw / 2 - 2}" y="${ry - 4}" width="${fw + 4}" height="9" rx="4" fill="${rg.band}" stroke="${shade(rg.band === 'url(#gHolo)' ? '#c9c9d4' : rg.band, .35)}" stroke-width="1.4"/>`;
    if (rg.shape === 'heart') s += `<path d="M0 ${ry + 9}l-9-9a5.5 5.5 0 0 1 9-6 5.5 5.5 0 0 1 9 6z" fill="${rg.stone}" stroke="#fff" stroke-width="1.4"/>`;
    if (rg.shape === 'flower') s += [0, 72, 144, 216, 288].map(a => `<circle cx="${r1(Math.cos(a * Math.PI / 180) * 6)}" cy="${r1(ry + Math.sin(a * Math.PI / 180) * 6)}" r="4.5" fill="${rg.stone}" stroke="#fff" stroke-width=".8"/>`).join('') + `<circle cx="0" cy="${ry}" r="3.4" fill="#ffe27a"/>`;
    if (rg.shape === 'gem') s += `<path d="M0 ${ry - 10}l8 8-8 10-8-10z" fill="${rg.stone}" stroke="#fff" stroke-width="1.4"/>`;
    if (rg.shape === 'oval') s += `<ellipse cx="0" cy="${ry}" rx="9" ry="7" fill="${rg.stone}" stroke="#9a9aa8" stroke-width="1.4"/>`;
  }
  s += nailInner(n, nw, base, tip, `nc${idx}`, H.nail);
  s += `<rect class="hit" x="${-fw / 2 - 2}" y="${tip - 12}" width="${fw + 4}" height="${r1(-tip + L * 2.1)}" fill="transparent"/>`;
  return s + `</g>`;
}
function handsSVG() {
  const H = HANDIMG[S.hand]; let s = '';
  [true, false].forEach((wantLeft, slot) => {
    const x = slot ? H.w - GAP : 0, mirror = H.left !== wantLeft;
    s += `<g transform="${mirror ? `translate(${x + H.w} 0) scale(-1 1)` : `translate(${x} 0)`}"><image href="hand-${S.hand}.webp" width="${H.w}" height="${H.h}"/>`;
    const thumbIdx = H.left ? 4 : 0;
    H.nails.forEach((f, k) => s += nailSVG(f, slot * 5 + k, k === thumbIdx));
    s += `</g>`;
  });
  return s;
}
// a single example nail for the client's order card
function targetSVG(o) {
  const n = { p: (o.anyOf ? o.anyOf[0][0] : o.col[0]), pat: o.pat && !o.patOptional ? o.pat[0] : null, tip: null, st: null, gem: null };
  for (const d of (o.need || o.deco || [])) { if (TIPS.find(x => x.id === d) && !n.tip) n.tip = d; else if (STICKERS.find(x => x.id === d) && !n.st) n.st = d; else if (GEMS.find(x => x.id === d) && !n.gem) n.gem = d }
  const keep = S.shape, keepL = S.len; S.shape = o.shapes[0]; S.len = o.len === 'long' ? 'long' : 'short';
  const L = 30, ext = S.len === 'long' ? L * (S.shape === 'stiletto' ? .62 : .48) : 0;
  const inner = nailInner(n, 26, 3, r1(-L - ext), 'tg' + Math.random().toString(36).slice(2, 7), '#f5ccc3');
  S.shape = keep; S.len = keepL;
  return `<svg viewBox="-20 ${r1(-L - ext - 16)} 40 ${r1(L + ext + 26)}"><rect x="-14" y="-6" width="28" height="40" rx="10" fill="#f3c2ac"/>${inner}</svg>`;
}

/* ---------- colour helpers ---------- */
function shade(h, t) { if (!/^#/.test(h)) return '#999'; return mix(h, '#000000', t) }
function mix(a, b, t) { const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('') }
function bottleSVG(c, fill, cap = '#1b1820') { return `<svg viewBox="0 0 40 64"><rect x="14" y="2" width="12" height="20" rx="2" fill="${cap}"/><rect x="16" y="4" width="2.5" height="16" fill="#fff" opacity=".25"/><path d="M8 26Q8 22 13 22H27Q32 22 32 26V56Q32 62 26 62H14Q8 62 8 56Z" fill="${fill || c}" stroke="${shade(c, .3)}" stroke-width="1.4"/><path d="M12 28V54" stroke="#fff" stroke-width="2.6" opacity=".5" stroke-linecap="round"/></svg>` }

/* ---------- render the work table ---------- */
function render() {
  const H = HANDIMG[S.hand]; $('handsSvg').setAttribute('viewBox', `-10 -10 ${H.w * 2 - GAP + 20} ${H.h * .86}`);
  $('hands').innerHTML = handsSVG();
  $('stage').classList.toggle('locked', !game || !game.cur);
  try { updWant() } catch (e) { }
}
function buildPanels() {
  $('rack').innerHTML = POLISH.map(p => `<button class="bottle${tool.type === 'polish' && tool.id === p.id ? ' on' : ''}" data-t="polish" data-id="${p.id}" title="${p.n}" aria-label="${p.n} polish">${bottleSVG(p.c, p.fill)}</button>`).join('');
  const t = $('tab').dataset.on || 'art'; let h = '';
  const sw = (id, inner) => `<svg viewBox="-16 -46 32 50">${inner}</svg>`;
  if (t === 'art') {
    h += `<h4>NAIL ART</h4><p class="hint">paint the polish first, then click nails to add a pattern</p><div class="opts">${PATTERNS.map(x => `<button class="opt${tool.type === 'pattern' && tool.id === x.id ? ' on' : ''}" data-t="pattern" data-id="${x.id}" title="${x.n}"><svg viewBox="-14 -40 28 44"><path d="${nailPath(20, 0, -34, 'almond')}" fill="#ff9cc8" stroke="#c98a9c"/><clipPath id="oc${x.id}"><path d="${nailPath(20, 0, -34, 'almond')}"/></clipPath><rect x="-14" y="-40" width="28" height="44" fill="url(#p_${x.id})" clip-path="url(#oc${x.id})"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>STICKERS</h4><div class="opts">${STICKERS.map(x => `<button class="opt${tool.type === 'sticker' && tool.id === x.id ? ' on' : ''}" data-t="sticker" data-id="${x.id}" title="${x.n}"><b style="${x.c ? `color:${x.c};text-shadow:0 0 1px #000,0 0 1px #000` : ''}">${x.s}</b><span>${x.n}</span></button>`).join('')}</div>`;
  }
  if (t === 'designs') {
    h += `<h4>TIPS</h4><div class="opts">${TIPS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="tip" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 30 40"><path d="M5 38V12A10 10 0 0 1 25 12V38Q15 42 5 38Z" fill="#f7c3d6" stroke="#c98a9c"/><path d="M5 16A10 10 0 0 1 25 16V12A10 10 0 0 0 5 12Z" fill="${x.c}" stroke="#c98a9c"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>GEMS</h4><div class="opts">${GEMS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="gem" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="10" fill="${x.c}" stroke="#bbb"/><circle cx="11" cy="11" r="3" fill="#fff"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
  }
  if (t === 'rings') h += `<h4>RINGS</h4><p class="hint">pick a ring, then click a finger</p><div class="opts">${RINGS.map(x => `<button class="opt${tool.id === x.id ? ' on' : ''}" data-t="ring" data-id="${x.id}" title="${x.n}"><svg viewBox="0 0 40 40"><circle cx="20" cy="26" r="11" fill="none" stroke="${x.band.startsWith('url') ? '#c9c9d4' : x.band}" stroke-width="4"/>${x.stone ? `<circle cx="20" cy="13" r="7" fill="${x.stone}" stroke="#fff"/>` : ''}</svg><span>${x.n}</span></button>`).join('')}</div>`;
  if (t === 'shape') {
    h += `<h4>NAIL SHAPE</h4><div class="opts">${SHAPES.map(x => `<button class="opt${S.shape === x.id ? ' on' : ''}" data-t="shape" data-id="${x.id}"><svg viewBox="-14 -40 28 44"><path d="${nailPath(20, 0, -26, x.id)}" fill="#f7c3d6" stroke="#c98a9c" stroke-width="1.4"/></svg><span>${x.n}</span></button>`).join('')}</div>`;
    h += `<h4>NAIL LENGTH</h4><div class="opts">${['short', 'long'].map(x => `<button class="opt${S.len === x ? ' on' : ''}" data-t="len" data-id="${x}"><svg viewBox="-14 -46 28 50"><path d="${nailPath(20, 0, x === 'long' ? -40 : -20, 'round')}" fill="#f7c3d6" stroke="#c98a9c" stroke-width="1.4"/></svg><span>${x}</span></button>`).join('')}</div>`;
  }
  $('opts').innerHTML = h;
  document.querySelectorAll('.tabbtn').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('toolName').textContent = toolLabel();
  $('remover').classList.toggle('on', tool.type === 'remover');
  $('allBtn').disabled = tool.type === 'ring';
}
function toolLabel() {
  if (tool.type === 'remover') return 'polish remover: click a nail to clean it';
  const f = { polish: POLISH, pattern: PATTERNS, tip: TIPS, sticker: STICKERS, gem: GEMS, ring: RINGS }[tool.type];
  const x = f && f.find(o => o.id === tool.id);
  return x ? `${x.n}: click a ${tool.type === 'ring' ? 'finger' : 'nail'} ✦` : '';
}
function apply(i) {
  const n = S.nails[i];
  if (tool.type === 'polish') n.p = tool.id;
  if (tool.type === 'pattern') { if (!n.p) n.p = 'baby'; n.pat = n.pat === tool.id ? null : tool.id }
  if (tool.type === 'tip') { if (!n.p) n.p = 'baby'; n.tip = n.tip === tool.id ? null : tool.id }
  if (tool.type === 'sticker') n.st = n.st === tool.id ? null : tool.id;
  if (tool.type === 'gem') n.gem = n.gem === tool.id ? null : tool.id;
  if (tool.type === 'ring') S.rings[i] = S.rings[i] === tool.id ? null : tool.id;
  if (tool.type === 'remover') { S.nails[i] = { p: null, pat: null, tip: null, st: null, gem: null }; S.rings[i] = null }
}

/* ---------- judging one client (no mercy) ---------- */
function rate(c, timeFrac) {
  const o = c.o, N = S.nails, painted = N.filter(n => n.p), notes = [], good = [];
  let s = 0;
  s += painted.length / 10 * 15;
  if (painted.length < 10) notes.push(painted.length ? `you only did ${painted.length} of 10 nails?!` : 'you didn’t paint ANYTHING');
  // colour
  let colOk;
  if (o.anyOf) colOk = painted.length ? painted.filter(n => o.anyOf[0].includes(n.p) || (n.pat && o.anyOf[1].includes(n.pat)) || o.col.includes(n.p)).length / painted.length : 0;
  else colOk = painted.length ? painted.filter(n => o.col.includes(n.p)).length / painted.length : 0;
  s += colOk * 25;
  if (painted.length && colOk < .6) notes.push(`wrong colours. she said ${o.anyOf ? 'chrome or aura' : o.col.slice(0, 2).map(NAME).join(' or ')}`);
  else if (colOk >= .9) good.push('colours = exactly what she asked for');
  // pattern
  if (o.pat && !o.patOptional) {
    const pf = N.filter(n => n.pat && o.pat.includes(n.pat)).length / 10;
    s += Math.min(1, pf / .6) * 15;
    if (pf < .3) notes.push(`where’s the ${NAME(o.pat[0])}?? that was the whole point`); else if (pf >= .6) good.push(`the ${NAME(o.pat[0])} art is so clean`);
  } else if (o.minimal) { const busy = N.filter(n => n.pat || n.st || n.gem || n.tip).length; s += busy ? 0 : 15; if (busy) notes.push('she said SIMPLE. what is all this?') }
  else s += 15;
  const wrongPat = N.filter(n => n.pat && !(o.pat || []).includes(n.pat)).length;
  if (wrongPat > 2) { s -= 6; notes.push('random patterns she never asked for 😬') }
  // shape + length
  s += o.shapes.includes(S.shape) ? 8 : 0; if (!o.shapes.includes(S.shape)) notes.push(`she wanted ${o.shapes.slice(0, 2).join(' or ')} nails`);
  s += o.len === 'any' || o.len === S.len ? 7 : 0; if (o.len !== 'any' && o.len !== S.len) notes.push(`${o.len} nails, she said ${o.len.toUpperCase()}`);
  // decorations
  const used = new Set(N.flatMap(n => [n.tip, n.st, n.gem]).filter(Boolean));
  if (o.need) { const miss = o.need.filter(x => !N.some(n => n.tip === x || n.gem === x || n.st === x)); s += miss.length ? 0 : 15; if (miss.length) notes.push(`no ${miss.map(NAME).join(' + ')}?? she was SPECIFIC`) }
  else if (o.deco.length) { const hit = [...used].some(u => o.deco.includes(u)); s += hit ? 15 : 0; if (!hit) notes.push(`no ${NAME(o.deco[0])}s… she asked for them`) }
  else if (!o.minimal) s += 15;
  if (o.extra) { const loaded = N.filter(n => (n.gem || n.st || n.tip)).length; if (loaded >= 6) { s += 5; good.push('maximalist queen energy 👑') } else notes.push('she said EVERYTHING. go bigger') }
  // tidy + rings
  const cols = new Set(painted.map(n => n.p)); s += cols.size <= 3 ? 5 : 0; if (cols.size > 3) notes.push('too many polishes, it’s a mess');
  const rings = S.rings.filter(Boolean).length;
  if (o.ring) { if (rings) { s += 5; } else notes.push('she wanted a ring 💍') } else if (rings > 3) { s -= 4; notes.push('so. many. rings.') }
  if (o.strict && painted.length && colOk < .8) s -= 8;
  // speed bonus
  if (timeFrac > .5) { s += 5; good.push('fast AND good ⚡') }
  return { score: Math.max(0, Math.min(100, Math.round(s))), notes, good };
}

/* ---------- the shift ---------- */
function scheduleFor(d) {
  const sp = Math.pow(.85, d - 1);
  return [['sasha', 0], ['priya', 14], ['lexi', 42], ['diane', 80], ['kiki', 112], ['raven', 146], ['rose', 182]].map(([id, t]) => ({ id, t: Math.round(t * sp) }));
}
function newGame() {
  const mul = Math.pow(.85, day - 1);
  game = { t: 0, sched: scheduleFor(day), queue: [], cur: null, svcLeft: 0, svcMax: 1, done: [], tips: 0, happy: 0, left: 0, scores: [], events: [{ t: Math.round(58 * mul), kind: 'phone', done: false }, { t: Math.round(96 * mul), kind: 'walkin', done: false }], paused: false, mul, timer: null, dianeLate: false };
  S = blank('1'); render(); drawClient(); drawLobby(); hud();
  clearInterval(game.timer); game.timer = setInterval(tick, 1000); tick(true);
}
function spawn(id, opts = {}) {
  const c = CLIENTS[id]; const max = Math.round(c.pat * game.mul * (opts.patMul || 1));
  const w = { id, c, max, left: max, mood: 'happy', say: opts.say || c.hi, sayT: 7, arrived: game.t };
  game.queue.push(w); SFX.bell(); ringDoor(); drawLobby(true); setTimeout(() => say(id, 'hi'), 700);
}
function tick(first) {
  if (!game || game.paused) return;
  if (game.tut && !first) { drawLobby(); return }
  if (!first) game.t++;
  // arrivals
  for (const a of game.sched) if (!a.spawned && game.t >= a.t + (a.id === 'diane' && game.dianeLate ? 30 : 0)) { a.spawned = true; spawn(a.id, a.id === 'diane' && game.dianeAnnoyed ? { patMul: .7, say: 'I SAID I was running late. unbelievable.' } : {}) }
  for (const e of game.events) if (!e.done && game.t >= e.t) { e.done = true; return eventFire(e) }
  // lobby patience
  for (const w of [...game.queue]) {
    w.left--; if (w.sayT > 0) w.sayT--;
    const f = w.left / w.max;
    if (f < .4 && w.mood === 'happy') { w.mood = 'wait'; w.say = w.c.wait; w.sayT = 4 }
    if (w.left <= 0) leaveLobby(w);
  }
  // client at the table
  if (game.cur) {
    game.svcLeft--; const f = game.svcLeft / game.svcMax;
    if (f < .35 && game.cur.mood === 'happy') { game.cur.mood = 'wait'; drawClient(); SFX.tick() }
    if (game.svcLeft <= 0) walkOutMidService();
    const bar = document.querySelector('#client .svc div'); if (bar) bar.style.width = Math.max(0, f * 100) + '%';
  }
  drawLobby(); hud();
  // end of day?
  if (game.sched.every(a => a.spawned) && game.events.every(e => e.done) && !game.queue.length && !game.cur) endShift();
}
function leaveLobby(w) {
  w.mood = 'angry'; w.say = w.c.mad; w.sayT = 3; w.leaving = true; SFX.huff(); say(w.id, 'mad');
  drawLobby();
  setTimeout(() => { game.queue = game.queue.filter(x => x !== w); game.left++; game.scores.push(0); drawLobby(); hud() }, 1400);
  game.queue = game.queue.map(x => x); // keep while animating
  w.left = 9999;
}
function callIn(w) {
  if (!game || game.cur || w.leaving || game.paused) return;
  const idx = game.queue.indexOf(w);
  game.queue.slice(0, idx).forEach(x => { if (!x.leaving) { x.left = Math.round(x.left - x.max * .15); x.say = 'excuse me?? I was here FIRST 😤'; x.sayT = 6 } });
  game.queue.splice(idx, 1);
  game.cur = w; w.mood = w.mood === 'wait' ? 'wait' : 'happy';
  const bonus = w.left / w.max > .6 ? 1 : .85;  // clients who waited long are less patient at the table too
  game.svcMax = Math.round(w.c.svc * game.mul * bonus); game.svcLeft = game.svcMax;
  S = blank(w.c.hand); tool = { type: 'polish', id: 'hot' }; SFX.pop();
  render(); buildPanels(); drawClient(); drawLobby();
}
function walkOutMidService() {
  const w = game.cur; w.mood = 'angry'; drawClient(); SFX.huff(); say(w.id, 'mad');
  game.paused = true;
  showReact(w, 'angry', `<div class="pct">0%</div><h3>she walked out mid-manicure 😱</h3><p class="q">“${w.c.mad}”</p><ul><li class="bad">too slow, she couldn’t sit there any longer</li></ul>`, () => { game.left++; game.scores.push(0); game.cur = null; S = blank(S.hand); render(); drawClient(); hud() });
}
function done() {
  if (!game || !game.cur || game.paused) return;
  const w = game.cur, r = rate(w.c, game.svcLeft / game.svcMax);
  const mood = r.score >= 75 ? 'happy' : r.score >= 50 ? 'wait' : 'angry';
  const tip = r.score >= 92 ? 20 : r.score >= 80 ? 12 : r.score >= 65 ? 6 : 0;
  const stars = Math.max(1, Math.round(r.score / 20));
  const line = r.score >= 75 ? w.c.love : r.score >= 50 ? w.c.meh : w.c.bad;
  const title = r.score >= 92 ? 'she’s OBSESSED 💅' : r.score >= 75 ? 'she loves them ♡' : r.score >= 50 ? 'hmm… they’re okay' : 'she wants a REFUND 😭';
  const items = r.notes.slice(0, 3).map(n => `<li class="bad">${n}</li>`).concat(r.good.slice(0, 2).map(n => `<li class="good">${n}</li>`)).join('');
  game.paused = true;
  if (tip) SFX.register(); else SFX.huff();
  if (r.score >= 75) { SFX.yay(); say(w.id, 'love') } else if (r.score < 50) say(w.id, 'mad');
  showReact(w, mood, `<div class="pct">${r.score}%</div><div>${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</div><h3>${title}</h3><p class="q">“${line}”</p><ul>${items}</ul><div class="tip">${tip ? `+$${tip} tip 💸` : 'no tip.'}</div>`, () => {
    game.tips += tip; game.scores.push(r.score); if (r.score >= 75) game.happy++;
    game.cur = null; S = blank(S.hand); render(); drawClient(); hud();
  }, 'NEXT CLIENT ♥');
}
function showReact(w, mood, html, after, btn = 'OKAY…') {
  const R = $('react'); R.classList.remove('hidden');
  R.innerHTML = `<div class="card"><img src="${IMG(w.id, mood)}" alt="${w.c.n}"><div style="flex:1;text-align:center"><b style="color:#d4377f">${w.c.n}</b>${html}<button class="pill" id="rOk">${btn}</button></div></div>`;
  $('rOk').onclick = () => { R.classList.add('hidden'); game.paused = false; after && after() };
}
function eventFire(e) {
  game.paused = true; const R = $('react'); R.classList.remove('hidden'); R.classList.add('evt');
  if (e.kind === 'phone') {
    SFX.phone();
    R.innerHTML = `<div class="card"><img src="phone-${tech.id}.webp" alt="" class="ringing" style="height:140px;width:auto;display:block;margin:0 auto 4px"><h3>*ring ring*</h3><div class="lines"><p><b>Diane:</b> “I’m running 5 minutes late. HOLD my spot.”</p></div><div class="btns"><button class="pill" id="e1">“no problem, I’ll hold it!”</button><button class="pill ghost" id="e2">“sorry, first come first served”</button></div></div>`;
    $('e1').onclick = () => { game.dianeLate = true; close() };
    $('e2').onclick = () => { game.dianeAnnoyed = true; close() };
  } else {
    SFX.bell(); ringDoor();
    const other = game.queue.find(x => !x.leaving) || game.cur;
    R.innerHTML = `<div class="card"><h3>🚪 *ding ding* a walk-in!</h3><div class="two"><img src="${IMG('gloria', 'happy')}" alt="Auntie Gloria">${other ? `<img src="${IMG(other.id, 'angry')}" alt="${other.c.n}">` : ''}</div><div class="lines"><p><b>Auntie Gloria:</b> “I don’t have an appointment but it’s an EMERGENCY! my daughter’s wedding is TONIGHT!”</p>${other ? `<p><b>${other.c.n}:</b> “excuse me?? MY appointment is now.”</p>` : ''}</div><div class="btns"><button class="pill" id="e1">squeeze her in first</button><button class="pill ghost" id="e2">appointments first, sorry!</button></div></div>`;
    $('e1').onclick = () => { close(); spawn('gloria'); const g = game.queue.pop(); game.queue.unshift(g); game.queue.forEach(x => { if (x !== g) { x.left = Math.round(x.left - x.max * .2); x.say = 'she cut the line?! 😤'; x.sayT = 6 } }); drawLobby() };
    $('e2').onclick = () => { close(); spawn('gloria', { patMul: .8, say: 'fine… but HURRY, sweetie' }) };
  }
  function close() { R.classList.add('hidden'); R.classList.remove('evt'); game.paused = false; drawLobby() }
}
function ringDoor() { const d = $('door'); d.classList.remove('ring'); void d.offsetWidth; d.classList.add('ring') }

/* ---------- lobby + client card ---------- */
function drawLobby(entering) {
  const L = $('lobby'); L.querySelectorAll('.waiter,.callme').forEach(x => x.remove());
  if (!game) return;
  if (!game.cur && game.queue.some(w => !w.leaving)) { const c = document.createElement('div'); c.className = 'callme'; c.textContent = '👆 click a client to call her in!'; L.appendChild(c) }
  game.queue.forEach((w, i) => {
    const d = document.createElement('div'); d.className = 'waiter' + (w.leaving ? ' leave' : '');
    d.style.left = (44 + i * 160) + 'px';
    const f = Math.max(0, w.left / w.max), col = f > .6 ? '#4cd07d' : f > .3 ? '#ffc53d' : '#ff4f6d';
    d.innerHTML = (w.sayT > 0 ? `<div class="bubble">${w.say}</div>` : '') + `<div class="nm">${w.c.n}</div><div class="bar"><div style="width:${Math.min(100, f * 100)}%;background:${col}"></div></div><img src="${IMG(w.id, w.mood)}" alt="${w.c.n}">`;
    d.onclick = () => callIn(w);
    L.appendChild(d);
  });
}
function drawClient() {
  setTimeout(() => { try { updWant() } catch (e) { } }, 0);
  const C = $('client');
  if (!game || !game.cur) { C.innerHTML = `<h3>your table</h3><div class="empty">✨ station free ✨<br><br>call the next client in from the waiting area</div>`; return }
  const w = game.cur, o = w.c.o;
  const chips = `<ul class="want" id="wantList">${wants(o).map(w => `<li><i>${w.ic}</i><span>${w.t}</span><em>✓</em></li>`).join('')}</ul>`;
  C.innerHTML = `<h3>${w.c.n}</h3><div class="who"><img src="${IMG(w.id, w.mood)}" alt="${w.c.n}"><div class="target">${targetSVG(o)}<span>like this ↖</span></div></div><div class="say">“${w.c.ask}”</div>${chips}<div class="svc"><div style="width:${game.svcLeft / game.svcMax * 100}%"></div></div>`;
}
function wants(o) {
  const N = () => S.nails, L = [];
  L.push({ ic: '💅', t: `<b>${o.shapes.slice(0, 2).join(' or ')}</b> shape`, ok: () => o.shapes.includes(S.shape) });
  if (o.len !== 'any') L.push({ ic: '📏', t: `<b>${o.len}</b> nails`, ok: () => S.len === o.len });
  const colOk = n => o.col.includes(n.p) || (o.anyOf && (o.anyOf[0].includes(n.p) || (n.pat && o.anyOf[1].includes(n.pat))));
  L.push({ ic: '🎨', t: o.anyOf ? '<b>chrome or aura</b> polish' : `<b>${o.col.slice(0, 2).map(NAME).join(' or ')}</b> polish`, ok: () => N().filter(colOk).length >= 10 });
  if (o.pat && !o.patOptional) L.push({ ic: '✨', t: `<b>${NAME(o.pat[0])}</b> nail art`, ok: () => N().filter(n => n.pat && o.pat.includes(n.pat)).length >= 6 });
  if (o.minimal) L.push({ ic: '🤍', t: '<b>simple</b>: no art or bling', ok: () => !N().some(n => n.pat || n.st || n.gem || n.tip) });
  (o.need || (o.deco.length ? [o.deco[0]] : [])).forEach(d => L.push({ ic: '💎', t: `<b>${NAME(d)}</b>`, ok: () => N().some(n => n.tip === d || n.gem === d || n.st === d) }));
  if (o.ring) L.push({ ic: '💍', t: 'a <b>ring</b>', ok: () => S.rings.some(Boolean) });
  if (o.extra) L.push({ ic: '👑', t: '<b>lots</b> of bling (6+ nails)', ok: () => N().filter(n => n.gem || n.st || n.tip).length >= 6 });
  return L;
}
function updWant() {
  const u = $('wantList'); if (!u || !game || !game.cur) return;
  wants(game.cur.c.o).forEach((w, i) => { const li = u.children[i]; if (li) li.classList.toggle('ok', !!w.ok()) });
}
function hud() {
  if (!game) return;
  const m = 9 * 60 + game.t * 2, h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1;
  $('clock').textContent = `${h12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  $('tips').textContent = '$' + game.tips; $('nHappy').textContent = game.happy; $('nLeft').textContent = game.left; $('dayN').textContent = day;
  $('stars').textContent = game.scores.length ? (game.scores.reduce((a, b) => a + b, 0) / game.scores.length / 20).toFixed(1) : '–';
}
function endShift() {
  clearInterval(game.timer);
  const avg = game.scores.length ? Math.round(game.scores.reduce((a, b) => a + b, 0) / game.scores.length) : 0;
  const great = avg >= 80 && game.left === 0, ok = avg >= 55 && game.left <= 2;
  const line = great ? 'that was the longest shift of my LIFE… but we ATE 💅' : ok ? 'thank god it’s over… my feet are KILLING me 😮‍💨' : 'never. again. who let me run a salon?? 😭';
  const rank = great ? 'NAIL QUEEN 👑' : ok ? 'solid shift ✦' : 'chaos manager 🌀';
  ['scShift'].forEach(s => $(s).classList.add('hidden'));
  const E = $('scEnd'); E.classList.remove('hidden');
  E.innerHTML = `<div class="card"><h2>⏰ clocked out!</h2><p style="margin:2px 0;font-weight:900;color:#7a4a70">day ${day} · ${rank}</p><div class="row"><div><b>$${game.tips}</b>tips</div><div><b>${game.happy}</b>happy clients</div><div><b>${game.left}</b>walked out</div><div><b>${avg}%</b>average</div></div><div class="tech-say"><img src="${tech.img}" alt="${tech.n}"><p>${tech.n}: “${line}”</p></div><button class="pill" id="nextDay">NEXT DAY (harder) »</button> <button class="pill ghost" id="again">replay day ${day}</button></div>`;
  great ? SFX.yay() : SFX.huff();
  $('nextDay').onclick = () => { day++; startShift() };
  $('again').onclick = () => startShift();
}
let tutShown = false;
function nailTutorial() {
  if (tutShown || day !== 1 || !window.Coach) return; tutShown = true; game.tut = true;
  const first = game.queue[0]; if (!first) { game.tut = false; return }
  const o = first.c.o, nm = first.c.n, N = () => S.nails;
  const tab = t => ({ el: `.tabbtn[data-tab="${t}"]`, text: `open the <b>${{ art: 'nail art', designs: 'tips + bling', rings: 'rings', shape: 'shape' }[t]}</b> tab`, done: () => $('tab').dataset.on === t });
  const steps = [
    { el: '#lobby .waiter', text: `<b>${nm}</b> just walked in! 👆 click her to bring her to your table`, done: () => !!game.cur },
    { el: '#wantList', text: `this is <b>her order</b> ✦ every line gets a ✓ when you get it right`, time: 5000 },
  ];
  steps.push(tab('shape'));
  steps.push({ el: `#opts [data-t="shape"][data-id="${o.shapes[0]}"]`, text: `pick a <b>${o.shapes[0]}</b> shape`, done: () => o.shapes.includes(S.shape) });
  if (o.len !== 'any') steps.push({ el: `#opts [data-t="len"][data-id="${o.len}"]`, text: `now make them <b>${o.len}</b>`, done: () => S.len === o.len });
  const c0 = o.col[0];
  steps.push({ el: `#rack [data-id="${c0}"]`, text: `pick the <b>${NAME(c0)}</b> polish 💅`, done: () => tool.type === 'polish' && o.col.includes(tool.id) });
  steps.push({ el: '#allBtn', text: `tap here to paint <b>all 10 nails</b> at once (or click each nail)`, done: () => N().filter(n => o.col.includes(n.p)).length >= 10 });
  if (o.pat && !o.patOptional) {
    steps.push(tab('art'));
    steps.push({ el: `#opts [data-t="pattern"][data-id="${o.pat[0]}"]`, text: `pick <b>${NAME(o.pat[0])}</b>`, done: () => tool.id === o.pat[0] });
    steps.push({ el: '#stage', text: `click nails to add it ✦`, done: () => N().filter(n => n.pat === o.pat[0]).length >= 3 });
  }
  (o.need || (o.deco.length ? [o.deco[0]] : [])).forEach(d => {
    const t = STICKERS.some(x => x.id === d) ? 'art' : 'designs';
    steps.push(tab(t));
    steps.push({ el: `#opts [data-id="${d}"]`, text: `pick the <b>${NAME(d)}</b>`, done: () => tool.id === d });
    steps.push({ el: '#stage', text: `click a few nails to add it ✦`, done: () => N().some(n => n.tip === d || n.gem === d || n.st === d) });
  });
  if (o.ring) { steps.push(tab('rings')); steps.push({ el: '#opts [data-t="ring"]', text: 'pick a ring', done: () => tool.type === 'ring' }); steps.push({ el: '#stage', text: 'click a finger to put it on 💍', done: () => S.rings.some(Boolean) }) }
  steps.push({ el: '#doneBtn', text: `all done? press <b>DONE</b> to see what she thinks! (the clock starts after this ⏰)`, done: () => !game.cur || game.paused });
  setTimeout(() => Coach.run(steps, { onEnd: () => { if (game) game.tut = false } }), 900);
}
function startShift() { $('scStart').classList.add('hidden'); $('scEnd').classList.add('hidden'); $('scShift').classList.remove('hidden'); $('techImg').src = tech.img; $('techName').textContent = tech.n + ' · nail tech'; buildPanels(); newGame(); nailTutorial() }

/* ---------- events ---------- */
$('hands').addEventListener('click', e => {
  const g = e.target.closest('.finger'); if (!g || !game || !game.cur || game.paused) return;
  apply(+g.dataset.i); tool.type === 'polish' ? SFX.brush() : SFX.pop(); render();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b || b.closest('#hands')) return;
  const t = b.dataset.t, id = b.dataset.id;
  if (['polish', 'pattern', 'tip', 'sticker', 'gem', 'ring'].includes(t)) tool = { type: t, id };
  if (t === 'shape') S.shape = id;
  if (t === 'len') S.len = id;
  SFX.pop(); buildPanels(); render();
});
document.querySelectorAll('.tabbtn').forEach(b => b.onclick = () => { $('tab').dataset.on = b.dataset.tab; buildPanels() });
$('remover').onclick = () => { tool = { type: 'remover' }; buildPanels() };
$('allBtn').onclick = () => { if (!game || !game.cur || tool.type === 'ring') return; for (let i = 0; i < 10; i++) apply(i); SFX.brush(); render() };
$('resetBtn').onclick = () => { if (!game || !game.cur) return; S = blank(S.hand); buildPanels(); render() };
$('doneBtn').onclick = done;
// tech picker
$('techs').innerHTML = TECHS.map(t => `<div class="tech" data-tech="${t.id}"><img src="${t.img}" alt="${t.n}"><div>${t.n}</div></div>`).join('');
document.querySelectorAll('.tech').forEach(d => d.onclick = () => { tech = TECHS.find(t => t.id === d.dataset.tech); document.querySelectorAll('.tech').forEach(x => x.classList.toggle('on', x === d)); $('clockIn').disabled = false; SFX.pop() });
$('clockIn').onclick = () => { SFX.register(); try { GameSound.init('salon') } catch (e) { } startShift() };

/* ---------- svg patterns ---------- */
$('defs').innerHTML = `
<pattern id="gPink" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#ff8cc4"/><circle cx="2" cy="2" r="1.1" fill="#fff"/><circle cx="5.5" cy="5" r="1" fill="#ff3d97"/><circle cx="5" cy="1.5" r=".7" fill="#ffe0ef"/></pattern>
<pattern id="gSilver" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#cdd7e4"/><circle cx="2" cy="2" r="1.1" fill="#fff"/><circle cx="5.5" cy="5" r="1" fill="#8e9db3"/></pattern>
<pattern id="gGold" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#e1b450"/><circle cx="2" cy="2" r="1.1" fill="#fff3c4"/><circle cx="5.5" cy="5" r="1" fill="#a87a1f"/></pattern>
<linearGradient id="gHolo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc6e6"/><stop offset=".33" stop-color="#c9b4ff"/><stop offset=".66" stop-color="#a8ecff"/><stop offset="1" stop-color="#d4ffd9"/></linearGradient>
<linearGradient id="gChrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d97a6"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".55" stop-color="#b9c2cf"/><stop offset=".8" stop-color="#eef2f7"/><stop offset="1" stop-color="#7d8796"/></linearGradient>
<pattern id="p_stripes" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="9" height="3.2" fill="#fff"/></pattern>
<pattern id="p_polka" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="2.1" fill="#fff"/><circle cx="7.5" cy="7.5" r="2.1" fill="#fff"/></pattern>
<pattern id="p_leopard" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e3b26a" opacity=".55"/><path d="M3 3c2-1 4 0 4 2s-3 3-4 2-2-3 0-4z" fill="#8a5a22" stroke="#24150a" stroke-width="1.3"/><path d="M10 9c2-1 4 0 4 2s-3 3-4 2-2-3 0-4z" fill="#8a5a22" stroke="#24150a" stroke-width="1.3"/><circle cx="12" cy="3" r="1.2" fill="#24150a"/><circle cx="4" cy="12" r="1.2" fill="#24150a"/></pattern>
<pattern id="p_zebra" width="14" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 2Q7 -1 14 2L14 5Q7 2 0 5Z" fill="#111"/><path d="M0 8Q5 6 9 8L9 10Q5 8 0 10Z" fill="#111"/></pattern>
<pattern id="p_flowers" width="18" height="18" patternUnits="userSpaceOnUse"><g transform="translate(9 9)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 3.2).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 3.2).toFixed(1)}" r="2.4" fill="#fff"/>`).join('')}<circle r="1.8" fill="#ffd34d"/></g></pattern>
<pattern id="p_hearts" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 9.5l-3.5-3.5a2.2 2.2 0 0 1 3.5-2.5 2.2 2.2 0 0 1 3.5 2.5z" fill="#e8264f"/></pattern>
<pattern id="p_checker" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#111"/><rect x="5" y="5" width="5" height="5" fill="#111"/></pattern>
<pattern id="p_marble" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M-2 8C8 2 12 16 22 10S32 4 34 12M-2 22C6 18 12 28 20 24S30 18 34 26" stroke="#fff" stroke-width="1.6" fill="none" opacity=".9"/><path d="M4 14C10 12 14 18 20 16" stroke="#c9c9d4" stroke-width="1" fill="none"/></pattern>
<radialGradient id="p_aura" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff6a8"/><stop offset=".35" stop-color="#ff9ad5" stop-opacity=".95"/><stop offset=".7" stop-color="#b98cff" stop-opacity=".85"/><stop offset="1" stop-color="#8ed2ff" stop-opacity=".6"/></radialGradient>`;
buildPanels(); render();
window.__nails = { rate: () => game && game.cur && rate(game.cur.c, 1), set: o => { Object.assign(S, o); render(); buildPanels() }, S: () => S, game: () => game, call: i => game && callIn(game.queue[i]), done, tick: n => { for (let i = 0; i < n; i++) tick() } };
})();
