/* =========================================================
   BAG CHASE — 3-lane winter runner (TheSweetCherry game 4)
   ========================================================= */
(() => {
const $ = id => document.getElementById(id);
const cv = $('game'), g = cv.getContext('2d');
let W = 800, H = 500, DPR = 1;

/* ---------- girls (back view colours) ---------- */
const GIRLS = [
  { id: 'coco', name: 'Cherry', skin: '#fde4d3', hair: '#efe6d2', hairS: '#b9ad94', style: 'long', top: '#ffffff', bottom: '#f7a8c8', shoes: '#f7b6cf' },
  { id: 'mei', name: 'Yaz', skin: '#f5dcc2', hair: '#1d1820', hairS: '#000000', style: 'long', top: '#1c1820', bottom: '#7a8150', shoes: '#111111' },
  { id: 'yara', name: 'Yara', skin: '#d39a6a', hair: '#c98d4e', hairS: '#7a4f22', style: 'waves', top: '#fffafc', bottom: '#6f93c8', shoes: '#f07aa8' },
  { id: 'nia', name: 'Flo', skin: '#8e5a39', hair: '#3b2316', hairS: '#1a0e08', style: 'long', top: '#d9c4f5', bottom: '#b892e8', shoes: '#ffffff' },
];

/* ---------- running animations made from the girls' own videos (sprite sheets) ---------- */
// one full stride per sheet, frames side by side. A girl without a sheet uses the drawn runner.
const SPRITES = {
  coco: { src: 'run-coco-sheet.webp', n: 28, air: 4 },
  mei: { src: 'run-mei-sheet.webp', n: 36, air: 5 },
  yara: { src: 'run-yara-sheet.webp', n: 32, air: 4 },
  nia: { src: 'run-nia-sheet.webp', n: 24, air: 3 },
};
Object.values(SPRITES).forEach(sp => { sp.img = new Image(); sp.img.src = sp.src });
const THIEF = { src: 'run-thief-sheet.webp', n: 28 }; THIEF.img = new Image(); THIEF.img.src = THIEF.src;
const spriteOf = G => { const sp = SPRITES[G.id]; return sp && sp.img.complete && sp.img.naturalWidth ? sp : null };

/* ---------- 10 levels ---------- */
const LEVELS = [
  { n: 'City Mall', sky: ['#7fb3ef', '#e3efff'], ground: '#d9e2ef', road: '#7b8193', line: '#ffffff', side: 'shop', block: 'cart', speed: 15, len: 520, gap: 13, snow: 0 },
  { n: 'Downtown', sky: ['#f7a8c8', '#ffe1c9'], ground: '#cdd3de', road: '#5e6474', line: '#ffd65a', side: 'tower', block: 'taxi', speed: 17, len: 600, gap: 12, snow: 0 },
  { n: 'Subway Station', sky: ['#20243a', '#3b4262'], ground: '#a8aec2', road: '#4b4f60', line: '#ffd65a', side: 'pillar', block: 'train', speed: 18.5, len: 650, gap: 11.5, snow: 0, indoor: true },
  { n: 'Central Park', sky: ['#9cc8f4', '#eef6ff'], ground: '#eaf3ff', road: '#b8a58f', line: '#fff6ea', side: 'tree', block: 'bench', speed: 20, len: 700, gap: 11, snow: .3 },
  { n: 'The Suburbs', sky: ['#f6b6a0', '#fde9da'], ground: '#f1f6ff', road: '#6a6f7e', line: '#ffffff', side: 'house', block: 'car', speed: 21.5, len: 740, gap: 10.5, snow: .4 },
  { n: 'Countryside', sky: ['#a7c9ef', '#f4f9ff'], ground: '#f4f8ff', road: '#9c8a72', line: '#fff6ea', side: 'fence', block: 'hay', speed: 23, len: 780, gap: 10, snow: .5 },
  { n: 'Snowy Forest', sky: ['#5f7fb3', '#cfdcf0'], ground: '#ffffff', road: '#cbd8ea', line: '#9fb6dc', side: 'pine', block: 'log', speed: 24.5, len: 820, gap: 9.5, snow: 1 },
  { n: 'Frozen Lake', sky: ['#7aa6dc', '#e7f3ff'], ground: '#f4fbff', road: '#a9d4f5', line: '#ffffff', side: 'ice', block: 'iceblock', speed: 26, len: 860, gap: 9, snow: .8 },
  { n: 'Mountain Pass', sky: ['#1b2550', '#5a6fa6'], ground: '#e8eef8', road: '#8d93a3', line: '#ffd65a', side: 'rock', block: 'boulder', speed: 27.5, len: 900, gap: 8.6, snow: 1, night: true },
  { n: 'Ski Lodge Village', sky: ['#2a2350', '#7a5aa8'], ground: '#ffffff', road: '#c9d5ea', line: '#f07aa8', side: 'cabin', block: 'snowman', speed: 29, len: 960, gap: 8.2, snow: 1.2, night: true, lights: true },
];

const SURFACE = { shop: 'street', tower: 'street', house: 'street', pillar: 'subway', tree: 'path', fence: 'path', pine: 'snow', cabin: 'snow', rock: 'snow', ice: 'ice' };

/* ---------- state ---------- */
const S = { mode: 'menu', girl: GIRLS[0], lvl: 0, dist: 0, score: 0, coins: 0, lives: 3, speed: 15,
  lane: 0, x: 0, y: 0, vy: 0, slide: 0, inv: 0, magnet: 0, double: 0, shield: false, objs: [], side: [], nextSpawn: 20, nextSide: 0,
  animT: 0, stamina: 1, sprintOn: false, t: 0, flakes: [], record: 0, recordName: '', brokeRecord: false, banner: 0, bannerText: '', toast: 0, toastText: '', thiefZ: 30 };
const CAM = 6, FAR = 70, PZ = .9;

/* ---------- canvas sizing ---------- */
function resize() {
  const box = cv.parentElement.getBoundingClientRect();
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = Math.round(box.width); H = Math.round(Math.min(box.width * (box.width < 600 ? 1.45 : .62), window.innerHeight * .78));
  cv.width = W * DPR; cv.height = H * DPR; cv.style.height = H + 'px';
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener('resize', resize);

/* ---------- projection ---------- */
const HY = () => H * .36;
const sc = z => CAM / (CAM + Math.max(z, -CAM + .2));
const laneW = () => Math.min(W * .26, H * .5);
function proj(x, z, y = 0) { const s = sc(z); return { x: W / 2 + x * laneW() * s, y: HY() + (H * 1.02 - HY()) * s - y * laneW() * .55 * s, s } }

/* ---------- spawning ---------- */
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
function spawnRow(z) {
  const L = LEVELS[S.lvl], lanes = [-1, 0, 1], hard = Math.min(1, S.stage / 12);
  // pick obstacle lanes, always keep one lane open
  const nObs = Math.random() < .25 + hard * .4 ? 2 : 1;
  const shuffled = lanes.sort(() => Math.random() - .5), obsLanes = shuffled.slice(0, nObs), free = shuffled.slice(nObs);
  obsLanes.forEach(l => {
    const r = Math.random();
    const type = r < .38 ? 'low' : r < .62 + hard * .05 ? 'high' : 'block';
    S.objs.push({ kind: 'obs', type, lane: l, z: z + rnd(-.5, .5) });
  });
  // coins in a free lane, sometimes floating over a low obstacle
  const cl = pick(free);
  const n = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < n; i++) S.objs.push({ kind: 'coin', lane: cl, z: z - 2 - i * 1.4, y: .35 });
  if (Math.random() < .09) S.objs.push({ kind: 'power', type: pick(['magnet', 'shield', 'double']), lane: pick(free), z: z + 3, y: .5 });
}
function spawnSide(z) { const k = LEVELS[S.lvl].side; [-1, 1].forEach(side => S.side.push({ side, z, k, v: Math.random() })) }


/* ---------- your own voice clips (optional mp3 files, skipped if missing) ---------- */
// each girl can have her own clips: run-coco-intro.mp3, run-mei-gotthis.mp3 ...
// if a girl's clip is missing, the shared one (run-intro.mp3 ...) plays instead, and if that's missing too, nothing plays
const VOICE = {}, VKEYS = ['intro', 'gotthis', 'almost', 'oops', 'record', 'caught', 'lost'];
function loadVoices(prefix) {
  VKEYS.forEach(k => {
    const key = prefix + k; if (key in VOICE) return; VOICE[key] = null;
    const a = new Audio(); a.preload = 'auto'; a.src = `run-${key}.mp3`;
    a.addEventListener('canplaythrough', () => { VOICE[key] = a }, { once: true });
  });
}
loadVoices('');
// one voice line at a time: important lines cut in, small ones wait their turn (skipped if she's already talking)
const VPRIO = { intro: 3, record: 3, caught: 3, lost: 3, gotthis: 2.5, almost: 2, oops: 1 };
let vNow = null, vPrio = 0;
function say(k) {
  if (GameSound.sfx && !GameSound.sfx()) return 0;
  let a = VOICE[S.girl.id + '-' + k] || VOICE[k];
  if (!a) { const key = S.girl.id + '-' + k; a = VOICE['_' + key] || (VOICE['_' + key] = new Audio(`run-${key}.mp3`)) }   // not preloaded yet: load + play straight away
  const busy = vNow && !vNow.paused && !vNow.ended;
  if (busy && VPRIO[k] <= vPrio && vNow !== a) return 0;
  if (busy) vNow.pause();
  vNow = a; vPrio = VPRIO[k] || 1;
  try { a.currentTime = 0; a.volume = 1; a.play().catch(() => { if (vNow === a) { vPrio = 0; GameSound.duck && GameSound.duck(false) } }); GameSound.duck && GameSound.duck(true); a.onended = a.onpause = () => { if (vNow === a) { vPrio = 0; GameSound.duck && GameSound.duck(false) } } } catch (_) {}
  return a.duration || 3.5;
}

/* ---------- game flow ---------- */
const CALLS = {
  coco: [f => [`omg ${f}!! I can’t come tonight 😭`, `some guy literally just stole my pink shopping bag??`, `like, my NEW lip gloss is in there 💗 brb!!`],
         f => [`${f} babe, emergency 🚨💖`, `a thief took my bag at the mall!!`, `I’m chasing him in my boots… wish me luck 🎀`]],
  mei:  [f => [`hey ${f}. can’t make it.`, `someone stole my bag. bad idea.`, `he’s about to find out 🖤`],
         f => [`${f} start without me`, `some guy grabbed my bag and ran`, `he picked the wrong girl. back soon.`]],
  yara: [f => [`${f} sweetie, I’m so sorry 🥺`, `someone just ran off with my shopping bag…`, `I have to go get it back. save me a seat? 🌸`],
         f => [`oh no ${f}, today is NOT my day`, `a thief took my bag right off my arm!!`, `don’t worry babe, I’ve got this ✨`]],
  nia:  [f => [`${f}, you’re not gonna believe this 💜`, `some guy just grabbed my bag and RAN`, `he has no idea who he’s dealing with. I’m on it 💨`],
         f => [`${f} hold my spot!!`, `a thief just snatched my bag. bold.`, `he has no idea who he’s dealing with 😤 on it!`]],
};
let callT = null;
function phoneCall() {
  const friends = GIRLS.filter(x => x !== S.girl), f = pick(friends), lines = pick(CALLS[S.girl.id])(f.name);
  S.mode = 'call'; showScreen('scCall');
  $('callWho').textContent = `${S.girl.name} is calling ${f.name}...`;
  $('callImg').src = `girl-${S.girl.id}.png`; $('callPhone').src = `phone-${S.girl.id}.webp`;
  const box = $('callLines'); box.innerHTML = '';
  const len = say('intro'), gap = Math.max(1100, (len * 1000 - 1200) / 3);
  lines.forEach((t, i) => setTimeout(() => { if (S.mode !== 'call') return; const d = document.createElement('div'); d.className = 'bub'; d.textContent = t; box.appendChild(d); blip(1200, .03) }, 500 + i * gap));
  clearTimeout(callT); callT = setTimeout(() => S.mode === 'call' && startRun(), Math.max(4200, len * 1000 + 400));
}
$('skipCall').onclick = () => { clearTimeout(callT); if (vNow) vNow.pause(); startRun() };
function startRun() {
  Object.assign(S, { stage: 0, stamina: 1, sprintOn: false, boost: 1, mode: 'play', lvl: 0, dist: 0, score: 0, coins: 0, lives: 3, lane: 0, x: 0, y: 0, vy: 0, slide: 0, inv: 0, magnet: 0, double: 0, shield: false, objs: [], side: [], nextSpawn: 26, nextSide: 0, brokeRecord: false, thiefZ: 30 });
  startLevel(0);
  for (let z = 0; z < FAR; z += 6) spawnSide(z);
  hideScreens(); $('hud').classList.remove('hidden'); $('pauseBtn').classList.remove('hidden'); $('sprintBtn').classList.remove('hidden');
  last = performance.now(); GameSound.setSpeed(1);
  showHowTo();
}
let howShown = false;
function showHowTo() {
  if (howShown) return; howShown = true;
  const touch = matchMedia('(pointer:coarse)').matches;
  const rows = touch
    ? [['👈 👉', 'swipe to switch lanes'], ['👆', 'swipe up to <b>jump</b>'], ['👇', 'swipe down to <b>slide</b>'], ['💨', 'hold the button to <b>sprint</b>'], ['🍒', 'grab cherries + catch the thief!']]
    : [['<kbd>←</kbd> <kbd>→</kbd>', 'switch lanes'], ['<kbd>↑</kbd> / <kbd>space</kbd>', '<b>jump</b>'], ['<kbd>↓</kbd>', '<b>slide</b> under things'], ['hold <kbd>shift</kbd>', '<b>sprint</b> (watch your stamina)'], ['🍒', 'grab cherries + catch the thief!']];
  const d = document.createElement('div'); d.className = 'howto';
  d.innerHTML = `<h3>how to play ♡</h3>` + rows.map((r, i) => `<div class="hrow" style="animation-delay:${.15 + i * .35}s"><span class="k">${r[0]}</span><span>${r[1]}</span></div>`).join('');
  document.querySelector('.stage').appendChild(d);
  setTimeout(() => d.classList.add('bye'), 6500); setTimeout(() => d.remove(), 7400);
}
const lapOf = i => Math.floor(i / LEVELS.length);
const levelLen = i => LEVELS[i % LEVELS.length].len * (1 + lapOf(i) * .15);
// speed never stops climbing: a little every level, and a little more within each level
const speedAt = (stage, prog) => { const v = 15 + (stage + prog) * 1.55; return v < 44 ? v : 44 + (v - 44) * .5 };
function startLevel(i) {
  const fresh = i === 0 || S.side.length === 0;
  S.stage = i; S.lvl = i % LEVELS.length; S.levelDist = 0; S.thiefZ = 30;
  const lap = lapOf(i);
  S.banner = 2.4; S.bannerText = `LEVEL ${i + 1}: ${LEVELS[S.lvl].n}${lap ? ` · lap ${lap + 1}` : ''}`;
  if (fresh) { S.nextSpawn = 26; S.side = []; for (let z = 0; z < FAR; z += 6) spawnSide(z) }
  GameSound.setSpeed(1 + Math.min(i, 15) * .03);
  S.almostSaid = false; if (i > 0) say('gotthis');
}
function levelDone() {
  // no stopping: bonus, a quick message, and the next level starts while she keeps running
  const bonus = 500 * (S.stage + 1);
  S.score += bonus; blip(1320); blip(1760, .12);
  if (S.lvl === LEVELS.length - 1) { S.score += 5000; toast('she grabbed the bag... he snatched it back!! 😤 +5,000'); say('caught') }
  else toast(`+${bonus.toLocaleString()} ✦ ${pickLine()}`);
  startLevel(S.stage + 1);
}
const CHASE = ['he’s getting tired... keep going!!', 'you’re SO close to that bag 🛍', 'he went that way!! 👉', 'nobody steals from a queen 💅', 'run faster, bestie!!'];
const pickLine = () => pick(CHASE);

function hit() {
  if (S.inv > 0) return;
  if (S.shield) { S.shield = false; S.inv = 1; toast('shield saved you! ✦'); blip(500); return }
  S.lives--; S.inv = 1.6; if (S.lives > 0) say('oops'); shake = .35; blip(180, .2, 'sawtooth');
  if (S.lives <= 0) finish(false);
}
async function finish(won) {
  S.mode = 'over'; $('hud').classList.add('hidden'); $('pauseBtn').classList.add('hidden'); $('sprintBtn').classList.add('hidden'); sprint(false);
  const score = Math.round(S.score);
  showScreen('scOver');
  $('overTitle').textContent = won ? 'YOU GOT YOUR BAG BACK!! 🛍✨' : 'the thief got away... 😭';
  $('overScore').textContent = score.toLocaleString();
  $('overInfo').textContent = `${S.girl.name} · reached level ${S.stage + 1} (${LEVELS[S.lvl].n}${lapOf(S.stage) ? `, lap ${lapOf(S.stage) + 1}` : ''}) · ${S.coins} cherries`;
  const pbKey = 'tscRunPB'; let pb = 0; try { pb = +localStorage.getItem(pbKey) || 0 } catch (_) {}
  const isRecord = score > S.record && score > 0;
  $('newRecord').classList.toggle('hidden', !isRecord);
  $('newPB').classList.toggle('hidden', isRecord || score <= pb);
  if (score > pb) try { localStorage.setItem(pbKey, score) } catch (_) {}
  if (isRecord || won) GameSound.win(); else GameSound.lose();
  setTimeout(() => say(won ? 'caught' : 'lost'), 700);
  // save to the leaderboard
  $('saveNote').textContent = 'saving your score...';
  try {
    await CherryDB.add('runner_scores', { name: playerName(), score, level: S.stage + 1, girl: S.girl.id });
    $('saveNote').textContent = 'score saved to the leaderboard ♡';
  } catch (e) { console.warn(e); $('saveNote').textContent = 'couldn’t reach the leaderboard right now ❄' }
  loadBoard();
}

/* ---------- controls ---------- */
function move(d) { if (S.mode !== 'play') return; const n = Math.max(-1, Math.min(1, S.lane + d)); if (n !== S.lane) { S.lane = n; blip(700, .04) } }
function jump() { if (S.mode !== 'play') return; if (S.y <= .01) { S.vy = 10.5; S.slide = 0; blip(880, .05) } }
function slide() { if (S.mode !== 'play') return; S.slide = .75; if (S.y > 0) S.vy = -14; blip(420, .05) }
addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase();
  if (['arrowleft', 'a'].includes(k)) move(-1);
  else if (['arrowright', 'd'].includes(k)) move(1);
  else if (['arrowup', 'w', ' '].includes(k)) jump();
  else if (['arrowdown', 's'].includes(k)) slide();
  else if (['p', 'escape'].includes(k)) togglePause();
  else if (k === 'shift') { if (!e.repeat) sprint(true) }
  else return;
  e.preventDefault();
});
addEventListener('keyup', e => { if (e.key === 'Shift') sprint(false) });
addEventListener('blur', () => sprint(false));
function sprint(on) { if (on && S.mode !== 'play') return; if (on && !S.sprintOn) blip(980, .08, 'triangle'); S.sprintOn = on; $('sprintBtn').classList.toggle('on', on) }
const sb = $('sprintBtn');
sb.addEventListener('pointerdown', e => { e.preventDefault(); sprint(true) });
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => sb.addEventListener(ev, () => sprint(false)));
let tStart = null;
cv.addEventListener('touchstart', e => { const t = e.touches[0]; tStart = { x: t.clientX, y: t.clientY } }, { passive: true });
cv.addEventListener('touchend', e => {
  if (!tStart) return; const t = e.changedTouches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y; tStart = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return jump();
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1); else (dy < 0 ? jump() : slide());
}, { passive: true });
cv.addEventListener('touchmove', e => { if (S.mode === 'play') e.preventDefault() }, { passive: false });
function togglePause() {
  if (S.mode === 'play') { S.mode = 'paused'; showScreen('scPause') }
  else if (S.mode === 'paused') { hideScreens(); S.mode = 'play'; last = performance.now() }
}
$('pauseBtn').onclick = togglePause; $('resume').onclick = togglePause;
$('quit').onclick = () => { if (vNow) vNow.pause(); S.mode = 'menu'; $('hud').classList.add('hidden'); $('pauseBtn').classList.add('hidden'); $('sprintBtn').classList.add('hidden'); sprint(false); showScreen('scStart'); loadBoard() };

