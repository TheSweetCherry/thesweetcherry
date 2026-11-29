/* =========================================================
   game music + sound effects (all made live in the browser, no audio files)
   usage: GameSound.init('snow' | 'hype' | 'salon')
          GameSound.win(), GameSound.meh(), GameSound.lose(), GameSound.setSpeed(1.15)
   ========================================================= */
window.GameSound = (() => {
  const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v } catch (_) { return d } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (_) {} } };
  let ac = null, master = null, musicBus = null, sfxBus = null, noiseBuf = null;
  let musicOn = LS.get('tscMusic', 'on') === 'on', sfxOn = LS.get('tscSfx', 'on') === 'on';
  let song = null, step = 0, nextT = 0, timer = null, speed = 1, started = false;
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);

  function ctx() {
    if (ac) return ac;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ac = new AC();
    master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
    musicBus = ac.createGain(); musicBus.gain.value = musicOn ? .16 : 0; musicBus.connect(master);
    sfxBus = ac.createGain(); sfxBus.gain.value = sfxOn ? .5 : 0; sfxBus.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ac;
  }

  /* ---------- instruments ---------- */
  function osc(type, f, t, dur, vol, bus, { attack = .005, glide = 0, vib = 0 } = {}) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * glide), t + dur);
    if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + .05) }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .05);
  }
  function noise(t, dur, vol, bus, { type = 'bandpass', freq = 3000, q = 1 } = {}) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
  }
  const kick = t => { osc('sine', 150, t, .22, .9, musicBus, { glide: .3 }) };
  const snare = t => { noise(t, .16, .45, musicBus, { freq: 1800, q: .7 }); osc('triangle', 220, t, .08, .2, musicBus) };
  const clap = t => { [0, .012, .024].forEach(o => noise(t + o, .09, .4, musicBus, { freq: 1500, q: 1.2 })) };
  const hat = t => noise(t, .04, .18, musicBus, { type: 'highpass', freq: 8000 });
  const bell = t => { noise(t, .07, .16, musicBus, { type: 'highpass', freq: 9000 }); osc('sine', 2637, t, .12, .05, musicBus); osc('sine', 3520, t + .01, .1, .04, musicBus) };

  /* ---------- songs (original little loops) ----------
     n = melody notes per 8th (0 = rest), chords per bar, drum strings per 16th */
  const SONGS = {
    snow: { bpm: 116, lead: 'square', chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]],
      mel: [72, 0, 76, 79, 76, 0, 74, 72, 69, 0, 72, 76, 74, 0, 72, 0, 77, 0, 76, 74, 72, 0, 69, 72, 74, 0, 71, 74, 79, 0, 0, 0,
            72, 0, 76, 79, 81, 0, 79, 76, 76, 0, 74, 72, 69, 0, 72, 0, 77, 76, 74, 72, 74, 0, 76, 0, 72, 0, 0, 0, 0, 0, 0, 0],
      K: 'x...x.....x.x...', S: '....x.......x...', H: '', B: 'x.x.x.x.x.x.x.x.' },
    hype: { bpm: 126, lead: 'square', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]],
      mel: [76, 76, 0, 79, 0, 76, 74, 72, 74, 0, 72, 69, 0, 72, 74, 0, 72, 72, 0, 76, 0, 72, 69, 67, 69, 0, 67, 64, 0, 67, 69, 0,
            81, 0, 79, 76, 79, 0, 76, 74, 76, 0, 74, 72, 74, 76, 72, 0, 79, 79, 0, 81, 79, 76, 74, 76, 74, 0, 72, 0, 71, 0, 72, 0],
      K: 'x...x...x...x...', S: '....x.......x...', H: '..x...x...x...x.', B: '' },
    salon: { bpm: 94, lead: 'triangle', chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
      mel: [0, 72, 0, 76, 77, 0, 76, 72, 0, 71, 0, 74, 76, 0, 74, 71, 0, 69, 0, 72, 74, 0, 72, 69, 0, 67, 69, 71, 72, 0, 0, 0,
            0, 72, 0, 76, 79, 0, 77, 76, 0, 74, 0, 76, 77, 0, 76, 74, 0, 72, 0, 69, 71, 72, 74, 0, 72, 0, 0, 0, 0, 0, 0, 0],
      K: 'x.......x.x.....', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.', B: '' },
  };

  function schedule() {
    if (!song || !ac) return;
    const sixteenth = 60 / (song.bpm * speed) / 4;
    while (nextT < ac.currentTime + .12) {
      const s16 = step % 16, bar = Math.floor(step / 16) % 4, t = nextT;
      const ch = song.chords[bar];
      if (song.K[s16] === 'x') kick(t);
      if (song.S[s16] === 'x') (song === SONGS.hype ? clap : snare)(t);
      if (song.H && song.H[s16] === 'x') hat(t);
      if (song.B && song.B[s16] === 'x') bell(t);
      // bass on 8ths
      if (s16 % 4 === 0 || (song !== SONGS.salon && s16 % 4 === 2 && s16 !== 2)) osc('triangle', midi(ch[0] - 24), t, sixteenth * 1.8, .32, musicBus);
      // chord arp / stabs
      if (song === SONGS.salon) { if (s16 === 0 || s16 === 8) ch.forEach((n, i) => osc('sine', midi(n), t + i * .02, sixteenth * 7, .07, musicBus, { attack: .03 })) }
      else if (s16 % 2 === 1) osc('triangle', midi(ch[(step >> 1) % 3] + 12), t, sixteenth * 1.2, .07, musicBus);
      // melody (8th notes)
      if (s16 % 2 === 0) { const n = song.mel[((Math.floor(step / 2)) % song.mel.length)]; if (n) osc(song.lead, midi(n), t, sixteenth * 1.9, song.lead === 'square' ? .055 : .12, musicBus, { vib: 3 }) }
      step++; nextT += sixteenth;
    }
  }
  function startMusic() {
    if (!musicOn || !song || started) return; if (!ctx()) return;
    ac.resume(); started = true; step = 0; nextT = ac.currentTime + .1;
    timer = setInterval(schedule, 40);
  }
  function stopMusic() { clearInterval(timer); timer = null; started = false }

  /* ---------- sound effects ---------- */
  function voice() {} // spoken comments removed on request
  function cheer() {
    if (!sfxOn || !ctx()) return; ac.resume();
    const t = ac.currentTime;
    // crowd "yaaay": swelling filtered noise
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1800, t + .6); f.Q.value = .8;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .35); g.gain.linearRampToValueAtTime(.22, t + 1.4); g.gain.exponentialRampToValueAtTime(.001, t + 2.4);
    s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t); s.stop(t + 2.5);
    // girly "woo!" whistles
    [0, .25, .5].forEach((o, i) => osc('sine', 900 + i * 180, t + o, .35, .12, sfxBus, { glide: 1.9 }));
    // claps
    for (let i = 0; i < 22; i++) noise(t + .1 + Math.random() * 1.8, .05, .3, sfxBus, { freq: 1400 + Math.random() * 900, q: 1.4 });
    // ta-da sparkle arpeggio
    [72, 76, 79, 84, 88].forEach((n, i) => osc('square', midi(n), t + i * .07, .25, .07, sfxBus));
  }
  function sadTrombone() {
    if (!sfxOn || !ctx()) return; ac.resume();
    const t = ac.currentTime;
    [[62, .35], [61, .35], [60, .35], [59, 1.1]].reduce((at, [n, d]) => { osc('sawtooth', midi(n), at, d, .1, sfxBus, { vib: d > .5 ? 6 : 0, glide: d > .5 ? .97 : 0 }); return at + d }, t);
  }
  function win() { cheer() }
  function meh(text) { if (!sfxOn || !ctx()) return; ac.resume(); const t = ac.currentTime; osc('triangle', midi(67), t, .3, .12, sfxBus); osc('triangle', midi(64), t + .3, .45, .12, sfxBus) }
  function lose() { sadTrombone() }

  /* ---------- toggles ---------- */
  function ui() {
    if (document.getElementById('gsBar')) return;
    const bar = document.createElement('div'); bar.id = 'gsBar';
    bar.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:300;display:flex;gap:6px';
    const st = document.createElement('style');
    st.textContent = '@media(max-width:700px){#gsBar{left:8px!important;bottom:8px!important}#gsBar button{width:38px;height:38px;padding:0!important;border-radius:50%;font-size:0!important;opacity:.85}#gsMusic:before{content:"\\266B";font-size:17px}#gsSfx:before{content:"\\1F50A";font-size:15px}#gsBar button.off:before{opacity:.35}}';
    document.head.appendChild(st);
    const mk = (id) => { const b = document.createElement('button'); b.id = id; b.style.cssText = 'padding:7px 10px;font-size:12px;font-weight:900;border:3px outset #fff;background:#f7faff;color:#2b56a6;box-shadow:2px 2px 0 #14234a;cursor:pointer'; bar.appendChild(b); return b };
    const m = mk('gsMusic'), s = mk('gsSfx');
    const lab = () => { m.textContent = musicOn ? '♫ music: on' : '♫ music: off'; s.textContent = sfxOn ? '🔊 sounds' : '🔇 sounds'; m.classList.toggle('off', !musicOn); s.classList.toggle('off', !sfxOn); m.title = m.textContent; s.title = s.textContent };
    m.onclick = e => { e.stopPropagation(); musicOn = !musicOn; LS.set('tscMusic', musicOn ? 'on' : 'off'); if (ac) musicBus.gain.value = musicOn ? .16 : 0; if (musicOn) startMusic(); lab() };
    s.onclick = e => { e.stopPropagation(); sfxOn = !sfxOn; LS.set('tscSfx', sfxOn ? 'on' : 'off'); if (ac) sfxBus.gain.value = sfxOn ? .5 : 0; lab() };
    lab(); document.body.appendChild(bar);
  }
  function init(name) {
    song = SONGS[name] || SONGS.snow; ui();
    const go = () => { startMusic(); if (started) { removeEventListener('pointerdown', go); removeEventListener('keydown', go) } };
    addEventListener('pointerdown', go); addEventListener('keydown', go);
    document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume() });
  }
  return { init, win, meh, lose, cheer, voice, setSpeed: s => { speed = s } };
})();
