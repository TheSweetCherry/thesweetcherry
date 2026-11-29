/* shared blog helpers — used by index.html, blog.html and write.html */
window.CherryBlog = (() => {
  const CACHE = 'tscPostsCache';   // copy saved right after publishing, so you see it before GitHub Pages rebuilds

  async function load() {
    let remote = null;
    try {
      const r = await fetch('posts.json?ts=' + Date.now(), { cache: 'no-store' });
      if (r.ok) remote = await r.json();
    } catch (_) {}
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null') } catch (_) {}
    // use the local copy only if it is newer than what the site is serving
    let data = remote;
    if (cached && (!remote || (cached.updated || 0) > (remote.updated || 0))) data = cached;
    const posts = (data && data.posts) || [];
    return posts.filter(p => p.published !== false).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }

  function remember(data) { try { localStorage.setItem(CACHE, JSON.stringify(data)) } catch (_) {} }

  /* allow only safe formatting tags */
  const TAGS = new Set(['P','BR','B','STRONG','I','EM','U','S','STRIKE','H3','H4','BLOCKQUOTE','UL','OL','LI','A','IMG','SPAN','DIV','FONT','CENTER','HR']);
  function clean(html) {
    const doc = new DOMParser().parseFromString('<div>' + (html || '') + '</div>', 'text/html');
    const root = doc.body.firstChild;
    (function walk(node) {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) return;
        if (n.nodeType !== 1 || !TAGS.has(n.tagName)) {
          if (n.nodeType === 1 && !['SCRIPT','STYLE','IFRAME','OBJECT','EMBED'].includes(n.tagName)) { walk(n); n.replaceWith(...n.childNodes) }
          else n.remove();
          return;
        }
        [...n.attributes].forEach(a => {
          const k = a.name.toLowerCase(), v = a.value.trim();
          const ok =
            (k === 'href' && n.tagName === 'A' && /^(https?:|mailto:|[\w./#-]+$)/i.test(v)) ||
            (k === 'src' && n.tagName === 'IMG' && /^(https:|data:image\/(png|jpe?g|gif|webp);|assets\/)/i.test(v)) ||
            (k === 'alt') ||
            (k === 'color' && n.tagName === 'FONT' && /^#?[\w]+$/.test(v)) ||
            (k === 'style' && /^(\s*(color|text-align|font-size|background-color)\s*:\s*[#\w\s.(),%-]+;?)+$/i.test(v));
          if (!ok) n.removeAttribute(a.name);
        });
        if (n.tagName === 'A') { n.target = '_blank'; n.rel = 'noopener' }
        walk(n);
      });
    })(root);
    return root.innerHTML;
  }

  function text(html) { const d = document.createElement('div'); d.innerHTML = clean(html).replace(/<\/(p|li|h3|h4|div|blockquote)>|<br\s*\/?>/gi, ' $&'); return d.textContent.replace(/\s+/g, ' ').trim() }

  function label(p) {
    if (p.dateLabel) return p.dateLabel;
    if (!p.date) return '';
    const d = new Date(p.date + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  }

  function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }

  function label2(p) { return label(p) }

  /* ---------- fonts ---------- */
  const FONTS = [
    { id: 'caveat', n: 'cute handwriting', css: "'Caveat', cursive", size: 23 },
    { id: 'dancing', n: 'pretty cursive', css: "'Dancing Script', cursive", size: 22 },
    { id: 'patrick', n: 'neat handwriting', css: "'Patrick Hand', cursive", size: 20 },
    { id: 'indie', n: 'bubbly', css: "'Indie Flower', cursive", size: 20 },
    { id: 'kalam', n: 'pen', css: "'Kalam', cursive", size: 18 },
    { id: 'typewriter', n: 'typewriter', css: "'Special Elite', monospace", size: 16 },
    { id: 'classic', n: 'classic', css: "Georgia, serif", size: 16 },
  ];
  function loadFonts() {
    if (document.getElementById('sbFonts')) return;
    const l = document.createElement('link'); l.id = 'sbFonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Caveat:wght@500;700&family=Dancing+Script:wght@500;700&family=Fredoka:wght@600&family=Indie+Flower&family=Kalam&family=Patrick+Hand&family=Special+Elite&display=swap';
    document.head.appendChild(l);
  }
  const fontOf = id => FONTS.find(f => f.id === id) || FONTS[0];

  /* ---------- media ---------- */
  function parseVideo(link) {
    const s = String(link || '').trim();
    let m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,20})/);
    if (m) return { kind: 'youtube', id: m[1] };
    m = s.match(/tiktok\.com\/(?:@[\w.-]+\/video|embed\/v2|v)\/(\d{8,25})/);
    if (m) return { kind: 'tiktok', id: m[1] };
    return null;
  }
  const okImg = src => /^(data:image\/(png|jpe?g|gif|webp);|assets\/blog\/[\w.-]+$|https:\/\/)/i.test(src || '');
  const okVid = src => /^(assets\/blog\/[\w.-]+\.(mp4|webm|mov|m4v)|blob:https?:)/i.test(src || '');
  function videoHTML(v) {
    if (!v) return '';
    if (v.kind === 'youtube' && /^[\w-]{6,20}$/.test(v.id)) return `<div class="vbox yt"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    if (v.kind === 'tiktok' && /^\d{8,25}$/.test(v.id)) return `<div class="vbox tt"><iframe src="https://www.tiktok.com/embed/v2/${v.id}" title="TikTok video" allow="encrypted-media; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
    if (v.kind === 'file' && okVid(v.src)) return `<div class="vbox clip"><video src="${esc(v.src)}" controls playsinline preload="metadata"></video></div>`;
    return '';
  }
  function coverOf(p) {
    const ph = (p.photos || []).find(x => x && okImg(x.src));
    if (ph) return ph.src;
    const m = String(p.html || '').match(/<img[^>]+src="([^"]+)"/i);
    return m && okImg(m[1]) ? m[1] : '';
  }

  /* ---------- scrapbook page ---------- */
  function seeded(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909), (h >>> 0) / 4294967296)) }
  function ransom(title) {
    const r = seeded(title), tiles = [['#f9c6d6', '#c23f74'], ['#bcd5f5', '#24479a'], ['#fff6ea', '#e0578f'], ['#e6eefb', '#2b56a6'], ['#2b56a6', '#ffffff'], ['#f07aa8', '#ffffff']];
    const fonts = ["'Abril Fatface', Georgia, serif", "Georgia, serif", "'Special Elite', monospace", "'Fredoka', sans-serif"];
    return String(title || '').split(/\s+/).filter(Boolean).map(w => `<span class="rw">${[...w].map(ch => { const t = tiles[Math.floor(r() * tiles.length)]; const f = fonts[Math.floor(r() * fonts.length)]; return `<span class="rl" style="background:${t[0]};color:${t[1]};font-family:${f};transform:rotate(${(r() * 12 - 6).toFixed(1)}deg)">${esc(ch)}</span>` }).join('')}</span>`).join('');
  }
  const glitter = (kind, img, size, x, y, rot) => `<svg class="stk" style="width:${size}px;left:${x};top:${y};transform:rotate(${rot}deg)" viewBox="0 0 100 100" aria-hidden="true"><defs><pattern id="g${kind}${img}" patternUnits="userSpaceOnUse" width="100" height="100"><image href="${img}-glitter.jpg" width="160" height="160" x="-30" y="-30"/></pattern></defs>${kind === 'heart' ? '<path d="M50 88 12 50C-6 30 14 0 38 14c6 4 10 9 12 14 2-5 6-10 12-14 24-14 44 16 26 36Z"' : '<path d="M50 4 62 36 96 38 70 59 79 93 50 74 21 93 30 59 4 38 38 36Z"'} fill="url(#g${kind}${img})" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;
  function polaroid(ph, rot, tape) {
    if (!ph || !okImg(ph.src)) return '';
    return `<figure class="pol" style="--r:${rot}deg"><span class="tape ${tape}"></span><img src="${esc(ph.src)}" alt="${esc(ph.cap || 'photo')}" loading="lazy">${ph.cap ? `<figcaption>${esc(ph.cap)}</figcaption>` : ''}</figure>`;
  }
  function note(t, i) { return t ? `<div class="sticky s${i}"><span class="clip${i % 2 ? ' blue' : ''}"></span>${esc(t)}</div>` : '' }
  function renderPost(p) {
    const f = fontOf(p.font);
    if (p.layout !== 'scrapbook') {
      return `<div class="post-cover">${esc(p.cover || '')}</div>
        <div class="blog-date">${esc(label(p))}${p.mood ? `<span class="blog-mood">mood: ${esc(p.mood)}</span>` : ''}</div>
        <h2>${esc(p.title)}</h2>
        ${videoHTML(p.video)}
        <div class="post-body" style="font-family:${f.css};font-size:${p.font ? f.size : 16}px">${clean(p.html)}</div>`;
    }
    loadFonts();
    const photos = (p.photos || []).filter(x => x && okImg(x.src)), notes = (p.notes || []).map(x => String(x || '').trim());
    const media = [polaroid(photos[0], -4, 'pink'), polaroid(photos[1], 3, 'blue'), polaroid(photos[2], -2, 'pink')];
    const vid = videoHTML(p.video);
    const side = [media[0], note(notes[1], 1), media[1], media[2], note(notes[2], 2)].join('');
    const vidBlock = vid ? `<figure class="pol vidpol" style="--r:1deg"><span class="tape blue"></span>${vid}<figcaption>▶ press play</figcaption></figure>` : '';
    const hasSide = side.replace(/\s/g, '').length > 0;
    return `<div class="sb${hasSide ? '' : ' solo'}" style="--hand:${f.css};--hsize:${f.size}px">
      ${glitter('heart', 'pink', 46, '-14px', '-12px', -14)}${glitter('star', 'icy', 40, 'calc(100% - 30px)', '30%', 12)}${glitter('heart', 'icy', 34, 'calc(100% - 44px)', 'calc(100% - 40px)', 10)}${glitter('star', 'pink', 30, '30%', 'calc(100% - 24px)', -8)}
      <div class="sb-top">
        <div class="sb-title">${ransom(p.title)}</div>
        ${note(notes[0], 0)}
      </div>
      <div class="sb-grid">
        ${hasSide ? `<aside class="sb-side">${side}</aside>` : ''}
        <div class="sb-main"><section class="sb-paper">
          <div class="sb-meta">${esc(label(p))}${p.mood ? ` · mood: ${esc(p.mood)}` : ''} <span>${esc(p.cover || '')}</span></div>
          <div class="sb-body">${clean(p.html)}</div>
          ${note(notes[3], 3)}
          <span class="doodle d1">♡</span><span class="doodle d2">❄</span><span class="doodle d3">✧</span>
        </section>${vidBlock}</div>
      </div>
    </div>`;
  }

  return { load, remember, clean, text, label, esc, FONTS, fontOf, loadFonts, parseVideo, videoHTML, coverOf, renderPost };
})();
