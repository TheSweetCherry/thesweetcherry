/* owner-editable site text + music (settings.json) — edited from write.html */
window.SiteSettings = (() => {
  const CACHE = 'tscSettingsCache';
  const DEFAULT = {
    "updated": 0,
    "spotify": "https://open.spotify.com/playlist/78RdmtqMBcRpXrgFUUf9IB",
    "edition": "❄ fall / winter '06 edition ❄",
    "tagline": "welcome to my cozy little corner of the internet ♡ grab a hot cocoa",
    "chatWelcome": [
      "hiiii ♡ it's officially sweater weather!! welcome back ❄",
      "leave me a tiny note if you want ♡"
    ],
    "popup": [
      "Remember, you are beautiful.",
      "You deserve a hot cocoa today ♡",
      "Your outfit today? iconic.",
      "Drink some water, cutie ❄",
      "Someone out there thinks you're the best."
    ],
    "wishTitle": "my winter wishlist",
    "wishlist": [
      "fluffy white earmuffs",
      "a pink flip phone charm",
      "new lip gloss collection",
      "fuzzy boots (in every color)",
      "a snow day with my besties"
    ],
    "wishHint": "click a wish to make it come true ✦",
    "fortunes": [
      "a cozy surprise is on its way to you ❄",
      "your next favorite memory hasn't happened yet ♡",
      "today is a hot-cocoa-and-a-little-treat day ☕",
      "wear the fluffy boots. trust me ✦",
      "someone is thinking about you right now ♡",
      "you deserve a blanket, a movie and zero plans 🎬",
      "the snow is falling just for you today ❄",
      "your glow-up era starts this winter ✨",
      "say yes to the holiday party 🎄",
      "a sweet message is coming your way 💌",
      "you are somebody's favorite person ♡",
      "make a wish on the first snowflake you see ❄",
      "this is your sign to wear the sparkly top ✦",
      "drink some water, then a peppermint latte ☕",
      "good things are wrapped up and waiting for you 🎁",
      "let it snow, let it glow ✨",
      "your laugh is someone's favorite sound ♡",
      "bake the cookies. eat the cookies. 🍪",
      "new year, same iconic you 🥂",
      "the universe says: take the nap 😴",
      "a little kindness will come back to you twice ♡",
      "you're the main character of this winter ❄",
      "text the friend you've been missing 📱",
      "you're doing better than you think ✦",
      "cozy socks = instant happiness 🧦",
      "twinkle lights make everything better 🎄",
      "your hard work is about to pay off 💖",
      "someone will compliment your outfit today 💅",
      "snow day energy: slow down + enjoy ❄",
      "you are allowed to rest ♡",
      "save the last candy cane for yourself 🍬",
      "an unexpected plan will turn into the best night ✨",
      "be your own warm fuzzy feeling ♡",
      "the cutest chapter is just starting 📖",
      "hot cocoa fixes most things ☕",
      "you sparkle brighter than the tree 🎄",
      "something you lost will turn up soon 🔍",
      "dance around your room to your favorite song 🎶",
      "this winter you choose YOU ♡",
      "a snowflake is one-of-a-kind — just like you ❄"
    ],
    "blogSubtitle": "thoughts, outfits & random stuff ♡ written by the sweet cherry 🍒"
  };
  let p = null;
  function load() {
    if (p) return p;
    return p = (async () => {
      let remote = null, cached = null;
      try { const r = await fetch('settings.json?ts=' + Date.now(), { cache: 'no-store' }); if (r.ok) remote = await r.json() } catch (_) {}
      try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null') } catch (_) {}
      let s = remote || {};
      if (cached && (cached.updated || 0) > (s.updated || 0)) s = cached;
      const out = { ...DEFAULT };
      for (const k in s) if (s[k] !== '' && !(Array.isArray(s[k]) && !s[k].length)) out[k] = s[k];
      return out;
    })();
  }
  function remember(s) { try { localStorage.setItem(CACHE, JSON.stringify(s)) } catch (_) {} }
  /* accepts open.spotify.com links (playlist / album / track / artist / show / episode), also spotify:type:id */
  function parseSpotify(link) {
    const m = String(link || '').trim().match(/(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?|spotify:)(playlist|album|track|artist|show|episode)[\/:]([A-Za-z0-9]{10,})/);
    return m ? { type: m[1], id: m[2], url: `https://open.spotify.com/${m[1]}/${m[2]}`, embed: `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`, uri: `spotify:${m[1]}:${m[2]}` } : null;
  }
  return { load, remember, parseSpotify, DEFAULT };
})();
