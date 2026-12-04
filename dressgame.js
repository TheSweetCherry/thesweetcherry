/* dressgame.js: Get Ready With Me + Winter Dress Up (set window.GAME = {mode:'grwm'|'winter'} before loading) */
(function () {
  const MODE = (window.GAME && GAME.mode) || 'grwm';
  const PRESETS = {"winter": {"cherry": {"sel": {"hair": "hair-h28", "eyes": "eyes-cherry-m2-4", "lips": "lips-cherry-m2-4", "top": "top-sep13", "bottom": "bottom-g12", "shoes": "shoes-sep13", "head": "head-a13", "earrings": "earrings-a14"}, "col": {"bottom": ["white", 1]}}, "yaz": {"sel": {"hair": "hair-h17", "eyes": "eyes-yaz-m2-1", "lips": "lips-yaz-m2-1", "top": "top-g12", "bottom": "bottom-g04", "shoes": "shoes-dress12", "head": "head-a22", "earrings": "earrings-dress12"}, "col": {"top": ["babyblue", 1]}}, "yara": {"sel": {"hair": "hair-h24", "eyes": "eyes-yara-m2-2", "lips": "lips-yara-m2-2", "dress": "dress-dress12", "legwear": "legwear-dress13", "shoes": "shoes-sep13", "earrings": "earrings-a12"}, "col": {"legwear": ["white", 1], "shoes": ["white", 1]}}, "flo": {"sel": {"hair": "hair-h31", "eyes": "eyes-flo-m2-1", "lips": "lips-flo-m2-1", "top": "top-g10", "bottom": "bottom-g10", "shoes": "shoes-g09", "earrings": "earrings-a11"}, "col": {"top": ["white", 1]}}}, "chase": {"cherry": {"sel": {"hair": "hair-h04", "eyes": "eyes-cherry-m1-1", "lips": "lips-cherry-m1-1", "top": "top-g07", "bottom": "bottom-sep23", "shoes": "shoes-g06", "earrings": "earrings-a11"}, "col": {}}, "yaz": {"sel": {"hair": "hair-h17", "eyes": "eyes-yaz-m1-2", "lips": "lips-yaz-m1-2", "top": "top-sep31", "bottom": "bottom-sep31", "shoes": "shoes-g05", "earrings": "earrings-a21", "neck": "neck-a11"}, "col": {}}, "yara": {"sel": {"hair": "hair-h24", "eyes": "eyes-yara-m1-3", "lips": "lips-yara-m1-3", "top": "top-g08", "bottom": "bottom-sep24", "shoes": "shoes-g08", "earrings": "earrings-a24"}, "col": {}}, "flo": {"sel": {"hair": "hair-h31", "eyes": "eyes-flo-m2-1", "lips": "lips-flo-m2-1", "top": "top-sep23", "bottom": "bottom-g05", "shoes": "shoes-g05", "earrings": "earrings-a12", "glasses": "glasses-a13"}, "col": {}}}, "grwm": {"cherry": {"sel": {"hair": "hair-h20", "eyes": "eyes-cherry-m2-4", "lips": "lips-cherry-m2-4", "dress": "dress-dress11", "earrings": "earrings-dress11", "neck": "neck-a12"}, "col": {}}, "yaz": {"sel": {"hair": "hair-h24", "eyes": "eyes-yaz-m2-1", "lips": "lips-yaz-m2-1", "dress": "dress-dress23", "shoes": "shoes-sep21", "earrings": "earrings-dress23", "neck": "neck-dress23"}, "col": {}}, "yara": {"sel": {"hair": "hair-h08", "eyes": "eyes-yara-m1-2", "lips": "lips-yara-m1-2", "dress": "dress-dress21", "shoes": "shoes-sep22", "earrings": "earrings-dress21", "neck": "neck-a13"}, "col": {}}, "flo": {"sel": {"hair": "hair-h23", "eyes": "eyes-flo-m1-4", "lips": "lips-flo-m1-4", "dress": "dress-dress22", "shoes": "shoes-dress22", "earrings": "earrings-a24", "neck": "neck-a22"}, "col": {"earrings": ["gold", 1], "neck": ["gold", 1]}}}}
;
  const GIRLS = [
    { id: 'cherry', n: 'Cherry', vibe: 'the girly-pop leader' }, { id: 'yaz', n: 'Yaz', vibe: 'the edgy cool girl' },
    { id: 'yara', n: 'Yara', vibe: 'the boho sweetheart' }, { id: 'flo', n: 'Flo', vibe: 'the glam diva' }];
  const SECS = 300;
  const PHONE = { cherry: 'phone-coco.webp', yaz: 'phone-mei.webp', yara: 'phone-yara.webp', flo: 'phone-nia.webp' };
  const $ = id => document.getElementById(id);
  const show = id => ['scChoose', 'scIntro', 'scStudio', 'scResult'].forEach(s => $(s).classList.toggle('hidden', s !== id));
  const W = () => WARDROBE;
  const TABS = {
    hair: { t: 'DO YOUR HAIR', secs: [['hair', 'hairstyles']] },
    makeup: { t: 'MAKEUP TIME', secs: [['eyes', 'eye looks'], ['lips', 'lips']] },
    clothes: { t: 'PICK THE OUTFIT', secs: [['dress', 'dresses + gowns'], ['top', 'tops + jackets'], ['bottom', 'bottoms'], ['legwear', 'tights']] },
    shoes: { t: 'SHOES', secs: [['shoes', 'shoes + boots']] },
    extras: { t: 'ACCESSORIZE', secs: [['head', 'hats + hair bits'], ['earrings', 'earrings'], ['neck', 'necklaces'], ['bag', 'bags'], ['wrists', 'gloves + bracelets'], ['glasses', 'glasses']] },
  };
  const COLORABLE = new Set(['hair', 'lips', 'top', 'bottom', 'dress', 'legwear', 'shoes', 'head', 'earrings', 'neck', 'wrists', 'bag', 'glasses']);
  let girl = null, theme = null, look = { sel: {}, col: {} }, tab = 'hair', lastCat = null, timer = null, timeLeft = SECS, drawing = 0;
  const sfx = (f, d) => { try { if (window.GameSound && GameSound.tone) GameSound.tone(f, d) } catch (e) { } };

  async function boot() {
    $('scChoose').innerHTML = '<div class="loading">getting the girls ready… 💅</div>';
    await Doll.init('dolls-data.json');
    chooseScreen();
  }
  // ---------- choose ----------
  async function chooseScreen() {
    show('scChoose');
    $('scChoose').innerHTML = `<h2 class="big">choose your girl</h2><div class="girls" id="girls"></div><div class="center"><button class="pill" id="toIntro" disabled>NEXT ♥</button></div>`;
    for (const g of GIRLS) {
      const d = document.createElement('div'); d.className = 'girl-card'; d.innerHTML = `<b>${g.n}</b><small>${g.vibe}</small>`;
      const c = document.createElement('canvas'); d.insertBefore(c, d.firstChild); $('girls').appendChild(d);
      Doll.render(c, g.id, PRESETS[MODE === 'grwm' ? 'grwm' : 'winter'][g.id]);
      d.onclick = () => { girl = g; document.querySelectorAll('.girl-card').forEach(x => x.classList.toggle('on', x === d)); $('toIntro').disabled = false; sfx(880, .05) };
    }
    $('toIntro').onclick = () => { newTheme(); introScreen() };
  }
  function newTheme() { const T = W().THEMES[MODE]; let t; do { t = T[Math.floor(Math.random() * T.length)] } while (theme && t.id === theme.id && T.length > 1); theme = t }
  function introScreen() {
    show('scIntro');
    const others = GIRLS.filter(g => g !== girl).map(g => g.n);
    const txt = MODE === 'grwm'
      ? `<img class="phoneimg" src="${PHONE[girl.id]}" alt="${girl.n}'s phone"><p><b>${others[0]}:</b> “${girl.n.toUpperCase()}!! we’re picking you up at 8 for <b>${theme.plan}</b> ${theme.icon} you have <b>5 minutes</b>, be READY 💅”</p><p class="rules">hint: ${theme.hint}. the girls will judge. no mercy.</p>`
      : `<div class="icon">${theme.icon}</div><p>today’s theme: <b>${theme.n}</b><br>${theme.plan}.</p><p class="rules">hint: ${theme.hint}. you get <b>5 minutes</b>, then the judges rate the look. they are NOT nice.</p>`;
    $('scIntro').innerHTML = `<div class="card">${txt}<button class="pill" id="go">LET’S GO ✦</button><div style="margin-top:10px"><button class="pill ghost" id="np">↻ different ${MODE === 'grwm' ? 'plan' : 'theme'}</button> <button class="pill ghost" id="back">pick someone else</button></div></div>`;
    $('go').onclick = () => { look = { sel: {}, col: {} }; try { GameSound.init(MODE === 'grwm' ? 'hype' : 'snow') } catch (e) { } studio(); startTimer(SECS); guide() };
    $('np').onclick = () => { newTheme(); introScreen(); sfx(1000, .05) };
    $('back').onclick = chooseScreen;
  }
  // ---------- studio ----------
  function studio() {
    show('scStudio');
    $('scStudio').innerHTML = `<div class="studio"><div class="doll-box"><div class="todo"><b>${MODE === 'grwm' ? 'TONIGHT:' : 'THEME:'}</b><div class="tonight">${theme.icon} ${theme.n}</div><div class="tonight-hint">${theme.hint}</div><b style="margin-top:6px">${MODE === 'grwm' ? 'BEFORE 8PM:' : 'TO DO:'}</b><ul id="checklist"></ul></div>
      <div class="clock" id="clock"><small>${MODE === 'grwm' ? 'PICKUP IN' : 'TIME LEFT'}</small><span id="clk">5:00</span></div><div class="timebar"><div id="timeBar"></div></div><div class="toast" id="toast"></div><canvas id="cv"></canvas></div>
      <div class="side"><h3 id="panelTitle"></h3><div id="panel"></div><div class="colors hidden" id="colors"></div><div class="side-actions"><button class="pill ghost" id="reset">RESET</button><button class="pill blue" id="next">NEXT STEP »</button></div></div>
      <div class="tabs">${Object.keys(TABS).map(k => `<button class="side-tab" data-tab="${k}">${k}</button>`).join('')}</div></div>
      <div class="bottom-bar"><button class="pill" id="ready">${MODE === 'grwm' ? '🚪 I’M READY!' : '⭐ RATE MY LOOK'}</button></div>`;
    document.querySelectorAll('.side-tab').forEach(b => b.onclick = () => setTab(b.dataset.tab));
    $('reset').onclick = () => { look = { sel: {}, col: {} }; lastCat = null; setTab(tab); draw() };
    $('next').onclick = () => { const k = Object.keys(TABS); setTab(k[(k.indexOf(tab) + 1) % k.length]) };
    $('ready').onclick = () => result(false);
    setTab('hair'); draw(); drawClock();
  }
  function setTab(t) {
    tab = t; document.querySelectorAll('.side-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
    $('panelTitle').textContent = TABS[t].t; buildPanel();
  }
  function itemsOf(cat) { return Doll.M.items.filter(i => i.cat === cat && !W().hidden(i.id) && (!i.girl || i.girl === girl.id)) }
  function buildPanel() {
    const p = $('panel'); p.innerHTML = '';
    for (const [cat, label] of TABS[tab].secs) {
      const h = document.createElement('h4'); h.textContent = '♥ ' + label + ' ♥'; p.appendChild(h);
      const g = document.createElement('div'); g.className = 'grid'; p.appendChild(g);
      const none = document.createElement('div'); none.className = 'tile none' + (!look.sel[cat] ? ' on' : ''); none.textContent = 'none'; none.onclick = () => pick(cat, null); g.appendChild(none);
      for (const it of itemsOf(cat)) {
        const d = document.createElement('div'); d.className = 'tile' + (look.sel[cat] === it.id ? ' on' : ''); d.title = (W().meta(it.id) || {}).name || '';
        d.onclick = () => pick(cat, it.id); g.appendChild(d);
        Doll.thumb(it, girl.id).then(el => d.appendChild(el));
      }
    }
    colors();
  }
  function pick(cat, id) {
    if (id) look.sel[cat] = id; else { delete look.sel[cat]; delete look.col[cat] }
    if (cat === 'dress' && id) { delete look.sel.top; delete look.sel.bottom }
    if ((cat === 'top' || cat === 'bottom') && id) delete look.sel.dress;
    lastCat = id && COLORABLE.has(cat) ? cat : null;
    buildPanel(); draw(); checklist(); sfx(700 + Math.random() * 400, .04);
  }
  function colors() {
    const c = $('colors'); if (!lastCat || !look.sel[lastCat] || !TABS[tab].secs.some(s => s[0] === lastCat)) { c.classList.add('hidden'); return }
    c.classList.remove('hidden'); const cur = look.col[lastCat] || [null, 1]; const nm = (W().meta(look.sel[lastCat]) || {}).name || lastCat;
    c.innerHTML = `<h5>🎨 ${lastCat === 'hair' ? 'hair dye' : 'colour'}: ${nm}</h5><div class="sw"></div><div class="shade">lighter <input type="range" min="0.5" max="1.4" step="0.05" value="${(2 - cur[1]).toFixed(2)}"> darker</div>`;
    const sw = c.querySelector('.sw');
    const o = document.createElement('button'); o.className = 'orig' + (!cur[0] ? ' on' : ''); o.title = 'original'; o.onclick = () => { look.col[lastCat] = [null, cur[1]]; tidy(); colors(); draw() }; sw.appendChild(o);
    for (const [n, h] of Doll.SWATCH) { const b = document.createElement('button'); b.style.background = h; b.title = n; if (cur[0] === n) b.classList.add('on'); b.onclick = () => { look.col[lastCat] = [n, cur[1]]; colors(); draw() }; sw.appendChild(b) }
    c.querySelector('input').oninput = e => { look.col[lastCat] = [(look.col[lastCat] || [null])[0], 2 - parseFloat(e.target.value)]; tidy(); draw() };
  }
  function tidy() { for (const k in look.col) if (!look.col[k][0] && look.col[k][1] === 1) delete look.col[k] }
  async function draw() { const my = ++drawing; const c = document.createElement('canvas'); await Doll.render(c, girl.id, look); if (my !== drawing || !$('cv')) return; const cv = $('cv'); cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0) }
  function checklist() {
    const s = look.sel; const L = [['hair', !!s.hair], ['makeup', !!(s.eyes || s.lips)], ['outfit', !!(s.dress || (s.top && s.bottom))], ['shoes', !!s.shoes], ['accessories', ['head', 'earrings', 'neck', 'bag', 'wrists', 'glasses'].some(k => s[k])]];
    if ($('checklist')) $('checklist').innerHTML = L.map(([n, d]) => `<li class="${d ? 'done' : ''}">${d ? '✓' : '○'} ${n}</li>`).join('');
  }
  // ---------- timer ----------
  const fmt = t => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  function drawClock() { if (!$('clk')) return; $('clk').textContent = fmt(timeLeft); $('clock').classList.toggle('hurry', timeLeft <= 30); $('timeBar').style.width = (timeLeft / SECS * 100) + '%'; checklist() }
  function toast(m, img) { const t = $('toast'); if (!t) return; t.textContent = m; if (img) { const i = document.createElement('img'); i.src = img; i.className = 'toastphone'; t.prepend(i) } t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600) }
  let guided = false;
  function guide() {
    if (guided || !window.Coach) return; guided = true;
    Coach.run([
      { el: '.todo', text: `this is your <b>${MODE === 'grwm' ? 'plan for tonight' : 'theme'}</b> + to-do list ✦ dress her to match it!`, time: 4500 },
      { el: '.side-tab[data-tab="hair"]', text: 'these tabs are the <b>steps</b>: hair, makeup, clothes, shoes, extras', time: 4500 },
      { el: '#panel', text: 'click any piece to put it on her 👗', time: 4000 },
      { el: '#colors', text: 'pick a <b>colour</b> to recolour the last thing you chose 🎨', skipIf: () => $('colors').classList.contains('hidden'), time: 3500 },
      { el: '#clock', text: 'watch the <b>clock</b>! you have 5 minutes (it starts after this guide ⏰)', time: 4000 },
      { el: '#ready', text: `finished? press here and the judges rate her look 💅`, time: 4000 },
    ]);
  }
  function startTimer(sec) {
    clearInterval(timer); timeLeft = sec; drawClock();
    timer = setInterval(() => {
      if (window.Coach && Coach.on) return;
      timeLeft--; drawClock();
      if (timeLeft === 60) toast(MODE === 'grwm' ? '“we’re 1 minute away!!”' : '⏰ 1 minute left!', MODE === 'grwm' ? PHONE[girl.id] : null);
      if (timeLeft === 10) toast(MODE === 'grwm' ? '🚗 *honk honk* they’re outside!!' : '⏰ 10 seconds!!');
      if (timeLeft <= 0) { clearInterval(timer); result(true) }
    }, 1000);
  }
  // ---------- result ----------
  async function result(timeUp) {
    clearInterval(timer);
    const j = W().judge(look, theme, { timeUp, makeupMatters: MODE === 'grwm' });
    show('scResult');
    const mood = j.score >= 80 ? 'love' : j.score < 50 ? 'bad' : '';
    $('scResult').innerHTML = `<div class="stage ${mood}" id="stage"><div class="flakes"></div><div class="big-icon">${theme.icon}</div><div class="floor"></div></div>`;
    const stage = $('stage');
    const me = document.createElement('div'); me.className = 'who me'; const mc = document.createElement('canvas'); me.appendChild(mc); stage.appendChild(me);
    await Doll.render(mc, girl.id, look);
    if (MODE === 'grwm') {
      const others = GIRLS.filter(g => g !== girl);
      others.forEach((g, i) => {
        const w = document.createElement('div'); w.className = 'who f f' + i; const c = document.createElement('canvas'); w.appendChild(c);
        const b = document.createElement('div'); b.className = 'bubble'; b.textContent = W().reaction(Math.max(0, Math.min(100, j.score + Math.round(Math.random() * 16 - 8)))); w.appendChild(b);
        stage.appendChild(w); Doll.render(c, g.id, PRESETS.grwm[g.id]);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('arrive')));
    }
    const notes = j.notes.slice(0, 4).map(n => `<li class="bad">${n}</li>`).concat(j.good.slice(0, 2).map(n => `<li class="good">${n}</li>`)).join('');
    const stars = '★★★★★'.slice(0, Math.round(j.score / 20)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(j.score / 20));
    setTimeout(() => {
      const v = document.createElement('div'); v.className = 'verdict card';
      v.innerHTML = `<div class="pct" id="pct">0%</div><div class="stars">${stars}</div><h3>${j.verdict}</h3>${timeUp ? `<p style="margin:0;font-size:12px;color:#c43f8e;font-weight:900">${MODE === 'grwm' ? '⏰ time’s up, the girls are HERE' : '⏰ time’s up!'}</p>` : ''}<ul>${notes}</ul><button class="pill ghost" id="again">CHANGE MY LOOK</button><button class="pill" id="newg">PLAY AGAIN ♥</button>`;
      $('scResult').appendChild(v); setTimeout(() => v.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
      let n = 0; const t = setInterval(() => { n = Math.min(j.score, n + 2); $('pct').textContent = n + '%'; if (n >= j.score) clearInterval(t) }, 18);
      $('again').onclick = () => { studio(); startTimer(Math.max(timeLeft, 60)) };
      $('newg').onclick = () => { theme = null; chooseScreen() };
      try { if (window.GameSound) (j.score >= 80 ? GameSound.win() : j.score < 50 ? GameSound.lose() : GameSound.meh()) } catch (e) { }
    }, MODE === 'grwm' ? 2300 : 600);
  }
  window.__dg = { look: () => look, setLook: l => { look = l; draw(); }, judge: () => W().judge(look, theme), theme: id => { theme = W().THEMES[MODE].find(t => t.id === id) || theme }, result };
  boot();
})();
