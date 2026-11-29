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

  function text(html) { const d = document.createElement('div'); d.innerHTML = clean(html); return d.textContent.replace(/\s+/g, ' ').trim() }

  function label(p) {
    if (p.dateLabel) return p.dateLabel;
    if (!p.date) return '';
    const d = new Date(p.date + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  }

  function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }

  return { load, remember, clean, text, label, esc };
})();