/* ---------- sounds ---------- */
let ac2 = null;
function blip(f, d = .07, type = 'square') {
  if (GameSound.sfx && !GameSound.sfx()) return;
  try { ac2 = ac2 || new (window.AudioContext || window.webkitAudioContext)(); const o = ac2.createOscillator(), v = ac2.createGain(), t = ac2.currentTime; o.type = type; o.frequency.value = f; v.gain.setValueAtTime(.05, t); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v); v.connect(ac2.destination); o.start(t); o.stop(t + d + .02) } catch (_) {}
}
function toast(t) { S.toast = 2.2; S.toastText = t }

/* ---------- update ---------- */
let last = performance.now(), shake = 0;
function update(dt) {
  const L = LEVELS[S.lvl];
  S.t += dt;
  const lenNow = levelLen(S.stage);
  S.speed = speedAt(S.stage, Math.min(1, S.levelDist / lenNow));
  // sprint: no limit, she stays super fast for as long as it's held (eases in quickly so it feels like a burst)
  const target = S.sprintOn ? 2.3 : 1;
  S.boost = (S.boost || 1) + (target - (S.boost || 1)) * Math.min(1, dt * 8);
  S.animT += dt * (spriteOf(S.girl) ? 9.5 : 15) * S.boost;
  // a footstep every time a foot hits the ground
  const ph = Math.floor(S.animT / Math.PI);
  if (ph !== S.lastStep) { S.lastStep = ph; if (S.y < .01 && S.slide <= 0) GameSound.step(SURFACE[L.side]) }
  const dz = S.speed * S.boost * dt;
  S.dist += dz; S.levelDist += dz;
  S.score += dz * (1 + S.stage * .15) * (S.double > 0 ? 2 : 1) * (S.boost > 1.5 ? 2 : 1);
  // live record check
  if (!S.brokeRecord && S.record > 0 && S.score > S.record) { S.brokeRecord = true; toast('🏆 YOU JUST BROKE THE RECORD!!'); if (!say('record')) GameSound.cheer() }
  // player physics
  S.x += (S.lane - S.x) * Math.min(1, dt * 14);
  if (S.y > 0 || S.vy > 0) { S.vy -= 30 * dt; S.y = Math.max(0, S.y + S.vy * dt); if (S.y === 0) { S.vy = 0; GameSound.step(SURFACE[L.side], true) } }
  S.slide = Math.max(0, S.slide - dt); S.inv = Math.max(0, S.inv - dt); S.magnet = Math.max(0, S.magnet - dt); S.double = Math.max(0, S.double - dt);
  S.banner = Math.max(0, S.banner - dt); S.toast = Math.max(0, S.toast - dt); shake = Math.max(0, shake - dt);
  // thief gets closer as the level goes on
  const prog = Math.min(1, S.levelDist / lenNow);
  S.thiefZ = 30 - prog * 24;
  // move world
  S.objs.forEach(o => o.z -= dz); S.side.forEach(o => o.z -= dz);
  S.nextSpawn -= dz; S.nextSide -= dz;
  if (S.nextSpawn <= 0) { spawnRow(FAR - 2); S.nextSpawn = Math.max(6, 13 - S.stage * .5) * rnd(.85, 1.2) }
  if (S.nextSide <= 0) { spawnSide(FAR); S.nextSide = 6 }
  // collisions
  for (const o of S.objs) {
    if (o.done || Math.abs(o.z - PZ) > .7) continue;
    const sameLane = Math.abs(o.lane - S.x) < .5;
    if (o.kind === 'coin' && (sameLane || (S.magnet > 0 && Math.abs(o.z - PZ) < .7))) { o.done = true; S.coins++; S.score += 25 * (S.double > 0 ? 2 : 1); blip(1500 + (S.coins % 5) * 80, .05) }
    else if (o.kind === 'power' && sameLane) { o.done = true; if (o.type === 'magnet') { S.magnet = 9; toast('🧲 cherry magnet!') } if (o.type === 'shield') { S.shield = true; toast('🫧 bubble shield!') } if (o.type === 'double') { S.double = 9; toast('✦ double points!') } blip(1100, .15) }
    else if (o.kind === 'obs' && sameLane && !o.hitDone) {
      const dodged = (o.type === 'low' && S.y > .75) || (o.type === 'high' && S.slide > 0);
      if (!dodged) { o.hitDone = true; hit() }
    }
  }
  // magnet pulls coins toward your lane
  if (S.magnet > 0) S.objs.forEach(o => { if (o.kind === 'coin' && o.z < 14) o.lane += (S.x - o.lane) * Math.min(1, dt * 6) });
  S.objs = S.objs.filter(o => o.z > -3 && !o.done); S.side = S.side.filter(o => o.z > -4);
  if (!S.almostSaid && S.levelDist > lenNow * .85 && S.levelDist < lenNow) { S.almostSaid = true; say('almost') }
  if (S.levelDist >= lenNow) levelDone();
  updateHUD();
}

