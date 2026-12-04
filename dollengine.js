/* dollengine.js: draws Cherry, Yaz, Yara and Flo from the layered art in dolls-data.json.
   Handles: each girl's own skin tone on every piece, recolouring, hair in front of / behind the body,
   the bare-tummy layer under crop tops, coats' back panels behind pants, and pants tucked into tall boots. */
(function () {
  const SWATCH = [['pink', '#ff9cc8'], ['hotpink', '#ff2f8e'], ['red', '#d81b2c'], ['burgundy', '#7a1030'], ['orange', '#ff8a2a'], ['gold', '#d9a520'], ['cream', '#f3e3c3'], ['mint', '#8fe3b8'], ['green', '#1f7a3d'], ['teal', '#159e9e'], ['babyblue', '#9fd3ff'], ['navy', '#1d2b6b'], ['lilac', '#c9a2ff'], ['purple', '#7b2fbf'], ['brown', '#6b3e22'], ['black', '#151515'], ['white', '#ffffff'], ['grey', '#8d8d93']];
  const NOSKIN = new Set(['hair', 'hairback', 'eyes', 'lips']);
  let M, P, W, H, ref, PAL;
  const imgs = {}, cache = {};
  const load = src => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src });
  async function init(url) {
    if (M) return M;
    M = await (await fetch(url || 'dolls-data.json')).json(); P = M.pack; W = M.w; H = M.h; PAL = M.pal;
    const r = await load(P.cherryref); const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(r, 0, 0); ref = g.getImageData(0, 0, W, H).data;
    M.byId = {}; for (const it of M.items) M.byId[it.id] = it;
    for (const g of ['cherry', 'yaz', 'yara', 'flo']) { imgs['base-' + g] = await load(P['base-' + g]); imgs['midriff-' + g] = await load(P['midriff-' + g]) }
    return M;
  }
  function hex2hsl(h) { return rgb2hsl(parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255) }
  function rgb2hsl(r, g, b) { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0, l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6 } return [h, s, l] }
  function hue2(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p }
  function hsl2rgb(h, s, l) { if (!s) return [l, l, l]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [hue2(p, q, h + 1 / 3), hue2(p, q, h), hue2(p, q, h - 1 / 3)] }
  function isSkin(r, g, b, i, allowNew) {
    if (!(r > g && g >= b - 4 && r - b > 25 && r > 60)) return false;
    const R = ref[i], G = ref[i + 1], B = ref[i + 2];
    if (Math.max(Math.abs(r - R), Math.abs(g - G), Math.abs(b - B)) < 16) return true;
    if (allowNew && Math.min(R, G, B) > 215) { const yy = i / 4 / W | 0; if (yy < H * .2 || yy > H * .4) return false; for (const p of PAL) { if (Math.max(Math.abs(r - p[0]), Math.abs(g - p[1]), Math.abs(b - p[2])) < 13) return true } }
    return false;
  }
  async function layer(id, girl, c) {
    const it = M.byId[id]; c = c || [null, 1];
    const key = id + '|' + girl + '|' + c[0] + '|' + c[1]; if (cache[key]) return cache[key];
    const vv = it.vars && it.vars[girl], pid = vv ? id + '@' + girl : id;   // her own cut, if this piece has one
    if (!imgs[pid]) imgs[pid] = await load(P[pid]);
    if (vv && it.cat === 'shoes' && !imgs[id]) imgs[id] = await load(P[id]);
    const im = imgs[pid], w = im.width, h = im.height; const can = document.createElement('canvas'); can.width = w; can.height = h; const g = can.getContext('2d'); g.drawImage(im, 0, 0);
    const doSkin = !vv && girl !== 'cherry' && !NOSKIN.has(it.cat); const ox = vv ? vv[0] : it.x, oy = vv ? vv[1] : it.y;
    const target = c[0] ? SWATCH.find(s => s[0] === c[0]) : null; const dark = c[1];
    if (doSkin || target || dark !== 1) {
      const d = g.getImageData(0, 0, w, h), p = d.data, lut = M.luts[girl]; const allowNew = false;
      const th = target ? hex2hsl(target[1]) : null; const neutral = target && ['black', 'white', 'grey'].includes(target[0]);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const k = (y * w + x) * 4; if (p[k + 3] < 6) continue;
        const r = p[k], gg = p[k + 1], b = p[k + 2]; const ri = ((y + oy) * W + (x + ox)) * 4;
        const skin = !vv && !it.noskin && !NOSKIN.has(it.cat) && isSkin(r, gg, b, ri, allowNew);
        if (skin) { if (doSkin) { const v = lut[Math.round((r + gg + b) / 3)]; p[k] = v[0]; p[k + 1] = v[1]; p[k + 2] = v[2] } continue }
        if (!target && dark === 1) continue;
        let [hh, ss, ll] = rgb2hsl(r / 255, gg / 255, b / 255);
        if (target) { if (neutral) { ss = 0; ll = target[0] === 'white' ? .8 + .2 * ll : target[0] === 'black' ? .04 + .3 * ll : .22 + .5 * ll } else { hh = th[0]; ss = Math.min(1, th[1] * (.55 + .45 * Math.max(ss, .4))); ll = Math.min(.97, .12 + .8 * ll * (th[2] / .55) ** .35) } }
        ll = Math.max(0, Math.min(1, ll * dark));
        const o = hsl2rgb(hh, ss, ll); p[k] = o[0] * 255; p[k + 1] = o[1] * 255; p[k + 2] = o[2] * 255;
      }
      g.putImageData(d, 0, 0);
    }
    return (cache[key] = { can, x: ox, y: oy });
  }
  function bootTops(id) {
    const it = M.byId[id]; if (it.tops) return it.tops; const im = imgs[id]; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, im.width, im.height).data; const t = [H, H];
    for (let y = 0; y < im.height; y++) for (let x = 0; x < im.width; x++) if (d[(y * im.width + x) * 4 + 3] > 120) { const s = (x + it.x) < W / 2 ? 0 : 1; if (y + it.y < t[s]) t[s] = y + it.y }
    return (it.tops = [t[0] + Math.round(H * .012), t[1] + Math.round(H * .012)]);
  }
  // look = {sel:{cat:id}, col:{cat:[swatch, darkness]}}
  async function render(canvas, girl, look, bg) {
    const s = look.sel || {}, col = look.col || {};
    const L = [];
    if (s.hair) L.push([s.hair.replace('hair-', 'hairback-'), 'hair']);
    L.push(['BASE']);
    if (s.eyes) L.push([s.eyes]); if (s.lips) L.push([s.lips, 'lips']);
    if (s.top && M.byId[s.top] && M.byId[s.top].back) L.push([s.top.replace('top-', 'topback-'), 'top']);
    if (s.legwear) L.push([s.legwear, 'legwear']);
    const tall = s.shoes && M.byId[s.shoes] && M.byId[s.shoes].tall;
    if (s.shoes && !tall) L.push([s.shoes, 'shoes']);
    if (s.bottom) L.push([s.bottom, 'bottom', 'BOTTOM']);
    if (s.shoes && tall) L.push([s.shoes, 'shoes']);
    if (s.dress) L.push([s.dress, 'dress']); if (s.top) L.push([s.top, 'top']);
    if (s.neck) L.push([s.neck, 'neck']); if (s.hair) L.push([s.hair, 'hair']);
    for (const c of ['earrings', 'head', 'glasses', 'wrists', 'bag']) if (s[c]) L.push([s[c], c]);
    const ready = [];
    for (const [id, cat, flag] of L) { if (id === 'BASE') { ready.push('BASE'); continue } if (!M.byId[id]) continue; const r = await layer(id, girl, col[cat]); ready.push(flag ? Object.assign({ flag }, r) : r) }
    if (s.shoes && tall && s.bottom) bootTops(s.shoes);
    const tops = tall && s.bottom ? M.byId[s.shoes].tops : null;
    const cx = canvas.getContext('2d'); canvas.width = W; canvas.height = H; cx.clearRect(0, 0, W, H);
    if (bg) { cx.fillStyle = bg; cx.fillRect(0, 0, W, H) }
    for (const r of ready) {
      if (r === 'BASE') { cx.drawImage(imgs['base-' + girl], 0, 0); if (s.top || s.dress) cx.drawImage(imgs['midriff-' + girl], 0, 0); continue }
      if (r.flag === 'BOTTOM' && tops) { const t = document.createElement('canvas'); t.width = W; t.height = H; const g = t.getContext('2d'); g.drawImage(r.can, r.x, r.y); g.clearRect(0, tops[0], W / 2, H); g.clearRect(W / 2, tops[1], W / 2, H); cx.drawImage(t, 0, 0); continue }
      cx.drawImage(r.can, r.x, r.y);
    }
    return canvas;
  }
  // thumbnails
  async function thumb(it, girl) {
    if (it.cat === 'hair') {
      const c = document.createElement('canvas'); c.width = 120; c.height = 160; const g = c.getContext('2d');
      const bk = M.byId[it.id.replace('hair-', 'hairback-')]; const parts = [bk, it].filter(Boolean);
      for (const p of parts) if (!imgs[p.id]) imgs[p.id] = await load(P[p.id]);
      let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; for (const p of parts) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x + imgs[p.id].width); y1 = Math.max(y1, p.y + imgs[p.id].height) }
      const s = Math.min(120 / (x1 - x0), 160 / (y1 - y0)); const ox = (120 - (x1 - x0) * s) / 2;
      g.globalAlpha = .25; g.drawImage(imgs['base-' + girl], 0, 0, W, H, ox - x0 * s, -y0 * s, W * s, H * s); g.globalAlpha = 1;
      for (const p of parts) g.drawImage(imgs[p.id], ox + (p.x - x0) * s, (p.y - y0) * s, imgs[p.id].width * s, imgs[p.id].height * s);
      return c;
    }
    if (it.cat === 'eyes' || it.cat === 'lips') {
      const c = document.createElement('canvas'); c.width = 150; c.height = 150; const g = c.getContext('2d'); const fx = W * 348 / 688 - 66, fy = H * 118 / 1536, fs = 132;
      g.fillStyle = '#fff'; g.fillRect(0, 0, 150, 150); g.drawImage(imgs['base-' + girl], fx, fy, fs, fs, 0, 0, 150, 150);
      if (!imgs[it.id]) imgs[it.id] = await load(P[it.id]); const s = 150 / fs; g.drawImage(imgs[it.id], (it.x - fx) * s, (it.y - fy) * s, imgs[it.id].width * s, imgs[it.id].height * s);
      return c;
    }
    const im = new Image(); im.loading = 'lazy'; im.src = P[it.id]; im.alt = ''; return im;
  }
  window.Doll = { init, render, thumb, SWATCH, get M() { return M }, get W() { return W }, get H() { return H } };
})();
