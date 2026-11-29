/* photobooth: camera + strip designs */
(() => {
const $ = id => document.getElementById(id);
const video = $('video'), out = $('out'), ctx = out.getContext('2d');
const W = 560, H = 1500;
let stream = null, pics = [], frame = localStorage.getItem('tscStrip') || 'leopard';

/* images used by some strips */
const IMG = {};
[['leopard', 'blue-leopard-sparkle.jpg'], ['glitter', 'pink-glitter.jpg']].forEach(([k, src]) => {
  const im = new Image(); im.onload = () => { IMG[k] = im; drawThumbs(); render() }; im.src = src;
});

/* seeded random so a design looks the same every time */
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- drawing helpers ---------- */
const rect = (x, y, w, h, c, g = ctx) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
function cover(g, img, x, y, w, h) {
  const iw = img.width, ih = img.height, k = Math.max(w / iw, h / ih), sw = w / k, sh = h / k;
  g.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
}
function tileImg(g, img, w, h, size) {
  if (!img) return false; const k = size / img.width, th = img.height * k;
  for (let y = 0; y < h; y += th) for (let x = 0; x < w; x += size) g.drawImage(img, x, y, size, th);
  return true;
}
function star(g, cx, cy, R, r, rot = 0) {
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d) } g.closePath();
}
function wavyRect(g, x, y, w, h, amp, step) {
  g.beginPath();
  for (let i = 0; i <= w; i += 2) g.lineTo(x + i, y + Math.sin(i / step * Math.PI * 2) * amp);
  for (let i = 0; i <= h; i += 2) g.lineTo(x + w + Math.sin(i / step * Math.PI * 2) * amp, y + i);
  for (let i = w; i >= 0; i -= 2) g.lineTo(x + i, y + h + Math.sin(i / step * Math.PI * 2) * amp);
  for (let i = h; i >= 0; i -= 2) g.lineTo(x + Math.sin(i / step * Math.PI * 2) * amp, y + i);
  g.closePath();
}
function flower(g, x, y, r, petal, mid) {
  g.fillStyle = petal; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .8, 0, 7); g.fill() }
  g.fillStyle = mid; g.beginPath(); g.arc(x, y, r * .7, 0, 7); g.fill();
}
function sparkleStar(g, x, y, s, c = '#fff') { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fill() }

/* photo slots: 4 stacked */
function slots(m = 42, top = 42, bottom = 110, gap = 18) {
  const h = (H - top - bottom - gap * 3) / 4;
  return [0, 1, 2, 3].map(i => ({ x: m, y: top + i * (h + gap), w: W - m * 2, h }));
}
function photo(g, i, s, empty = '#f4f1ec', emptyInk = '#c9c0b8') {
  if (pics[i]) cover(g, pics[i], s.x, s.y, s.w, s.h);
  else { rect(s.x, s.y, s.w, s.h, empty, g); g.fillStyle = emptyInk; g.font = 'italic 26px Georgia'; g.textAlign = 'center'; g.fillText(['smile ♡', 'pose ✦', 'silly face!', 'cute again ♡'][i], s.x + s.w / 2, s.y + s.h / 2 + 8) }
}
function caption(g, text, y, color, font = 'italic bold 30px Georgia') { g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.fillText(text, W / 2, y) }