/* ---------- drawing helpers ---------- */
function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
function shade(hex, t) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t)); return `rgb(${c})` }

// level backdrops (the 10 skyline pictures); until a picture has loaded the drawn sky is used
const BG = ['bg-01-mall.jpg', 'bg-02-downtown.jpg', 'bg-03-subway.jpg', 'bg-04-park.jpg', 'bg-05-suburbs.jpg', 'bg-06-country.jpg', 'bg-07-forest.jpg', 'bg-08-lake.jpg', 'bg-09-pass.jpg', 'bg-10-lodge.jpg'];
const BG_GROUND = ['#cfc3d5', '#a491b0', '#846564', '#d3e2f9', '#adb3d6', '#dbe8fa', '#c1d8ee', '#6cb2de', '#4c5d84', '#748cbf'];
const BGI = BG.map(src => { const i = new Image(); i.src = src; return i });
LEVELS.forEach((L, i) => { L.ground = BG_GROUND[i] });
function drawSky(L) {
  const img = BGI[S.lvl];
  if (img && img.complete && img.naturalWidth) {
    // fill the whole sky, picture sitting on the horizon, drifting a little with her lane for depth
    const hy = HY() + 2, sc = Math.max(W * 1.06 / img.naturalWidth, hy / img.naturalHeight), dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
    g.drawImage(img, (W - dw) / 2 - S.x * W * .025, hy - dh, dw, dh);
    return;
  }
  const gr = g.createLinearGradient(0, 0, 0, HY()); gr.addColorStop(0, L.sky[0]); gr.addColorStop(1, L.sky[1]); g.fillStyle = gr; g.fillRect(0, 0, W, HY() + 2);
  if (L.night) { g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const x = (i * 97 % 100) / 100 * W, y = (i * 53 % 100) / 100 * HY() * .8; g.globalAlpha = .4 + (i % 3) * .2; g.fillRect(x, y, 2, 2) } g.globalAlpha = 1 }
  if (L.indoor) { g.fillStyle = '#2b3050'; g.fillRect(0, 0, W, HY() * .45); g.fillStyle = '#fff6c4'; for (let x = W * .1; x < W; x += W * .2) { g.globalAlpha = .7; g.fillRect(x, HY() * .35, W * .08, 4) } g.globalAlpha = 1 }
  else { // distant hills
    g.fillStyle = L.night ? '#2c3a6e' : shade(L.sky[1], -.12);
    g.beginPath(); g.moveTo(0, HY()); for (let x = 0; x <= W; x += W / 8) g.lineTo(x, HY() - (Math.sin(x * .013 + S.lvl) * .5 + .7) * H * .06); g.lineTo(W, HY()); g.fill();
  }
}
function drawGround(L) {
  g.fillStyle = L.ground; g.fillRect(0, HY(), W, H - HY());
  const a = proj(-1.6, FAR), b = proj(1.6, FAR), c = proj(1.6, -2), d = proj(-1.6, -2);
  g.fillStyle = L.road; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.lineTo(d.x, d.y); g.fill();
  // moving dashes between lanes
  g.fillStyle = L.line;
  const off = (S.dist % 4);
  for (let z = -off + 40; z > -2; z -= 4) {
    [-.5, .5].forEach(lx => { const p1 = proj(lx - .03, z), p2 = proj(lx + .03, z), p3 = proj(lx + .03, z + 1.6), p4 = proj(lx - .03, z + 1.6); g.globalAlpha = .75; g.beginPath(); g.moveTo(p1.x, p1.y); g.lineTo(p2.x, p2.y); g.lineTo(p3.x, p3.y); g.lineTo(p4.x, p4.y); g.fill() });
  }
  g.globalAlpha = 1;
  // road edges
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; [-1.6, 1.6].forEach(x => { const p = proj(x, FAR), q = proj(x, -2); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke() });
}
function drawSide(o, L) {
  const p = proj(o.side * 2.6, o.z), s = p.s, u = laneW() * s, x = p.x, y = p.y;
  if (o.z > FAR - 1 || o.z < -3) return;
  g.save(); g.globalAlpha = Math.min(1, (FAR - o.z) / 10);
  const k = o.k || L.side, v = o.v;
  if (k === 'shop' || k === 'tower' || k === 'house' || k === 'cabin') {
    const h = u * (k === 'tower' ? 3.4 + v * 2 : k === 'shop' ? 1.9 + v * .6 : 1.4 + v * .3), w = u * 1.5;
    const col = k === 'shop' ? pick2(['#f7b6cf', '#bcd5f5', '#fff1d6', '#c9b0f2'], v) : k === 'tower' ? pick2(['#7d86a8', '#9aa3c2', '#5e6788'], v) : k === 'cabin' ? '#8a5a3c' : pick2(['#f3e6d2', '#d8e6fa', '#f6d0dc'], v);
    const bx = o.side < 0 ? x - w : x;
    g.fillStyle = col; g.fillRect(bx, y - h, w, h);
    if (k === 'house' || k === 'cabin') { g.fillStyle = k === 'cabin' ? '#fff' : '#b5546f'; g.beginPath(); g.moveTo(bx - u * .1, y - h); g.lineTo(bx + w / 2, y - h - u * .6); g.lineTo(bx + w + u * .1, y - h); g.fill() }
    g.fillStyle = L.night ? '#ffe27a' : 'rgba(255,255,255,.75)';
    for (let r = 0; r < (k === 'tower' ? 6 : 2); r++) for (let c = 0; c < 3; c++) g.fillRect(bx + w * (.12 + c * .3), y - h + u * (.25 + r * .5), w * .18, u * .25);
    if (k === 'shop') { g.fillStyle = '#f07aa8'; g.fillRect(bx, y - h * .62, w, u * .18); g.fillStyle = '#fff'; for (let i = 0; i < 5; i++) g.fillRect(bx + i * w / 5, y - h * .62, w / 10, u * .18) }
    if (L.lights) { ['#ff7fb6', '#ffe27a', '#8ec5ff'].forEach((c, i) => { g.fillStyle = c; for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(bx + (j + i / 3) * w / 4, y - h + 3, Math.max(1, u * .05), 0, 7); g.fill() } }) }
  } else if (k === 'pillar') { g.fillStyle = '#9c6a45'; const w = u * .35; g.fillRect(x - w / 2, y - u * 2.6, w, u * 2.6); g.fillStyle = '#e8c27a'; g.fillRect(x - w / 2, y - u * 1.4, w, u * .12) }
  else if (k === 'tree' || k === 'pine') {
    g.fillStyle = '#6b4a34'; g.fillRect(x - u * .06, y - u * .5, u * .12, u * .5);
    g.fillStyle = k === 'pine' ? '#2f6a4f' : '#8fae8a';
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - u * (.55 - i * .12), y - u * (.4 + i * .45)); g.lineTo(x, y - u * (1.2 + i * .45)); g.lineTo(x + u * (.55 - i * .12), y - u * (.4 + i * .45)); g.fill() }
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - u * .2, y - u * 1.9); g.lineTo(x, y - u * 2.1); g.lineTo(x + u * .2, y - u * 1.9); g.fill();
  } else if (k === 'fence') { g.fillStyle = '#c9a27a'; for (let i = 0; i < 3; i++) g.fillRect(x - u * .6 + i * u * .5, y - u * .55, u * .07, u * .55); g.fillRect(x - u * .6, y - u * .45, u * 1.1, u * .07); g.fillStyle = '#fff'; g.fillRect(x - u * .62, y - u * .5, u * 1.14, u * .05) }
  else if (k === 'ice') { g.fillStyle = '#d6ecff'; g.beginPath(); g.moveTo(x - u * .5, y); g.lineTo(x - u * .2, y - u * (.8 + v)); g.lineTo(x + u * .1, y - u * .5); g.lineTo(x + u * .4, y - u * (1 + v * .5)); g.lineTo(x + u * .6, y); g.fill() }
  else if (k === 'rock') { g.fillStyle = '#6f7690'; g.beginPath(); g.moveTo(x - u * .9, y); g.lineTo(x - u * .3, y - u * (1.6 + v)); g.lineTo(x + u * .4, y - u * (1 + v)); g.lineTo(x + u * .9, y); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - u * .45, y - u * (1.2 + v * .8)); g.lineTo(x - u * .3, y - u * (1.6 + v)); g.lineTo(x - u * .1, y - u * (1.3 + v)); g.fill() }
  // street lamps in city levels
  if ((k === 'shop' || k === 'tower' || k === 'house') && v > .6) { const lx = x + o.side * -u * .2; g.fillStyle = '#4b4f60'; g.fillRect(lx - 1, y - u * 1.5, Math.max(2, u * .05), u * 1.5); g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(lx, y - u * 1.5, Math.max(2, u * .1), 0, 7); g.fill() }
  g.restore();
}
const pick2 = (a, v) => a[Math.floor(v * a.length) % a.length];

