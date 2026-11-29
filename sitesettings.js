/* owner-editable site settings (settings.json) — edited from write.html */
window.SiteSettings = (() => {
  const CACHE = 'tscSettingsCache';
  const DEFAULT = { updated: 0, spotify: 'https://open.spotify.com/playlist/78RdmtqMBcRpXrgFUUf9IB' };
  async function load() {
    let remote = null, cached = null;
    try { const r = await fetch('settings.json?ts=' + Date.now(), { cache: 'no-store' }); if (r.ok) remote = await r.json() } catch (_) {}
    try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null') } catch (_) {}
    let s = remote || DEFAULT;
    if (cached && (cached.updated || 0) > (s.updated || 0)) s = cached;
    return { ...DEFAULT, ...s };
  }
  function remember(s) { try { localStorage.setItem(CACHE, JSON.stringify(s)) } catch (_) {} }
  /* accepts open.spotify.com links (playlist / album / track / artist / show / episode), also spotify:type:id */
  function parseSpotify(link) {
    const m = String(link || '').trim().match(/(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?|spotify:)(playlist|album|track|artist|show|episode)[\/:]([A-Za-z0-9]{10,})/);
    return m ? { type: m[1], id: m[2], url: `https://open.spotify.com/${m[1]}/${m[2]}`, embed: `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`, uri: `spotify:${m[1]}:${m[2]}` } : null;
  }
  return { load, remember, parseSpotify };
})();