/* ---------- the strips ---------- */
const STRIPS = {
  leopard: { name: 'blue leopard', draw(g) {
    if (!tileImg(g, IMG.leopard, W, H, 360)) rect(0, 0, W, H, '#1d2f5a', g);
    slots().forEach((s, i) => { rect(s.x - 8, s.y - 8, s.w + 16, s.h + 16, '#fff', g); photo(g, i, s) });
    for (let i = 0; i < 14; i++) sparkleStar(g, rnd() * W, rnd() * H, 6 + rnd() * 10);
    caption(g, 'thesweetcherry ❄', H - 42, '#fff');
  } },
  glitter: { name: 'hot pink glitter', draw(g) {
    if (!tileImg(g, IMG.glitter, W, H, 560)) rect(0, 0, W, H, '#e0469a', g);
    slots().forEach((s, i) => { g.save(); g.shadowColor = 'rgba(120,0,60,.35)'; g.shadowBlur = 10; rect(s.x - 7, s.y - 7, s.w + 14, s.h + 14, '#fff', g); g.restore(); photo(g, i, s) });
    for (let i = 0; i < 16; i++) sparkleStar(g, rnd() * W, rnd() * H, 8 + rnd() * 12);
    caption(g, 'thesweetcherry ♡', H - 42, '#fff');
  } },
  blush: { name: 'classic blush', draw(g) {
    rect(0, 0, W, H, '#f6c3c3', g);
    const ss = slots(34, 48, 150, 26); ss.forEach((s, i) => { rect(s.x, s.y, s.w, s.h, '#f8eee3', g); photo(g, i, { x: s.x + 8, y: s.y + 8, w: s.w - 16, h: s.h - 16 }, '#f8eee3', '#e2b9b9') });
    caption(g, 'thesweetcherry', H - 70, '#c97a86', 'italic 34px Georgia');
    caption(g, new Date().toLocaleDateString('en-GB'), H - 34, '#c97a86', '16px "Courier New"');
  } },
  polka: { name: 'red polka star', draw(g) {
    rect(0, 0, W, H, '#fbf1e2', g);
    g.fillStyle = '#9e1b2a'; for (let y = 20, r = 0; y < H; y += 44, r++) for (let x = r % 2 ? 44 : 22; x < W; x += 44) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill() }
    // lace edges
    [0, H].forEach(edge => { const dir = edge ? -1 : 1; rect(0, edge ? H - 34 : 0, W, 34, '#9e1b2a', g); g.fillStyle = '#9e1b2a'; for (let x = 0; x < W + 20; x += 20) { g.beginPath(); g.arc(x, edge + dir * 34, 10, 0, 7); g.fill() } g.fillStyle = '#fbf1e2'; for (let x = 10; x < W; x += 20) { g.beginPath(); g.arc(x, edge + dir * 20, 3.2, 0, 7); g.fill() } });
    const ss = slots(56, 70, 240, 34);
    ss.forEach((s, i) => {
      // gingham border
      const b = 16; for (let x = s.x - b; x < s.x + s.w + b; x += 8) for (let y = s.y - b; y < s.y + s.h + b; y += 8) { const dark = ((x - s.x) / 8 + (y - s.y) / 8) % 2 === 0; rect(x, y, 8, 8, dark ? '#a3202e' : '#cf4b4f', g) }
      photo(g, i, s);
    });
    // stitched stars
    [[ss[0].x + ss[0].w + 4, ss[0].y - 6, .3], [ss[1].x - 8, ss[1].y - 14, -.2], [ss[2].x + ss[2].w + 2, ss[2].y + ss[2].h - 6, .1], [ss[3].x - 6, ss[3].y + ss[3].h, -.3]].forEach(([x, y, rot]) => {
      star(g, x, y, 52, 24, rot); g.fillStyle = '#a3202e'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#7c1420'; g.stroke();
      star(g, x, y, 42, 19, rot); g.setLineDash([5, 4]); g.strokeStyle = '#fbd3c8'; g.lineWidth = 2; g.stroke(); g.setLineDash([]);
    });
    // typewriter labels
    [['sweet little', H - 150, -1.5], ['memories ♡', H - 98, 1.2]].forEach(([t, y, rot]) => {
      g.save(); g.translate(W / 2, y); g.rotate(rot * Math.PI / 180); g.font = '34px "Courier New"'; const w = g.measureText(t).width + 26;
      rect(-w / 2, -32, w, 44, '#e8decb', g); g.fillStyle = '#2b2522'; g.textAlign = 'center'; g.fillText(t, 0, 0); g.restore();
    });
  } },
  checker: { name: 'cherry checker', draw(g) {
    rect(0, 0, W, H, '#d2361f', g);
    g.save(); g.translate(W / 2, H / 2); g.rotate(Math.PI / 4); for (let x = -1200; x < 1200; x += 60) for (let y = -1200; y < 1200; y += 60) if (((x + y) / 60) % 2 === 0) rect(x, y, 60, 60, '#e85a2c', g); g.restore();
    for (let i = 0; i < 9; i++) flower(g, 30 + rnd() * 500, 30 + rnd() * 1440, 7, '#f39ab0', '#ffe3a3');
    rect(64, 64, W - 128, H - 200, '#f3a2b8', g); rect(76, 76, W - 152, H - 224, '#fff', g);
    slots(84, 84, 156, 12).forEach((s, i) => photo(g, i, s));
    caption(g, 'thesweetcherry ♡', H - 50, '#fff');
  } },
  bubblegum: { name: 'bubblegum', draw(g) {
    rect(0, 0, W, H, '#f8b8e8', g);
    g.fillStyle = '#f29ad8'; for (let y = 120; y < H; y += 300) { g.beginPath(); g.arc(W / 2, y, 210, 0, 7); g.fill() }
    g.setLineDash([24, 10]); g.lineWidth = 16; g.strokeStyle = '#ffad1f'; g.strokeRect(60, 60, W - 120, H - 190); g.setLineDash([]);
    slots(78, 78, 148, 12).forEach((s, i) => photo(g, i, s));
    star(g, W - 46, H - 60, 22, 10); g.fillStyle = '#ffad1f'; g.fill();
    caption(g, 'thesweetcherry', H - 50, '#c0469c');
  } },
  lemon: { name: 'lemon drop', draw(g) {
    rect(0, 0, W, H, '#fbe8a6', g);
    g.fillStyle = '#c8283a'; for (let y = 16; y < H; y += 32) for (let x = (y / 32) % 2 ? 16 : 32; x < W; x += 32) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill() }
    g.fillStyle = '#d42a3c'; wavyRect(g, 52, 52, W - 104, H - 180, 7, 60); g.fill();
    g.fillStyle = '#fff'; g.fillRect(70, 70, W - 140, H - 216);
    slots(78, 78, 146, 12).forEach((s, i) => photo(g, i, s));
    [[40, 300], [W - 40, 700], [40, 1100], [W - 40, 1340]].forEach(([x, y]) => flower(g, x, y, 10, '#d42a3c', '#ffd23f'));
    caption(g, 'thesweetcherry', H - 48, '#c8283a');
  } },
  cocoa: { name: 'cocoa stripe', draw(g) {
    for (let x = 0; x < W; x += 70) { rect(x, 0, 35, H, '#f5b8c8', g); rect(x + 35, 0, 35, H, '#8b5a50', g) }
    g.fillStyle = '#f5b8c8'; for (let y = 0; y < H; y += 60) { g.beginPath(); g.arc(0, y + 30, 26, 0, 7); g.arc(W, y + 30, 26, 0, 7); g.fill() }
    rect(68, 62, W - 136, H - 190, '#4a221d', g);
    slots(86, 80, 146, 14).forEach((s, i) => photo(g, i, s));
    caption(g, 'thesweetcherry', H - 50, '#4a221d', 'italic bold 32px Georgia');
  } },
  matcha: { name: 'matcha', draw(g) {
    rect(0, 0, W, H, '#4f5d1f', g); for (let x = 6; x < W; x += 14) rect(x, 0, 3, H, '#3f4b17', g);
    rect(56, 56, W - 112, H - 184, '#8ea6f0', g); rect(74, 74, W - 148, H - 220, '#fff', g);
    [[66, 66], [W - 66, 66], [66, H - 138], [W - 66, H - 138]].forEach(([x, y]) => { g.fillStyle = '#2e3511'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill() });
    slots(80, 80, 148, 12).forEach((s, i) => photo(g, i, s));
    caption(g, 'thesweetcherry', H - 46, '#dfe8b8');
  } },
  phone: { name: 'cherryBerry phone', draw(g) {
    rect(0, 0, W, H, '#cfe0f7', g);
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 20; rr(g, 26, 16, W - 52, H - 32, 46); g.fillStyle = '#16131a'; g.fill(); g.restore();
    rr(g, 26, 16, W - 52, H - 32, 46); g.lineWidth = 6; g.strokeStyle = '#4b4552'; g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold 20px Arial'; g.textAlign = 'left'; g.fillText('6:24 PM', 60, 66); g.textAlign = 'center'; g.fillText('🍒 cherryBerry', W / 2, 66); g.textAlign = 'right'; g.fillText('▮▮▮ 4G', W - 60, 66);
    const ss = slots(56, 86, 400, 10); ss.forEach((s, i) => photo(g, i, s, '#7fa3b8', '#d5e6ef'));
    // keyboard
    const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'], ky = H - 290;
    rows.forEach((r, ri) => [...r].forEach((k, ki) => { const kw = 40, x = W / 2 - r.length * kw / 2 + ki * kw + 2, y = ky + ri * 52; rr(g, x, y, kw - 5, 44, 9); g.fillStyle = '#2b2730'; g.fill(); g.fillStyle = '#e9e6ee'; g.font = 'bold 17px Arial'; g.textAlign = 'center'; g.fillText(k, x + 17, y + 29) }));
    rr(g, W / 2 - 110, ky + 160, 220, 36, 10); g.fillStyle = '#2b2730'; g.fill();
    g.fillStyle = '#ff7fb6'; g.font = '18px "Courier New"'; g.fillText(new Date().toISOString().slice(0, 10).replace(/-/g, '.'), W / 2, H - 46);
  } },
  computer: { name: 'cherryOS computer', draw(g) {
    rect(0, 0, W, H, '#3a3638', g);
    rr(g, 18, 18, W - 36, H - 230, 18); g.fillStyle = '#e8e2d4'; g.fill();
    rect(46, 46, W - 92, H - 290, '#f2b8c8', g);
    const ss = slots(58, 58, 244, 18); ss.forEach((s, i) => {
      rect(s.x, s.y, s.w, 26, '#fff', g); g.fillStyle = '#111'; g.font = 'bold 15px "Courier New"'; g.textAlign = 'left'; g.fillText('✿  File  Edit  View  Special', s.x + 10, s.y + 18);
      photo(g, i, { x: s.x, y: s.y + 26, w: s.w, h: s.h - 26 });
      // tiny desktop icons
      const ix = s.x + s.w - 44, iy = s.y + 40; rect(ix, iy, 30, 22, '#fff', g); g.strokeStyle = '#111'; g.lineWidth = 2; g.strokeRect(ix, iy, 30, 22); rect(ix, iy - 5, 12, 6, '#fff', g); g.strokeRect(ix, iy - 5, 12, 6);
      g.fillStyle = '#fff'; g.font = 'bold 11px "Courier New"'; g.textAlign = 'center'; g.fillText(['Folder', 'Trash', 'Memo', 'Photos'][i], ix + 15, iy + 38);
    });
    g.fillStyle = '#8a8478'; g.font = '16px Arial'; g.textAlign = 'right'; g.fillText('thesweetcherry®', W - 50, H - 236);
    rect(W - 110, H - 270, 50, 6, '#8a8478', g);
    // keyboard + mouse
    rr(g, 30, H - 180, W - 140, 120, 10); g.fillStyle = '#e8e2d4'; g.fill();
    for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) { rr(g, 42 + k * 30, H - 168 + r * 26, 25, 21, 4); g.fillStyle = '#fbf8f2'; g.fill(); g.strokeStyle = '#bdb5a5'; g.lineWidth = 1; g.stroke() }
    rr(g, W - 92, H - 150, 54, 80, 24); g.fillStyle = '#e8e2d4'; g.fill();
    g.fillStyle = '#fff'; g.font = '16px Arial'; g.textAlign = 'right'; g.fillText(new Date().toISOString().slice(0, 10).replace(/-/g, '.'), W - 30, H - 24);
  } },
  snow: { name: 'snowy night', draw(g) {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1b2b55'); gr.addColorStop(1, '#4a6fa8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; for (let i = 0; i < 380; i++) { g.globalAlpha = .4 + rnd() * .6; g.beginPath(); g.arc(rnd() * W, rnd() * H, 1 + rnd() * 3.5, 0, 7); g.fill() } g.globalAlpha = 1;
    slots().forEach((s, i) => { rect(s.x - 6, s.y - 6, s.w + 12, s.h + 12, '#fff', g); photo(g, i, s) });
    g.font = '30px serif'; for (let y = 40; y < H; y += 150) { g.fillStyle = '#fff'; g.fillText('❄', 20, y); g.fillText('❄', W - 20, y + 70) }
    caption(g, 'thesweetcherry ❄', H - 42, '#fff');
  } },
  plaid: { name: 'winter plaid', draw(g) {
    rect(0, 0, W, H, '#1f3f7a', g);
    for (let x = 0; x < W; x += 48) rect(x, 0, 18, H, 'rgba(10,18,40,.45)', g); for (let y = 0; y < H; y += 48) rect(0, y, W, 18, 'rgba(10,18,40,.45)', g);
    for (let x = 24; x < W; x += 48) rect(x, 0, 2, H, 'rgba(235,242,255,.8)', g); for (let y = 24; y < H; y += 48) rect(0, y, W, 2, 'rgba(235,242,255,.8)', g);
    slots().forEach((s, i) => { rect(s.x - 6, s.y - 6, s.w + 12, s.h + 12, '#f7faff', g); photo(g, i, s) });
    caption(g, 'thesweetcherry ♡', H - 42, '#fff');
  } },
  white: { name: 'classic white', draw(g) {
    rect(0, 0, W, H, '#fff', g); slots().forEach((s, i) => photo(g, i, s)); caption(g, 'thesweetcherry ♡', H - 42, '#2b56a6');
  } },
};