function drawObs(o, L) {
  const p = proj(o.lane, o.z), u = laneW() * p.s, x = p.x, y = p.y;
  if (o.z > FAR) return;
  g.save(); g.globalAlpha = Math.min(1, (FAR - o.z) / 8);
  const w = u * .8;
  // shadow
  g.fillStyle = 'rgba(20,35,74,.18)'; g.beginPath(); g.ellipse(x, y, w * .55, u * .08, 0, 0, 7); g.fill();
  if (o.type === 'low') { // jump over
    if (S.lvl >= 6) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y - u * .2, w * .55, u * .28, 0, Math.PI, 0); g.fill(); g.fillStyle = '#cfe3f8'; g.fillRect(x - w * .55, y - u * .06, w * 1.1, u * .06) }
    else { g.fillStyle = '#fff'; g.fillRect(x - w / 2, y - u * .45, w, u * .22); g.fillStyle = '#f07aa8'; for (let i = 0; i < 4; i++) g.fillRect(x - w / 2 + i * w / 4, y - u * .45, w / 8, u * .22); g.fillStyle = '#4b4f60'; g.fillRect(x - w * .45, y - u * .25, u * .06, u * .25); g.fillRect(x + w * .4, y - u * .25, u * .06, u * .25) }
  } else if (o.type === 'high') { // slide under
    g.fillStyle = '#4b4f60'; g.fillRect(x - w * .5, y - u * 1.35, u * .06, u * 1.35); g.fillRect(x + w * .45, y - u * 1.35, u * .06, u * 1.35);
    g.fillStyle = '#2b56a6'; rr(x - w * .55, y - u * 1.5, w * 1.1, u * .42, u * .06); g.fill();
    g.fillStyle = '#fff'; g.font = `900 ${Math.max(6, u * .2)}px Tahoma,sans-serif`; g.textAlign = 'center'; g.fillText(S.lvl < 3 ? 'SALE ♡' : S.lvl < 6 ? 'SLOW ❄' : '❄ ❄ ❄', x, y - u * 1.22);
  } else { // block: switch lanes
    const b = L.block, h = u * (b === 'train' ? 1.5 : b === 'snowman' ? 1.4 : 1.05);
    if (b === 'snowman') { g.fillStyle = '#fff'; [[.0, .35, .5], [.0, .85, .36], [.0, 1.22, .26]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x, y - u * dy, u * r, 0, 7); g.fill() }); g.fillStyle = '#f07aa8'; g.fillRect(x - u * .28, y - u * 1.02, u * .56, u * .08); g.fillStyle = '#1b1820'; g.fillRect(x - u * .2, y - u * 1.62, u * .4, u * .2) }
    else if (b === 'iceblock' || b === 'boulder') { g.fillStyle = b === 'iceblock' ? '#bfe2ff' : '#7d8399'; rr(x - w * .55, y - h, w * 1.1, h, u * .12); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x - w * .4, y - h * .85, w * .15, h * .5) }
    else if (b === 'hay') { g.fillStyle = '#e8c15a'; rr(x - w * .55, y - h * .9, w * 1.1, h * .9, u * .2); g.fill(); g.strokeStyle = '#b8892e'; g.lineWidth = Math.max(1, u * .03); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x - w * .55, y - h * .9 * i / 4); g.lineTo(x + w * .55, y - h * .9 * i / 4); g.stroke() } g.fillStyle = '#fff'; g.fillRect(x - w * .55, y - h * .92, w * 1.1, u * .1) }
    else if (b === 'log' || b === 'bench') { g.fillStyle = b === 'log' ? '#7a4f30' : '#2f5d3f'; rr(x - w * .55, y - h * .75, w * 1.1, h * .75, u * .1); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - w * .55, y - h * .78, w * 1.1, u * .12) }
    else { // cart / taxi / car / train
      const col = { cart: '#f07aa8', taxi: '#ffd23f', car: '#8ec5ff', train: '#c9cfdf' }[b] || '#8ec5ff';
      g.fillStyle = col; rr(x - w * .55, y - h, w * 1.1, h * .82, u * .12); g.fill();
      g.fillStyle = '#d6ecff'; rr(x - w * .42, y - h * .92, w * .84, h * .32, u * .06); g.fill();
      g.fillStyle = '#ff5c8a'; g.fillRect(x - w * .5, y - h * .4, u * .12, u * .08); g.fillRect(x + w * .5 - u * .12, y - h * .4, u * .12, u * .08);
      g.fillStyle = '#1b1820'; g.fillRect(x - w * .45, y - h * .2, u * .18, h * .2); g.fillRect(x + w * .45 - u * .18, y - h * .2, u * .18, h * .2);
      if (b === 'train') { g.fillStyle = '#f07aa8'; g.fillRect(x - w * .55, y - h * .5, w * 1.1, u * .1) }
      if (b === 'cart') { g.fillStyle = '#fff'; g.font = `${Math.max(6, u * .3)}px sans-serif`; g.textAlign = 'center'; g.fillText('🛍', x, y - h * .25) }
    }
  }
  g.restore();
}
function drawCoin(o) {
  const p = proj(o.lane, o.z, o.y + Math.sin(S.t * 6 + o.z) * .08), u = laneW() * p.s, x = p.x, y = p.y, r = Math.max(2, u * .12);
  const sq = Math.abs(Math.cos(S.t * 4 + o.z * .5));
  g.strokeStyle = '#2f6a4f'; g.lineWidth = Math.max(1, r * .25); g.beginPath(); g.moveTo(x - r * .6 * sq, y - r * .6); g.quadraticCurveTo(x, y - r * 2.4, x + r * .2, y - r * 2.6); g.moveTo(x + r * .8 * sq, y - r * .6); g.quadraticCurveTo(x + r * .5, y - r * 2, x + r * .2, y - r * 2.6); g.stroke();
  g.fillStyle = '#e0133f'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(x + s * r * .75 * sq, y, r * Math.max(.35, sq), r, 0, 0, 7); g.fill() });
  g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(x - r * .9 * sq, y - r * .35, r * .22, 0, 7); g.fill();
}
function drawPower(o) {
  const p = proj(o.lane, o.z, o.y + Math.sin(S.t * 5) * .1), u = laneW() * p.s, r = Math.max(4, u * .22);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(p.x, p.y - r, r, 0, 7); g.fill();
  g.strokeStyle = '#5d93e6'; g.lineWidth = Math.max(1, r * .12); g.stroke();
  g.font = `${r * 1.2}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText({ magnet: '🧲', shield: '🫧', double: '✦' }[o.type], p.x, p.y - r); g.textBaseline = 'alphabetic';
}
function drawThief() {
  const p = proj(0, S.thiefZ), u = laneW() * p.s * .8, x = p.x + Math.sin(S.t * 2) * u * .4, y = p.y, step = Math.sin(S.t * 14);
  g.fillStyle = 'rgba(20,35,74,.2)'; g.beginPath(); g.ellipse(x, y, u * .3, u * .06, 0, 0, 7); g.fill();
  if (THIEF.img.complete && THIEF.img.naturalWidth) {   // the thief from his own running video
    const fw = THIEF.img.naturalWidth / THIEF.n, fh = THIEF.img.naturalHeight, h = u * 1.75, w = h * fw / fh;
    const k = Math.floor(((S.t * (S.mode === 'play' ? 1.6 * (S.boost || 1) : 1.2)) % 1) * THIEF.n) % THIEF.n;
    g.drawImage(THIEF.img, k * fw, 0, fw, fh, x - w / 2, y - h, w, h);
    return;
  }
  g.fillStyle = '#1b1820'; g.fillRect(x - u * .14, y - u * .55 + step * u * .05, u * .1, u * .55); g.fillRect(x + u * .04, y - u * .55 - step * u * .05, u * .1, u * .55);
  g.fillStyle = '#2b2733'; rr(x - u * .25, y - u * 1.15, u * .5, u * .65, u * .1); g.fill();
  g.beginPath(); g.arc(x, y - u * 1.25, u * .18, 0, 7); g.fill();
  // stolen pink bag swinging
  g.save(); g.translate(x + u * .32, y - u * .9); g.rotate(Math.sin(S.t * 7) * .3);
  g.fillStyle = '#f07aa8'; rr(-u * .14, 0, u * .28, u * .26, u * .04); g.fill(); g.strokeStyle = '#f07aa8'; g.lineWidth = Math.max(1, u * .04); g.beginPath(); g.arc(0, 0, u * .09, Math.PI, 0); g.stroke();
  g.fillStyle = '#fff'; g.font = `${Math.max(5, u * .16)}px sans-serif`; g.textAlign = 'center'; g.fillText('♡', 0, u * .19);
  g.restore();
}
function drawGirl() {
  const G = S.girl, p = proj(S.x, PZ, S.y), u = laneW() * p.s * .66, x = p.x, ground = proj(S.x, PZ).y;
  const sliding = S.slide > 0, inAir = S.y > .05, run = S.animT;
  // shadow
  g.fillStyle = 'rgba(20,35,74,.22)'; g.beginPath(); g.ellipse(x, ground, u * .32 * (1 - S.y * .15), u * .07, 0, 0, 7); g.fill();
  if (S.inv > 0 && Math.floor(S.t * 12) % 2) return;
  const sp = spriteOf(G);
  if (sp) {
    const fw = sp.img.naturalWidth / sp.n, fh = sp.img.naturalHeight, h = u * 1.8, w = h * fw / fh;
    const k = inAir ? sp.air : Math.floor((((run / (Math.PI * 2)) % 1) + 1) % 1 * sp.n) % sp.n;
    g.save(); g.translate(x, p.y);
    if (sliding) g.scale(1.15, .58);
    g.drawImage(sp.img, k * fw, 0, fw, fh, -w / 2, -h, w, h);
    if (S.shield) { g.strokeStyle = 'rgba(141,197,255,.9)'; g.fillStyle = 'rgba(200,230,255,.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -h * .48, w * .75, h * .55, 0, 0, 7); g.fill(); g.stroke() }
    g.restore(); return;
  }
  const bob = (inAir || sliding) ? 0 : Math.abs(Math.sin(run)) * u * .06;
  g.save(); g.translate(x, p.y - bob);
  if (sliding) g.scale(1.15, .58);
  const legA = inAir ? .75 : Math.sin(run), legB = inAir ? .35 : -Math.sin(run);
  const limb = (x1, y1, x2, y2, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke() };
  const legCol = (G.id === 'coco' || G.id === 'nia') ? G.skin : G.bottom;
  // legs, seen from behind: the stance leg is straight, the other knee lifts and the foot kicks up behind her
  const leg = (dx, p) => {
    const lift = Math.max(0, p), hipY = -u * .62;
    const kneeX = dx * (1 - lift * .2), kneeY = hipY + u * (.25 - lift * .05);
    const footX = dx * (1 - lift * .35), footY = hipY + u * (.5 - lift * .3);
    limb(dx, hipY, kneeX, kneeY, u * .13, legCol);
    limb(kneeX, kneeY, footX, footY, u * (.11 + lift * .02), G.id === 'coco' ? G.skin : legCol);
    g.fillStyle = G.shoes; rr(footX - u * .08, footY - u * .02, u * .16, u * (.11 + lift * .05), u * .05); g.fill();
    if (lift > .25) { g.fillStyle = 'rgba(255,255,255,.55)'; rr(footX - u * .06, footY + u * .02, u * .12, u * .05 * lift + u * .02, u * .03); g.fill() } // shoe sole showing
  };
  // draw the lifted leg first so the planted leg sits in front
  if (legA > legB) { leg(-u * .09, legA); leg(u * .09, legB) } else { leg(u * .09, legB); leg(-u * .09, legA) }
  // bottoms
  g.fillStyle = G.bottom;
  if (G.id === 'coco') { g.beginPath(); g.moveTo(-u * .2, -u * .86); g.lineTo(u * .2, -u * .86); g.lineTo(u * .27, -u * .58); g.lineTo(-u * .27, -u * .58); g.fill() }
  else { rr(-u * .18, -u * .88, u * .36, u * .34, u * .06); g.fill() }
  // torso
  g.fillStyle = G.top; rr(-u * .19, -u * 1.2, u * .38, u * .36, u * .08); g.fill();
  // arms
  // arms pump with bent elbows, opposite to the legs
  const arm = (side, q) => {
    const sx = side * u * .19, sy = -u * 1.14;
    const ex = side * u * (.27 + Math.max(0, -q) * .05), ey = sy + u * (.2 - Math.max(0, -q) * .07 + Math.max(0, q) * .02);
    const hx = side * u * (.2 - Math.max(0, q) * .1), hy = ey + u * (.1 - q * .14);
    limb(sx, sy, ex, ey, u * .09, G.skin); limb(ex, ey, hx, hy, u * .08, G.skin);
    g.fillStyle = G.skin; g.beginPath(); g.arc(hx, hy, u * .05, 0, 7); g.fill();
  };
  const armA = inAir ? -.8 : -legA, armB = inAir ? -.8 : -legB;
  arm(-1, armA); arm(1, armB);
  // head + hair (from behind)
  g.fillStyle = G.skin; g.beginPath(); g.arc(0, -u * 1.33, u * .16, 0, 7); g.fill();
  g.fillStyle = G.hair;
  if (G.style === 'curls') { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * u * .17, -u * 1.36 + Math.sin(a) * u * .17, u * .1, 0, 7); g.fill() } g.beginPath(); g.arc(0, -u * 1.35, u * .2, 0, 7); g.fill(); rr(-u * .22, -u * 1.36, u * .44, u * .42, u * .15); g.fill() }
  else {
    g.beginPath(); g.arc(0, -u * 1.36, u * .19, Math.PI, 0); g.fill();
    const sway = Math.sin(run * .5) * u * .03, len = G.style === 'waves' ? .55 : .5;
    g.beginPath(); g.moveTo(-u * .19, -u * 1.36); g.quadraticCurveTo(-u * .22 + sway, -u * (1.36 - len / 2), -u * .16 + sway, -u * (1.36 - len)); g.lineTo(u * .16 + sway, -u * (1.36 - len)); g.quadraticCurveTo(u * .22 + sway, -u * (1.36 - len / 2), u * .19, -u * 1.36); g.fill();
    g.strokeStyle = G.hairS; g.globalAlpha = .35; g.lineWidth = Math.max(1, u * .015); for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * u * .07, -u * 1.5); g.lineTo(i * u * .08 + sway, -u * (1.38 - len)); g.stroke() } g.globalAlpha = 1;
  }
  if (S.shield) { g.strokeStyle = 'rgba(141,197,255,.9)'; g.fillStyle = 'rgba(200,230,255,.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -u * .8, u * .5, u * .85, 0, 0, 7); g.fill(); g.stroke() }
  g.restore();
}
function drawSnow(L) {
  if (!L.snow) return;
  while (S.flakes.length < 70 * L.snow) S.flakes.push({ x: Math.random(), y: Math.random(), s: rnd(1, 3), v: rnd(.05, .15) });
  g.fillStyle = '#fff';
  S.flakes.forEach(f => { f.y += f.v * (1 / 60) * 3; f.x += Math.sin(S.t + f.s) * .0006; if (f.y > 1) { f.y = 0; f.x = Math.random() } g.globalAlpha = .8; g.beginPath(); g.arc(f.x * W, f.y * H, f.s, 0, 7); g.fill() });
  g.globalAlpha = 1;
}
function drawOverlayText() {
  if (S.banner > 0) {
    const a = Math.min(1, S.banner * 2, (2.4 - S.banner) * 4);
    g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(20,35,74,.55)'; g.fillRect(0, H * .2, W, H * .14);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `900 ${Math.min(34, W * .06)}px Georgia,serif`; g.fillText(S.bannerText, W / 2, H * .285);
    g.font = `700 ${Math.min(15, W * .032)}px Tahoma,sans-serif`; g.fillText('catch the thief!! 🛍', W / 2, H * .32); g.restore();
  }
  if (S.toast > 0) {
    g.save(); g.globalAlpha = Math.min(1, S.toast * 2); g.textAlign = 'center'; g.font = `900 ${Math.min(26, W * .05)}px Tahoma,sans-serif`;
    const tw = g.measureText(S.toastText).width + 30, ty = H * .13, th = Math.min(46, W * .085);
    g.fillStyle = S.toastText.includes('RECORD') ? 'rgba(240,122,168,.38)' : 'rgba(43,86,166,.28)'; rr(W / 2 - tw / 2, ty, tw, th, 20); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; g.stroke();
    g.shadowColor = 'rgba(20,40,90,.85)'; g.shadowBlur = 6; g.fillStyle = '#fff'; g.fillText(S.toastText, W / 2, ty + Math.min(32, W * .06)); g.restore();
  }
}
function render() {
  const L = LEVELS[S.lvl];
  g.save(); if (shake > 0) g.translate(rnd(-5, 5), rnd(-4, 4));
  drawSky(L); drawGround(L);
  const items = [...S.side.map(o => ({ z: o.z, f: () => drawSide(o, L) })), ...S.objs.map(o => ({ z: o.z, f: () => o.kind === 'obs' ? drawObs(o, L) : o.kind === 'coin' ? drawCoin(o) : drawPower(o) })), { z: S.thiefZ, f: drawThief }, { z: PZ - .01, f: drawGirl }];
  items.sort((a, b) => b.z - a.z).forEach(i => i.f());
  drawSnow(L);
  if (S.mode === 'play' && S.boost > 1.2) { g.save(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const a = (i * 2.4 + S.t * 7) % 6.28, r1 = W * (.25 + ((S.t * 3 + i * .37) % 1) * .3); g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * r1, HY() + Math.sin(a) * r1 * .6); g.lineTo(W / 2 + Math.cos(a) * (r1 + W * .22), HY() + Math.sin(a) * (r1 + W * .22) * .6); g.stroke() } g.restore() }
  if (L.night) { g.fillStyle = 'rgba(20,20,60,.12)'; g.fillRect(0, 0, W, H) }
  drawOverlayText();
  g.restore();
}
function updateHUD() {
  $('hScore').textContent = Math.round(S.score).toLocaleString();
  $('hCoins').textContent = S.coins;
  $('hLevel').textContent = `LV ${S.stage + 1} · ${LEVELS[S.lvl].n}`;
  $('hLives').textContent = '♥'.repeat(Math.max(0, S.lives)) + '♡'.repeat(Math.max(0, 3 - S.lives));
  $('hProg').style.width = Math.min(100, S.levelDist / levelLen(S.stage) * 100) + '%';
  $('hPower').textContent = [S.magnet > 0 ? '🧲' : '', S.shield ? '🫧' : '', S.double > 0 ? '✦x2' : ''].join(' ');
}

/* ---------- loop ---------- */
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (S.mode === 'play') update(dt);
  else if (S.mode === 'menu') { S.t += dt; S.animT += dt * 15; S.dist += dt * 6; S.side.forEach(o => o.z -= dt * 6); S.side = S.side.filter(o => o.z > -4); S.nextSide -= dt * 6; if (S.nextSide <= 0) { spawnSide(FAR); S.nextSide = 6 } }
  render();
  requestAnimationFrame(frame);
}

/* ---------- screens ---------- */
function showScreen(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('hidden', s.id !== id)) }
function hideScreens() { document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden')) }
function playerName() { return ($('pName').value.trim() || 'anonymous').slice(0, 20) }
try { $('pName').value = localStorage.getItem('tscNick') || '' } catch (_) {}
$('girlPick').innerHTML = GIRLS.map(gl => `<button class="gp${gl === S.girl ? ' on' : ''}" data-g="${gl.id}"><img src="girl-${gl.id}.png" alt=""><b>${gl.name}</b></button>`).join('');
$('girlPick').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; S.girl = GIRLS.find(x => x.id === b.dataset.g); loadVoices(S.girl.id + '-'); document.querySelectorAll('.gp').forEach(x => x.classList.toggle('on', x === b)); blip(1000, .05) };
$('playBtn').onclick = () => {
  if (!$('pName').value.trim()) { $('pName').focus(); $('nameNote').textContent = 'type your name first so you can be on the leaderboard ♡'; return }
  try { localStorage.setItem('tscNick', playerName()) } catch (_) {}
  phoneCall();
};
$('againBtn').onclick = () => phoneCall();
$('menuBtn').onclick = () => { S.mode = 'menu'; showScreen('scStart'); loadBoard() };

/* ---------- leaderboard ---------- */
const GIRL_ICON = { coco: '🎀', mei: '🖤', yara: '🌸', nia: '💜' };
async function loadBoard() {
  const boxes = document.querySelectorAll('.board');
  boxes.forEach(b => b.innerHTML = '<li class="muted">loading the leaderboard...</li>');
  try {
    const rows = await CherryDB.get('runner_scores', 'select=name,score,level,girl,created_at&order=score.desc&limit=10');
    S.record = rows[0] ? rows[0].score : 0; S.recordName = rows[0] ? rows[0].name : '';
    $('recordLine').textContent = rows[0] ? `🏆 record: ${rows[0].name} · ${rows[0].score.toLocaleString()}` : '🏆 no record yet: be the first!';
    $('hRecord').textContent = rows[0] ? `record ${rows[0].score.toLocaleString()}` : '';
    boxes.forEach(b => {
      b.innerHTML = '';
      if (!rows.length) b.innerHTML = '<li class="muted">no scores yet... be the first! ✦</li>';
      rows.forEach((r, i) => { const li = document.createElement('li'); const medal = ['🥇', '🥈', '🥉'][i] || `${i + 1}.`; const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = `${medal} ${r.name} ${GIRL_ICON[r.girl] || ''}`; const sc2 = document.createElement('span'); sc2.className = 'sc'; sc2.textContent = `${Number(r.score).toLocaleString()} · lv ${r.level}`; li.append(nm, sc2); b.appendChild(li) });
    });
  } catch (e) { console.warn('leaderboard', e); boxes.forEach(b => b.innerHTML = '<li class="muted">the leaderboard is taking a nap ❄</li>'); $('recordLine').textContent = '' }
}

/* ---------- start ---------- */
loadVoices(S.girl.id + '-');
resize(); for (let z = 0; z < FAR; z += 6) spawnSide(z);
GameSound.init('run');
loadBoard();
requestAnimationFrame(frame);
window.__run = { S, LEVELS, startLevel, finish, levelDone, speedAt, VOICE };
})();
