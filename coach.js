/* coach.js: little "how to play" guide. Points an arrow + bubble at real buttons, one step at a time.
   Coach.run([{ el: '#id' | () => element, text: 'html', done: () => bool, time: ms }], { onEnd })
   A step moves on when done() becomes true, after `time` ms, or when "next" is pressed. */
(function () {
  const css = `
  .co-wrap{position:fixed;inset:0;z-index:2147482000;pointer-events:none}
  .co-ring{position:fixed;border:4px solid #ff3fa4;border-radius:16px;box-shadow:0 0 0 4px #fff,0 0 18px 6px rgba(255,63,164,.55);animation:coPulse 1s ease-in-out infinite;transition:all .25s}
  @keyframes coPulse{50%{box-shadow:0 0 0 4px #fff,0 0 28px 12px rgba(255,63,164,.35);transform:scale(1.03)}}
  .co-bub{position:fixed;max-width:280px;background:rgba(255,255,255,.95);color:#4a1450;border:3px solid #4a1450;border-radius:18px;padding:10px 14px 9px;font:400 17px/1.25 Sniglet,Tahoma,sans-serif;box-shadow:5px 6px 0 #ff3fa4;pointer-events:auto;transition:all .25s}
  .co-bub b{color:#ff3fa4}
  .co-bub .co-arrow{position:absolute;font-size:34px;line-height:1;color:#ff3fa4;text-shadow:2px 2px 0 #4a1450;animation:coBob .6s ease-in-out infinite alternate}
  @keyframes coBob{to{transform:translateY(6px)}}
  .co-bub .co-row{display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:8px}
  .co-bub button{font:400 14px Bagel,Tahoma,sans-serif;border:2px solid #4a1450;border-radius:14px;background:#ffd6ec;color:#4a1450;padding:3px 10px;cursor:pointer}
  .co-bub .co-skip{background:#fff;opacity:.75}
  .co-bub .co-n{font-size:12px;opacity:.7}
  .co-x{position:fixed;right:14px;top:14px;pointer-events:auto;font:400 16px Bagel,Tahoma,sans-serif;background:#fff;color:#4a1450;border:3px solid #4a1450;border-radius:20px;padding:6px 14px;box-shadow:3px 4px 0 #ff3fa4;cursor:pointer;z-index:1}`;
  let st = null;
  function ensureCss() { if (document.getElementById('coCss')) return; const s = document.createElement('style'); s.id = 'coCss'; s.textContent = css; document.head.appendChild(s) }
  function elOf(x) { try { return typeof x === 'function' ? x() : document.querySelector(x) } catch (e) { return null } }
  function stop() { if (!st) return; cancelAnimationFrame(st.raf); removeEventListener('keydown', st.key); st.wrap.remove(); const f = st.onEnd; st = null; f && f() }
  function show(i) {
    if (!st) return;
    if (i >= st.steps.length) return stop();
    const step = st.steps[i]; st.i = i; st.t0 = performance.now();
    if (step.skipIf && step.skipIf()) return show(i + 1);
    st.bub.innerHTML = `<div class="co-arrow">▼</div><div>${step.text}</div><div class="co-row"><span class="co-n">${i + 1}/${st.steps.length}</span><span>${step.done ? '' : '<button class="co-next">next ♡</button>'} <button class="co-skip">skip guide</button></span></div>`;

    step.enter && step.enter();
    setTimeout(() => { const e = elOf(step.el); if (e) { const r = e.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 20) e.scrollIntoView({ behavior: 'smooth', block: 'center' }) } }, 60);
  }
  function frame() {
    if (!st) return;
    const step = st.steps[st.i], el = elOf(step.el);
    if (el && el.getBoundingClientRect().width) {
      const r = el.getBoundingClientRect(), pad = 6;
      Object.assign(st.ring.style, { display: 'block', left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      const bw = st.bub.offsetWidth, bh = st.bub.offsetHeight, below = r.bottom + bh + 30 < innerHeight || r.top < bh + 30;
      let x = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2));
      const y = below ? r.bottom + 22 : r.top - bh - 22;
      Object.assign(st.bub.style, { left: x + 'px', top: Math.max(8, Math.min(innerHeight - bh - 8, y)) + 'px' });
      const ar = st.bub.querySelector('.co-arrow');
      if (ar) { ar.textContent = below ? '▲' : '▼'; ar.style.top = below ? '-34px' : 'auto'; ar.style.bottom = below ? 'auto' : '-34px'; ar.style.left = Math.max(10, Math.min(bw - 34, r.left + r.width / 2 - x - 14)) + 'px' }
    } else { st.ring.style.display = 'none'; Object.assign(st.bub.style, { left: (innerWidth - st.bub.offsetWidth) / 2 + 'px', top: '18%' }) }
    if ((step.done && step.done()) || (step.time && performance.now() - st.t0 > step.time)) show(st.i + 1);
    if (st) st.raf = requestAnimationFrame(frame);
  }
  window.Coach = {
    run(steps, opts = {}) {
      ensureCss(); if (st) stop();
      const wrap = document.createElement('div'); wrap.className = 'co-wrap';
      const ring = document.createElement('div'); ring.className = 'co-ring';
      const bub = document.createElement('div'); bub.className = 'co-bub';
      const x = document.createElement('button'); x.className = 'co-x'; x.textContent = '✕ close guide';
      wrap.append(ring, bub, x); document.body.appendChild(wrap);
      st = { steps, wrap, ring, bub, i: 0, onEnd: opts.onEnd };
      const act = e => { const t = e.target; if (t.closest('.co-skip') || t.closest('.co-x')) { e.preventDefault(); e.stopPropagation(); stop() } else if (t.closest('.co-next')) { e.preventDefault(); e.stopPropagation(); show(st.i + 1) } };
      bub.addEventListener('pointerdown', act); x.addEventListener('pointerdown', act);
      st.key = e => { if (e.key === 'Escape') stop() }; addEventListener('keydown', st.key);
      show(0); st.raf = requestAnimationFrame(frame);
    },
    stop, get on() { return !!st }
  };
})();