function drawStrip(g, key) { seed = 7; g.clearRect(0, 0, W, H); STRIPS[key].draw(g) }
function render() { drawStrip(ctx, frame) }

/* thumbnail buttons drawn with the same code */
const grid = $('frameGrid');
function drawThumbs() {
  grid.innerHTML = '';
  Object.entries(STRIPS).forEach(([k, s]) => {
    const b = document.createElement('button'); b.className = 'frame-choice' + (k === frame ? ' active' : ''); b.dataset.frame = k; b.title = s.name;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const keepPics = pics; pics = []; drawStrip(g, k); pics = keepPics;
    b.appendChild(c); const l = document.createElement('span'); l.textContent = s.name; b.appendChild(l); grid.appendChild(b);
  });
}
grid.onclick = e => { const b = e.target.closest('[data-frame]'); if (!b) return; frame = b.dataset.frame; try { localStorage.setItem('tscStrip', frame) } catch (_) {} grid.querySelectorAll('.frame-choice').forEach(x => x.classList.toggle('active', x === b)); tone(1000, .05); render() };

/* ---------- camera ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
let raw = [], mode = localStorage.getItem('tscPhotoMode') || 'color', busy = false;

/* little sounds made in code */
let sac = null;
function sfx() { if (!sac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; sac = new A() } sac.resume(); return sac }
function beep(f, d = .09, v = .12, type = 'sine') { const a = sfx(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .02) }
function shutter() {
  const a = sfx(); if (!a) return; const t = a.currentTime;
  const buf = a.createBuffer(1, a.sampleRate * .2, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  [[0, .05, .5, 2500], [.07, .07, .35, 1500]].forEach(([at, dur, vol, f]) => { const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf; fl.type = 'highpass'; fl.frequency.value = f; g.gain.setValueAtTime(vol, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + dur); s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(t + at); s.stop(t + at + dur + .02) });
  const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(50, t + .08); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.0001, t + .1); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + .12);
}

