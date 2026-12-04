(() => {
  /* custom cursor + sparkle trail (mouse only) */
  const finePointer = matchMedia('(pointer:fine)').matches;
  if (finePointer) {
    document.documentElement.classList.add('use-cursor');
    const c = document.createElement('div'); c.className = 'custom-cursor'; document.body.appendChild(c);
    let last = 0;
    addEventListener('mousemove', e => {
      c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px';
      const n = Date.now();
      if (n - last > 55) {
        last = n;
        const s = document.createElement('span'); s.className = 'spark';
        s.textContent = Math.random() > .6 ? '❄' : (Math.random() > .5 ? '✦' : '·');
        s.style.left = (e.clientX - 3 + Math.random() * 8) + 'px'; s.style.top = (e.clientY - 3 + Math.random() * 8) + 'px';
        document.body.appendChild(s); setTimeout(() => s.remove(), 620);
      }
    });
  }

  /* tiny UI blips */
  const AC = window.AudioContext || window.webkitAudioContext; let ac;
  window.tone = (f = 820, d = .06) => {
    try { ac = ac || new AC(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = .02; o.connect(g); g.connect(ac.destination); o.start(); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.stop(ac.currentTime + d) } catch (_) {}
  };
  document.addEventListener('click', e => { if (e.target.closest('button,a')) tone() });

  /* highlight current page in nav */
  const here = (location.pathname.split('/').pop() || 'index.html');
  const page = ['dressup.html', 'makeover.html', 'nails.html', 'runner.html'].includes(here) ? 'games.html' : here;
  document.querySelectorAll('.site-nav a').forEach(a => { if (a.getAttribute('href') === page) a.classList.add('on') });

  /* falling snow + autumn leaves */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div'); layer.className = 'season-layer'; document.body.appendChild(layer);
  const KEY = 'tscSnow';
  let on = localStorage.getItem(KEY) !== 'off';
  const toggle = document.createElement('button'); toggle.className = 'season-toggle';
  const label = () => { toggle.textContent = on ? '❄ snow: on' : '❄ snow: off'; toggle.classList.toggle('off', !on); toggle.title = toggle.textContent };
  label(); document.body.appendChild(toggle);
  toggle.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off') } catch (_) {} label(); if (!on) layer.innerHTML = '' };
  const snow = ['❄', '❅', '✻', '•', '•', '·'], leaves = ['🍂', '🍁', '🍂'];
  function drop() {
    if (!on || document.hidden || layer.childElementCount > 38) return;
    const leaf = Math.random() < .22;
    const f = document.createElement('span');
    f.className = 'flake' + (leaf ? '' : ' snow');
    f.textContent = leaf ? leaves[Math.random() * leaves.length | 0] : snow[Math.random() * snow.length | 0];
    const size = leaf ? 14 + Math.random() * 10 : 8 + Math.random() * 14;
    const dur = leaf ? 9 + Math.random() * 6 : 8 + Math.random() * 9;
    f.style.cssText = `left:${Math.random() * 100}vw;font-size:${size}px;opacity:${.55 + Math.random() * .45};animation-duration:${dur}s;--sway:${(Math.random() * 50 + 15) * (Math.random() < .5 ? -1 : 1)}px`;
    layer.appendChild(f); setTimeout(() => f.remove(), dur * 1000);
  }
  setInterval(drop, 420);
})();