/* black & white vintage look */
function processed(c) {
  if (mode !== 'bw') return c;
  if (c._bw) return c._bw;
  const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d');
  x.drawImage(c, 0, 0); const im = x.getImageData(0, 0, o.width, o.height), p = im.data, W2 = o.width / 2, H2 = o.height / 2, maxD = Math.hypot(W2, H2);
  for (let i = 0; i < p.length; i += 4) {
    const px = (i / 4) % o.width, py = Math.floor(i / 4 / o.width);
    let v = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11;
    v = (v - 128) * 1.18 + 132;                                   // contrast
    v += (Math.random() - .5) * 26;                               // film grain
    v *= 1 - .35 * Math.pow(Math.hypot(px - W2, py - H2) / maxD, 2); // soft vignette
    p[i] = p[i + 1] = p[i + 2] = Math.max(0, Math.min(255, v));
  }
  x.putImageData(im, 0, 0); c._bw = o; return o;
}
function refreshShots() {
  pics = raw.map(processed);
  pics.forEach((c, i) => { const box = $('s' + i); box.innerHTML = ''; const im = new Image(); im.src = c.toDataURL('image/jpeg', .8); box.appendChild(im) });
}
function setMode(m) {
  mode = m; try { localStorage.setItem('tscPhotoMode', m) } catch (_) {}
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  video.classList.toggle('bw', m === 'bw');
  refreshShots(); render();
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { setMode(b.dataset.mode); beep(900, .05) });

async function camera() {
  try { if (!stream) { stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false }); video.srcObject = stream } $('startCam').classList.add('hidden'); await sequence() }
  catch (e) { alert('Please allow camera access so the photobooth can take your pictures ♡') }
}
function say(big, small = '') { const c = $('countdown'); c.classList.remove('hidden'); c.innerHTML = `<div><b>${big}</b>${small ? `<small>${small}</small>` : ''}</div>` }
function flash() { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go') }
function snap(i) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 480; const x = c.getContext('2d');
  x.translate(640, 0); x.scale(-1, 1); x.drawImage(video, 0, 0, 640, 480); raw[i] = c; refreshShots();
  $('s' + i).classList.remove('pop'); void $('s' + i).offsetWidth; $('s' + i).classList.add('pop');
}
async function sequence() {
  if (busy) return; busy = true; $('takeAgain').disabled = true;
  raw = []; pics = []; for (let i = 0; i < 4; i++) $('s' + i).innerHTML = ''; render();
  say('GET READY!', '4 photos coming up ✦ strike a pose'); [523, 659, 784].forEach((f, k) => setTimeout(() => beep(f, .15, .1), k * 140)); await wait(2200);
  for (let i = 0; i < 4; i++) {
    say(`PHOTO ${i + 1}`, `of 4 ♡ ${['smile!', 'pose!', 'silly face!', 'cute again!'][i]}`); beep(880, .08, .08); await wait(1100);
    for (let n = 3; n >= 1; n--) { say(n); beep(n === 1 ? 990 : 660, .1); await wait(700) }
    $('countdown').classList.add('hidden'); flash(); shutter(); snap(i); render();
    await wait(i < 3 ? 700 : 500);
  }
  say('ALL DONE! ♡', 'pick your strip →'); [784, 988, 1175, 1568].forEach((f, k) => setTimeout(() => beep(f, .14, .1, 'triangle'), k * 110));
  await wait(1500); $('countdown').classList.add('hidden');
  busy = false; $('takeAgain').disabled = false; render();
}
$('startCam').onclick = camera;
$('takeAgain').onclick = async () => { if (!stream) await camera(); else await sequence() };
setMode(mode);
$('savePhoto').onclick = () => { if (!pics.length) return alert('Take your photos first!'); const a = document.createElement('a'); a.download = 'thesweetcherry-photostrip.png'; a.href = out.toDataURL(); a.click() };
if (!STRIPS[frame]) frame = 'leopard';
drawThumbs(); render();
})();
