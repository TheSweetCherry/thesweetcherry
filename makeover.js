/* =========================================================
   GET READY WITH ME — makeover story game
   ========================================================= */
(() => {
const { hex, toHex, mix, HAIR_COLORS, hc, HIGHLIGHTS, HAIR_STYLES, HAIR_BLING, BANGS, hairParts, coatPanels, WEAR, NS, tL, tR, legO, legI, armO, armI, A_CX, span, mir, r1, smooth, P, L, bothSleeves, sleeve, bodice, pants, skirtPts, legPiece, footPts, DEFS, fuzzyEdge } = window.DollKit;
const $ = id => document.getElementById(id);
let uid = 0;



/* ---------- makeup ---------- */
const SHADOWS = [{ id: 'none', c: '', n: 'none' }, { id: 'pink', c: '#f585b6', n: 'pink shimmer' }, { id: 'peach', c: '#f2b088', n: 'peach' }, { id: 'icy', c: '#9cc8f4', n: 'icy blue' }, { id: 'purple', c: '#a77cf0', n: 'purple' }, { id: 'smoky', c: '#4b4350', n: 'smoky' }, { id: 'gold', c: '#e3b54f', n: 'gold' }, { id: 'green', c: '#7fcf8f', n: 'mint' }];
const BLUSH = [{ id: 'none', c: '', n: 'none' }, { id: 'pink', c: '#ff6f9a', n: 'pink' }, { id: 'peach', c: '#ff9a6b', n: 'peach' }, { id: 'berry', c: '#c2306a', n: 'berry' }];
const LIPS = [{ id: 'nude', c: '#c98a7a', n: 'nude' }, { id: 'pink', c: '#f07aa8', n: 'bubblegum' }, { id: 'baby', c: '#f7b6cf', n: 'baby pink' }, { id: 'red', c: '#c4173f', n: 'cherry red' }, { id: 'berry', c: '#7d1d43', n: 'berry' }, { id: 'brown', c: '#8a4b3a', n: 'brown liner' }, { id: 'frost', c: '#f1dbe6', n: 'frosted' }, { id: 'black', c: '#3a1726', n: 'black cherry' }];
const GEMS = [{ id: 'none', n: 'none' }, { id: 'stars', n: 'stars ✦' }, { id: 'rhine', n: 'rhinestones' }, { id: 'heart', n: 'heart' }, { id: 'glitter', n: 'glitter freckles' }];
const LOOKS = [
  { id: 'bare', n: 'no makeup', icon: '🫧', m: { shadow: 'none', liner: 'none', lashes: 'natural', blush: 'none', lips: 'nude', gloss: false, gems: 'none' } },
  { id: 'natural', n: 'natural glow', icon: '🌸', m: { shadow: 'peach', liner: 'thin', lashes: 'natural', blush: 'peach', lips: 'baby', gloss: true, gems: 'none' } },
  { id: 'pop', n: 'pop princess', icon: '💖', m: { shadow: 'pink', liner: 'winged', lashes: 'glam', blush: 'pink', lips: 'pink', gloss: true, gems: 'stars' } },
  { id: 'bold', n: 'bold glam', icon: '💋', m: { shadow: 'smoky', liner: 'winged', lashes: 'glam', blush: 'berry', lips: 'red', gloss: false, gems: 'none' } },
  { id: 'icy', n: 'icy Y2K', icon: '❄', m: { shadow: 'icy', liner: 'thin', lashes: 'glam', blush: 'pink', lips: 'frost', gloss: true, gems: 'rhine' } },
  { id: 'goth', n: 'goth girl', icon: '🖤', m: { shadow: 'purple', liner: 'winged', lashes: 'glam', blush: 'none', lips: 'black', gloss: false, gems: 'none' } },
];
const lookOf = m => (LOOKS.find(l => JSON.stringify(l.m) === JSON.stringify(m)) || {}).id;

/* ---------- outfits ---------- */
const ITEMS = [
  // tops
  { id: 'butterfly', cat: 'tops', n: 'butterfly halter', col: ['pink'], sty: ['girly', 'glam'], draw: () => `<path d="M150 252C132 252 112 244 108 222C104 200 120 190 134 200C140 186 146 178 150 168C154 178 160 186 166 200C180 190 196 200 192 222C188 244 168 252 150 252Z" fill="#f585b6" stroke="#b13c75" stroke-width="1.8"/><path d="M150 170V252M128 214q10 6 18 0M154 214q8 6 18 0" stroke="#b13c75" stroke-width="1.2" fill="none"/>` + L([[150, 170], [143, 150]], '#b13c75', 1.6) + L([[150, 170], [157, 150]], '#b13c75', 1.6) + `<circle cx="150" cy="212" r="3" fill="#fff"/>` },
  { id: 'babytee', cat: 'tops', n: '"angel" baby tee', col: ['white', 'pink'], sty: ['girly', 'casual'], draw: () => bothSleeves(172, 212, 2.5, '#fff', '#c9b9c8', '#f7b6cf') + P(bodice({ neck: 'crew', hem: 266, p: 2 }), '#fff', '#c9b9c8') + `<text x="150" y="230" text-anchor="middle" font-size="13" font-weight="900" font-family="Georgia" font-style="italic" fill="#f0609e">angel</text><text x="150" y="246" text-anchor="middle" font-size="10" fill="#f0609e">✦ ♡ ✦</text>` },
  { id: 'tube', cat: 'tops', n: 'lavender tube top', col: ['purple'], sty: ['glam', 'girly'], draw: () => P(bodice({ neck: 'tube', hem: 252, p: 1.5 }), '#c4a6ee', '#7b5bb3') + L([[tL(204, 1), 204], [tR(204, 1), 204]], '#e7dbff', 2, 'opacity=".8"') },
  { id: 'hoodie', cat: 'tops', n: 'velour zip hoodie', col: ['pink'], sty: ['sporty', 'casual'], draw: () => bothSleeves(172, 370, 4, '#f59cc8', '#b54c78', '#e37cb2') + P(bodice({ neck: 'v', hem: 278, p: 4 }), '#f59cc8', '#b54c78') + P([[tL(270, 5), 268, 1], [tR(270, 5), 268, 1], [tR(280, 5), 280, 1], [tL(280, 5), 280, 1]], '#e37cb2', '#b54c78') + L([[150, 206], [150, 278]], '#fff', 1.6, 'stroke-dasharray="2 2"') + `<circle cx="150" cy="206" r="2.5" fill="#d9d9e0"/><text x="132" y="236" font-size="7" font-style="italic" font-weight="900" fill="#fff">cutie</text>` },
  { id: 'mesh', cat: 'tops', n: 'black mesh top', col: ['black'], sty: ['edgy', 'street'], draw: () => bothSleeves(172, 372, 2, 'rgba(30,26,36,.55)', '#000') + P(bodice({ neck: 'scoop', hem: 286, p: 2 }), 'rgba(30,26,36,.55)', '#000') + P(bodice({ neck: 'strap', hem: 270, p: 2.5 }), '#1c1820', '#000') + L([[138, 193], [134, 172]], '#000', 2) + L([[162, 193], [166, 172]], '#000', 2) },
  { id: 'corset', cat: 'tops', n: 'baby blue satin corset', col: ['icy'], sty: ['glam', 'girly'], draw: () => L([[138, 193], [133, 172]], '#6f93bd', 1.6) + L([[162, 193], [167, 172]], '#6f93bd', 1.6) + P(bodice({ neck: 'strap', hem: 276, p: 1.5, hemCurve: 8 }), '#bcd8f7', '#6f93bd') + [206, 220, 234, 248, 262].map(y => L([[146, y], [154, y + 7]], '#fff', 1.2) + L([[154, y], [146, y + 7]], '#fff', 1.2)).join('') + L([[130, 200], [132, 276]], '#6f93bd', 1) + L([[170, 200], [168, 276]], '#6f93bd', 1) },
  { id: 'lacecami', cat: 'tops', n: 'white lace cami', col: ['white'], sty: ['girly', 'casual'], draw: () => L([[138, 193], [133, 172]], '#d8cfd8', 1.4) + L([[162, 193], [167, 172]], '#d8cfd8', 1.4) + P(bodice({ neck: 'strap', hem: 276, p: 2, hemCurve: 4 }), '#fffafc', '#cfc3cf') + span(tL(198, 2), tR(198, 2), 6).map(x => `<circle cx="${r1(x)}" cy="199" r="3" fill="none" stroke="#e3a7c3" stroke-width="1"/>`).join('') + span(tL(272, 2), tR(272, 2), 6).map(x => `<circle cx="${r1(x)}" cy="276" r="3" fill="none" stroke="#e3a7c3" stroke-width="1"/>`).join('') },
  { id: 'jersey', cat: 'tops', n: 'cropped sports jersey', col: ['green', 'white'], sty: ['sporty', 'street'], draw: () => bothSleeves(172, 218, 4, '#2f9e5f', '#16613a', '#fff') + P(bodice({ neck: 'v', hem: 262, p: 4 }), '#2f9e5f', '#16613a') + `<text x="150" y="246" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" stroke="#16613a" stroke-width=".8">02</text>` },
  // bottoms
  { id: 'flares', cat: 'bottoms', n: 'low-rise flares', col: ['denim'], sty: ['casual', 'street'], draw: c => P(pants({ waist: 300, hem: 662, p: 2.5, flare: 15, bootTop: c.bootTop }), 'url(#pDenimL)', '#4c6a96') + L([[tL(305, 2), 305], [150, 309], [tR(305, 2), 305]], '#f2c26b', 1, 'stroke-dasharray="3 2"') + `<text x="128" y="560" font-size="9" fill="#f7b6cf">♡</text>` },
  { id: 'cargo', cat: 'bottoms', n: 'olive cargos', col: ['green'], sty: ['street', 'sporty'], draw: c => P(pants({ waist: 296, hem: 660, p: 5, flare: 6, bootTop: c.bootTop }), '#7a8150', '#4b5030') + P([[112, 420, 1], [130, 420, 1], [130, 452, 1], [112, 452, 1]], '#6c7246', '#4b5030') + P([[188, 420, 1], [170, 420, 1], [170, 452, 1], [188, 452, 1]], '#6c7246', '#4b5030') + L([[tL(302, 5), 302], [tR(302, 5), 302]], '#2b2a22', 3) },
  { id: 'pleated', cat: 'bottoms', n: 'pink plaid mini', col: ['pink'], sty: ['girly'], draw: () => P(skirtPts({ waist: 288, hem: 378, flare: 20 }), 'url(#pPinkPlaid)', '#b54c78') + [-34, -20, -7, 7, 20, 34].map(o => L([[150 + o * .7, 304], [150 + o * 1.18, 378]], '#b54c78', 1)).join('') },
  { id: 'denimmini', cat: 'bottoms', n: 'denim mini', col: ['denim'], sty: ['casual'], draw: () => P(skirtPts({ waist: 298, hem: 366, flare: 8, curve: 2 }), 'url(#pDenimL)', '#4c6a96') + L([[150, 306], [150, 366]], '#4c6a96', 1.2) + L([[tL(306, 3), 306], [tR(306, 3), 306]], '#f2c26b', 1, 'stroke-dasharray="3 2"') },
  { id: 'trackpants', cat: 'bottoms', n: 'lilac track pants', col: ['purple'], sty: ['sporty', 'casual'], draw: c => P(pants({ waist: 300, hem: 656, p: 4, flare: 9, bootTop: c.bootTop }), '#c4a6ee', '#7b5bb3') + L([[tL(345, 4) + 1, 340], [legO(500, 4) + 1, 500], [legO(640, 4) + 4, 640]], '#fff', 2.4) + L([[tR(345, 4) - 1, 340], [300 - legO(500, 4) - 1, 500], [300 - legO(640, 4) - 4, 640]], '#fff', 2.4) },
  { id: 'silvermini', cat: 'bottoms', n: 'metallic mini', col: ['icy'], sty: ['glam'], draw: () => P(skirtPts({ waist: 292, hem: 364, flare: 6, curve: 1 }), 'url(#pSilver)', '#6f88a8') + L([[136, 300], [134, 360]], '#fff', 2, 'opacity=".7"') },
  // dresses
  { id: 'slip', cat: 'dresses', n: 'lilac satin slip', col: ['purple'], sty: ['glam', 'girly'], draw: () => L([[138, 192], [133, 172]], '#7b5bb3', 1.6) + L([[162, 192], [167, 172]], '#7b5bb3', 1.6) + P(bodice({ neck: 'strap', hem: 412, p: 2, flare: 12, hemCurve: 4 }), '#c9b0f2', '#7b5bb3') + L([[134, 300], [128, 400]], '#fff', 2, 'opacity=".5"') + span(tL(196, 2), tR(196, 2), 5).map(x => `<circle cx="${r1(x)}" cy="197" r="2.2" fill="none" stroke="#fff" stroke-width=".9"/>`).join('') },
  { id: 'babydoll', cat: 'dresses', n: 'pink babydoll', col: ['pink'], sty: ['girly'], draw: () => P(bodice({ neck: 'strap', hem: 360, p: 2, flare: 34, hemCurve: 6 }).map(([x, y, c]) => [x, y, c]), '#f7b6cf', '#c04e80') + L([[138, 193], [133, 172]], '#c04e80', 1.6) + L([[162, 193], [167, 172]], '#c04e80', 1.6) + L([[tL(232, 2), 232], [tR(232, 2), 232]], '#c04e80', 2) + P([[150, 232], [138, 224], [138, 240, 1]], '#f07aa8', '#c04e80') + P([[150, 232], [162, 224], [162, 240, 1]], '#f07aa8', '#c04e80') },
  { id: 'tubedress', cat: 'dresses', n: 'black tube dress', col: ['black'], sty: ['edgy', 'glam'], draw: () => P(bodice({ neck: 'tube', hem: 366, p: 1.5, flare: 5, hemCurve: 2 }), '#1c181f', '#000') + L([[tL(290, 3), 288], [150, 296], [tR(290, 3), 288]], '#d9d9e0', 2, 'stroke-dasharray="4 2"') },
  { id: 'denimdress', cat: 'dresses', n: 'denim halter dress', col: ['denim'], sty: ['casual', 'street'], draw: () => P(bodice({ neck: 'halter', hem: 380, p: 2, flare: 10, hemCurve: 2 }), 'url(#pDenim)', '#2f4d77') + L([[150, 200], [150, 380]], '#f2c26b', 1, 'stroke-dasharray="3 2"') },
  // shoes
  { id: 'flipflops', cat: 'shoes', n: 'platform flip flops', col: ['pink'], sty: ['casual', 'girly'], draw: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return P(m([[121, 672, 1], [149, 670, 1], [149, 684, 1], [121, 686, 1]]), '#f7b6cf', '#c04e80') + L(m([[124, 672], [137, 652], [148, 670]]), '#f07aa8', 2.6) }).join('') },
  { id: 'chunky', cat: 'shoes', n: 'chunky white sneakers', col: ['white'], sty: ['sporty', 'street'], draw: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return P(m([[118, 668, 1], [152, 666, 1], [152, 686, 1], [118, 688, 1]]), '#eef0f6', '#8a90a6') + P(footPts(s, 5).map(([x, y]) => [x, Math.max(y, 628)]), '#fff', '#8a90a6') + L(m([[131, 646], [143, 644]]), '#8ab8f0', 1.8) + L(m([[130, 654], [144, 652]]), '#8ab8f0', 1.8) }).join('') },
  { id: 'kneeboots', cat: 'shoes', n: 'black knee boots', col: ['black'], sty: ['edgy', 'glam'], bootTop: 470, draw: () => ['L', 'R'].map(s => { const h = s === 'L' ? [[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]] : mir([[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]]); return P(h, '#111', '#000') + P(legPiece(s, 470, 2.5), '#1c181f', '#000') }).join('') },
  { id: 'maryjanes', cat: 'shoes', n: 'platform mary janes', col: ['black', 'white'], sty: ['girly', 'edgy'], bootTop: 560, draw: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return P(legPiece(s, 560, 1.2), '#fff', '#c9c2c9') + P(m([[119, 670, 1], [150, 668, 1], [150, 688, 1], [119, 690, 1]]), '#1c181f', '#000') + P(footPts(s, 3.5).map(([x, y]) => [x, Math.max(y, 650)]), '#1c181f', '#000') + L(m([[129, 646], [146, 644]]), '#1c181f', 3) }).join('') },
  { id: 'moonboots', cat: 'shoes', n: 'fluffy pink boots', col: ['pink'], sty: ['girly', 'sporty'], bootTop: 560, draw: () => ['L', 'R'].map(s => P(legPiece(s, 560, 9), '#f7b6cf', '#c04e80')).join('') + fuzzyEdge(span(legO(560, 11), legI(560, 11), 6).map(x => [x, 560]), 6, '#fff0f6', '#f07aa8') + fuzzyEdge(span(300 - legI(560, 11), 300 - legO(560, 11), 6).map(x => [x, 560]), 6, '#fff0f6', '#f07aa8') },
  { id: 'silverheels', cat: 'shoes', n: 'silver strappy heels', col: ['icy'], sty: ['glam'], draw: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return P(m([[138, 668], [140, 692, 1], [143, 692, 1], [144, 666]]), '#c9d6e6', '#6f88a8') + P(m([[126, 664], [131, 662], [139, 670], [140, 677, 1], [125, 678, 1], [123, 672]]), '#dfe8f3', '#6f88a8') + L(m([[130, 641], [145, 641]]), '#c9d6e6', 2.4) + L(m([[127, 664], [145, 650]]), '#c9d6e6', 2.2) }).join('') },
  // accessories
  { id: 'shades', cat: 'acc', slot: 'eyes', layer: 'face', n: 'tinted shades', col: ['pink'], sty: ['glam', 'street'], draw: () => `<rect x="118" y="86" width="29" height="17" rx="8" fill="#ff7fb0" fill-opacity=".5" stroke="#c4517f" stroke-width="2"/><rect x="153" y="86" width="29" height="17" rx="8" fill="#ff7fb0" fill-opacity=".5" stroke="#c4517f" stroke-width="2"/><path d="M147 92h6M118 92l-4-2M182 92l4-2" stroke="#c4517f" stroke-width="2"/>` },
  { id: 'choker', cat: 'acc', slot: 'neck', n: 'velvet heart choker', col: ['black'], sty: ['edgy', 'girly'], draw: () => L([[141, 150], [150, 154], [159, 150]], '#1c181f', 4) + `<path d="M150 166l-5-5a3 3 0 0 1 5-4 3 3 0 0 1 5 4z" fill="#f07aa8" stroke="#c9c2c9"/>` },
  { id: 'namechain', cat: 'acc', slot: 'neck', n: 'gold name necklace', col: ['gold'], sty: ['glam', 'street'], draw: () => L([[140, 164], [144, 186], [150, 192], [156, 186], [160, 164]], '#d9aa46', 1.2) + `<text x="150" y="200" text-anchor="middle" font-size="9" font-style="italic" font-weight="900" fill="#d9aa46">♡babe</text>` },
  { id: 'hoops', cat: 'acc', slot: 'ears', layer: 'head', n: 'big hoops', col: ['gold'], sty: ['glam', 'street'], draw: () => `<circle cx="114" cy="120" r="11" fill="none" stroke="#e0b453" stroke-width="2.4"/><circle cx="186" cy="120" r="11" fill="none" stroke="#e0b453" stroke-width="2.4"/>` },
  { id: 'baguette', cat: 'acc', slot: 'bag', layer: 'bag', n: 'mini baguette bag', col: ['pink'], sty: ['girly', 'glam'], draw: () => L([[200, 398], [212, 380], [228, 396]], '#c4517f', 2.6) + P([[192, 396, 1], [240, 396, 1], [238, 422, 1], [194, 422, 1]], '#f59cc0', '#b54c78') + `<text x="216" y="416" text-anchor="middle" font-size="9" fill="#fff">✦</text>` },
  { id: 'denimbag', cat: 'acc', slot: 'bag', layer: 'bag', n: 'denim shoulder bag', col: ['denim'], sty: ['casual', 'street'], draw: () => L([[194, 176], [214, 260], [222, 330]], '#2f4d77', 3) + P([[200, 330, 1], [246, 330, 1], [248, 372, 1], [198, 372, 1]], 'url(#pDenim)', '#2f4d77') + `<circle cx="223" cy="350" r="5" fill="#f2c26b"/>` },
  { id: 'chainbelt', cat: 'acc', slot: 'waist', n: 'chain belt', col: ['icy'], sty: ['glam', 'edgy'], draw: () => L([[tL(304, 4), 302], [150, 312], [tR(304, 4), 302]], '#d9dee8', 2.4, 'stroke-dasharray="4 2"') + L([[156, 311], [160, 330]], '#d9dee8', 2, 'stroke-dasharray="4 2"') },
  { id: 'jelly', cat: 'acc', slot: 'wrist', n: 'jelly bracelets', col: ['pink', 'purple'], sty: ['girly', 'casual'], draw: () => ['#ff7fb6', '#a77cf0', '#7fcf8f', '#6fa8ff'].map((c, i) => `<ellipse cx="${A_CX(362 + i * 4)}" cy="${362 + i * 4}" rx="8" ry="2.5" fill="none" stroke="${c}" stroke-width="2"/><ellipse cx="${300 - A_CX(362 + i * 4)}" cy="${362 + i * 4}" rx="8" ry="2.5" fill="none" stroke="${c}" stroke-width="2"/>`).join('') },
  // new tops
  { id: 'sequintop', cat: 'tops', n: 'silver sequin top', col: ['icy'], sty: ['glam'], tags: ['sparkle'], draw: WEAR.sequintop },
  { id: 'velvetcorset', cat: 'tops', n: 'red velvet corset', col: ['red'], sty: ['glam', 'girly'], tags: ['festive'], draw: WEAR.velvetcorset },
  { id: 'fuzzycrop', cat: 'tops', n: 'fuzzy pink crop sweater', col: ['pink'], sty: ['girly', 'casual'], tags: ['cozy', 'warm', 'fur'], draw: WEAR.fuzzycrop },
  { id: 'fairisle', cat: 'tops', n: 'snowflake sweater', col: ['icy', 'white'], sty: ['casual'], tags: ['cozy', 'warm'], draw: WEAR.fairisle },
  // new bottoms
  { id: 'leomini', cat: 'bottoms', n: 'leopard mini skirt', col: ['neutral'], sty: ['glam', 'edgy'], tags: ['leopard'], draw: WEAR.leomini },
  { id: 'leatherflares', cat: 'bottoms', n: 'black leather flares', col: ['black'], sty: ['edgy', 'glam'], tags: [], draw: WEAR.leatherflares },
  { id: 'skater', cat: 'bottoms', n: 'white skater skirt', col: ['white'], sty: ['sporty', 'girly'], tags: ['skate'], draw: WEAR.skater },
  // new dresses
  { id: 'santadress', cat: 'dresses', n: 'red velvet fur-trim dress', col: ['red', 'white'], sty: ['glam', 'girly'], tags: ['fur', 'festive'], draw: WEAR.santadress },
  { id: 'goldmini', cat: 'dresses', n: 'gold sequin mini', col: ['gold'], sty: ['glam'], tags: ['sparkle', 'festive'], draw: WEAR.goldmini },
  { id: 'knitdress', cat: 'dresses', n: 'cream sweater dress', col: ['neutral'], sty: ['casual', 'girly'], tags: ['cozy', 'warm'], draw: WEAR.knitdress },
  // coats & fur
  { id: 'furcoat', cat: 'outer', n: 'white faux fur coat', col: ['white'], sty: ['glam'], tags: ['fur', 'warm'], draw: WEAR.furcoat },
  { id: 'leojacket', cat: 'outer', n: 'leopard fur jacket', col: ['neutral'], sty: ['glam', 'edgy'], tags: ['leopard', 'fur', 'warm'], draw: WEAR.leojacket },
  { id: 'furshrug', cat: 'outer', n: 'pink fur shrug', col: ['pink'], sty: ['girly', 'glam'], tags: ['fur'], draw: WEAR.furshrug },
  { id: 'lilacpuffer', cat: 'outer', n: 'lilac cropped puffer', col: ['purple'], sty: ['sporty', 'casual'], tags: ['warm', 'skate'], draw: WEAR.lilacpuffer },
  { id: 'moto', cat: 'outer', n: 'black moto jacket', col: ['black'], sty: ['edgy', 'street'], tags: [], draw: () => { const [a, b] = coatPanels({ hem: 292, p: 5, gap: 10, flare: 0 }); return bothSleeves(170, 368, 4, '#221d25', '#000') + P(a, '#221d25', '#000') + P(b, '#221d25', '#000') + P([[140, 166], [122, 176], [132, 214], [140, 232, 1]], '#2e2833', '#000') + P([[160, 166], [178, 176], [168, 214], [160, 232, 1]], '#2e2833', '#000') + L([[168, 230], [178, 288]], '#c9c9d1', 1.6) } },
  { id: 'camelfur', cat: 'outer', n: 'camel coat + fur collar', col: ['neutral'], sty: ['glam'], tags: ['fur', 'warm'], draw: WEAR.camelfur },
  // new shoes
  { id: 'furboots', cat: 'shoes', n: 'fluffy white boots', col: ['white'], sty: ['girly', 'casual'], tags: ['fur', 'warm', 'skate'], bootTop: 556, draw: WEAR.furboots },
  { id: 'leoboots', cat: 'shoes', n: 'leopard heeled boots', col: ['neutral'], sty: ['glam', 'edgy'], tags: ['leopard'], bootTop: 486, draw: WEAR.leoboots },
  { id: 'skates', cat: 'shoes', n: 'white ice skates', col: ['white'], sty: ['sporty', 'girly'], tags: ['skate'], bootTop: 596, draw: WEAR.skates },
  // new accessories
  { id: 'furhat', cat: 'acc', slot: 'hat', layer: 'head', n: 'white fur hat', col: ['white'], sty: ['glam'], tags: ['fur', 'warm'], draw: WEAR.furhat },
  { id: 'earmuffs', cat: 'acc', slot: 'hat', layer: 'head', n: 'fluffy earmuffs', col: ['pink'], sty: ['girly'], tags: ['fur', 'warm', 'skate'], draw: WEAR.earmuffs },
  { id: 'beanie', cat: 'acc', slot: 'hat', layer: 'head', n: 'icy pom beanie', col: ['icy'], sty: ['casual', 'sporty'], tags: ['cozy', 'warm', 'skate'], draw: WEAR.beanie },
  { id: 'stole', cat: 'acc', slot: 'neck', n: 'faux fur stole', col: ['white'], sty: ['glam'], tags: ['fur'], draw: WEAR.stole },
  { id: 'leobag', cat: 'acc', slot: 'bag', layer: 'bag', n: 'leopard handbag', col: ['neutral'], sty: ['glam'], tags: ['leopard'], draw: WEAR.leobag },
];
const IT = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const EXTRA_DEFS = `<pattern id="pPinkPlaid" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#f7a8c8"/><rect x="0" y="8" width="22" height="6" fill="#e070a2" opacity=".6"/><rect x="8" y="0" width="6" height="22" fill="#e070a2" opacity=".6"/><rect x="0" y="10.5" width="22" height="1" fill="#fff"/><rect x="10.5" y="0" width="1" height="22" fill="#fff"/></pattern>`;

/* ---------- the girls (original characters) ---------- */
const GIRLS = [
  { id: 'coco', name: 'Cherry', vibe: 'pink princess', skin: { c: '#fde4d3', s: '#d9a58f' }, eyes: '#4c86c6', shape: 'round', likes: { col: ['pink', 'white', 'icy'], sty: ['girly', 'glam'] },
    look: { hair: 'straight', color: 'platinum', hl: 'none', bling: 'none', makeup: 'pop', top: 'babytee', bottom: 'pleated', shoes: 'moonboots', acc: { bag: 'baguette', wrist: 'jelly' } } },
  { id: 'mei', name: 'Yaz', vibe: 'cool + edgy', skin: { c: '#f5dcc2', s: '#cf9f7f' }, eyes: '#3a2416', shape: 'almond', likes: { col: ['black', 'purple', 'icy'], sty: ['edgy', 'street'] },
    look: { hair: 'straight', bangs: 'blunt', color: 'black', hl: 'none', bling: 'none', makeup: 'bold', top: 'mesh', bottom: 'cargo', shoes: 'kneeboots', acc: { neck: 'choker', eyes: 'shades' } } },
  { id: 'yara', name: 'Yara', vibe: 'boho sweetheart', skin: { c: '#d39a6a', s: '#a46c43' }, eyes: '#9a6a2e', shape: 'round', likes: { col: ['denim', 'white', 'pink'], sty: ['casual', 'girly'] },
    look: { hair: 'waves', color: 'caramel', hl: 'none', bling: 'none', makeup: 'natural', top: 'lacecami', bottom: 'flares', shoes: 'flipflops', acc: { ears: 'hoops' } } },
  { id: 'nia', name: 'Flo', vibe: 'glam diva', skin: { c: '#8e5a39', s: '#633a22' }, eyes: '#4a2a14', shape: 'round', likes: { col: ['purple', 'gold', 'green'], sty: ['sporty', 'glam', 'street'] },
    look: { hair: 'curls', color: 'darkbrown', hl: 'none', bling: 'none', makeup: 'icy', top: 'tube', bottom: 'trackpants', shoes: 'chunky', acc: { ears: 'hoops', neck: 'namechain' } } },
];
const makeupOf = id => ({ ...LOOKS.find(l => l.id === id).m });
function stateFromLook(g) { const l = g.look; return { girl: g.id, hair: l.hair, bangs: l.bangs || 'none', color: l.color, hl: l.hl, bling: l.bling, makeup: makeupOf(l.makeup), top: l.top || null, bottom: l.bottom || null, outer: l.outer || null, dress: l.dress || null, shoes: l.shoes || null, acc: { ...l.acc } } }
function freshState(g) { return { girl: g.id, hair: g.look.hair, bangs: g.look.bangs || 'none', color: g.look.color, hl: 'none', bling: 'none', makeup: makeupOf('bare'), top: null, bottom: null, dress: null, outer: null, shoes: null, acc: {} } }

/* ---------- drawing ---------- */
const girlOf = st => GIRLS.find(g => g.id === st.girl);
function bodyBase(k, st) {
  const coverTop = st && (st.top || st.dress), coverBottom = st && (st.bottom || st.dress);
  const left = [...span(160, 188, 4).map(y => [tL(y), y]), ...span(196, 345, 10).map(y => [tL(y), y]), ...span(355, 636, 14).map(y => [legO(y), y]), [legO(642), 642, 1], [legI(642), 642, 1], ...span(636, 356, 14).map(y => [legI(y), y]), [150, 352, 1]];
  const torso = [...left, ...mir(left.slice(0, -1)).reverse()];
  const arm = side => { let p = [...span(168, 414, 12).map(y => [armO(y), y]), [A_CX(418), 419], ...span(414, 196, 12).map(y => [armI(y), y])]; return side === 'R' ? mir(p) : p };
  return P(arm('L'), k.c, k.s) + P(arm('R'), k.c, k.s) + P(footPts('L'), k.c, k.s) + P(footPts('R'), k.c, k.s) + `<path d="M141 118V170H159V118Z" fill="${k.c}" stroke="${k.s}" stroke-width="1.8"/>` + P(torso, k.c, k.s) +
    L([[141, 158], [150, 164], [159, 158]], k.s, 1, 'opacity=".5"') + L([[150, 270], [150, 282]], k.s, 1, 'opacity=".4"') +
    // basics: white tank + shorts
    (coverTop ? '' : L([[138, 193], [133, 172]], '#e9e2ea', 1.4) + L([[162, 193], [167, 172]], '#e9e2ea', 1.4) + P(bodice({ neck: 'strap', hem: 286, p: .5 }), '#fff', '#d9cbd8')) + (coverBottom ? '' : P(pants({ waist: 292, hem: 368, p: .8, flare: 0 }), '#fff', '#d9cbd8'));
}
function eyeSVG(cx, flip, st, mood) {
  const g = girlOf(st), m = st.makeup, f = flip ? -1 : 1;
  const almond = g.shape === 'almond';
  const w = 15, h = almond ? 8 : 11, cy = 95;
  const sh = SHADOWS.find(s => s.id === m.shadow);
  let s = '';
  if (sh && sh.c) s += `<path d="M${cx - w - 2} ${cy}Q${cx} ${cy - h - 13} ${cx + w + 2} ${cy - (almond ? 4 : 0) * f}Q${cx} ${cy - h + 1} ${cx - w - 2} ${cy}Z" fill="${sh.c}" opacity=".75"/>`;
  if (mood === 'happy') return s + `<path d="M${cx - w} ${cy + 1}Q${cx} ${cy - 12} ${cx + w} ${cy + 1}" stroke="#1a0d14" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const lid = mood === 'meh' ? 5 : 0;
  s += `<path d="M${cx - w} ${cy}Q${cx} ${cy - h * 1.1} ${cx + w} ${cy - (almond ? 3 : 0) * f}Q${cx} ${cy + h * .8} ${cx - w} ${cy}Z" fill="#fff" stroke="#3a2230" stroke-width="1"/>`;
  s += `<circle cx="${cx + f * .5}" cy="${cy - 1}" r="${almond ? 6 : 7.5}" fill="${g.eyes}"/><circle cx="${cx + f * .5}" cy="${cy - 1}" r="${almond ? 3 : 3.6}" fill="#140a10"/><circle cx="${cx + f * 3}" cy="${cy - 4}" r="2.2" fill="#fff"/><circle cx="${cx - f * 2}" cy="${cy + 2}" r="1" fill="#fff"/>`;
  if (lid) s += `<path d="M${cx - w - 1} ${cy - 1}Q${cx} ${cy - h * 1.2} ${cx + w + 1} ${cy - 1}L${cx + w + 1} ${cy - 3 + lid}Q${cx} ${cy - h + lid} ${cx - w - 1} ${cy - 3 + lid}Z" fill="${g.skin.c}" stroke="${g.skin.s}" stroke-width="1"/>`;
  const lw = m.liner === 'none' ? 1.6 : m.liner === 'thin' ? 2.6 : 3.4;
  s += `<path d="M${cx - w - 1} ${cy}Q${cx} ${cy - h * 1.15 + lid} ${cx + w + 1} ${cy - 1 - (almond ? 3 : 0) * f}" fill="none" stroke="#1a0d14" stroke-width="${lw}" stroke-linecap="round"/>`;
  const outer = flip ? cx - w - 1 : cx + w + 1;
  if (m.liner === 'winged') s += `<path d="M${outer} ${cy - 1}l${f * 7}-6" stroke="#1a0d14" stroke-width="2.6" stroke-linecap="round"/>`;
  const lashes = m.lashes === 'glam' ? 4 : 2;
  for (let i = 0; i < lashes; i++) { const x = flip ? cx - w + 2 + i * 4 : cx + w - 2 - i * 4; s += `<path d="M${x} ${cy - h + 1 + i * .5}l${f * 3}-${m.lashes === 'glam' ? 6 : 4}" stroke="#1a0d14" stroke-width="1.5" stroke-linecap="round"/>` }
  return s;
}
function faceSVG(st, mood) {
  const g = girlOf(st), m = st.makeup, k = g.skin;
  const lip = (LIPS.find(l => l.id === m.lips) || LIPS[0]).c;
  const bl = BLUSH.find(b => b.id === m.blush);
  let s = '';
  // brows
  s += mood === 'sad' ? `<path d="M124 82q10-1 18-8M158 74q8 7 18 8" stroke="${mix(hc(st.color).c, '#2a1810', .5)}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : mood === 'meh' ? `<path d="M123 80q10-4 19-1M158 76q9-6 19 0" stroke="${mix(hc(st.color).c, '#2a1810', .5)}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : `<path d="M122 78q10-7 20-2M158 76q10-5 20 2" stroke="${mix(hc(st.color).c, '#2a1810', .5)}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  s += eyeSVG(134, true, st, mood) + eyeSVG(166, false, st, mood);
  if (bl && bl.c) s += `<ellipse cx="126" cy="113" rx="10" ry="6" fill="${bl.c}" opacity=".35"/><ellipse cx="174" cy="113" rx="10" ry="6" fill="${bl.c}" opacity=".35"/>`;
  s += `<path d="M150 104q-1 6-3 8q2 1.6 5 0" fill="none" stroke="${k.s}" stroke-width="1.3" stroke-linecap="round"/>`;
  // lips
  if (mood === 'happy') s += `<path d="M137 118Q150 122 163 118Q160 134 150 135Q140 134 137 118Z" fill="#7a1430" stroke="${lip}" stroke-width="3" stroke-linejoin="round"/><path d="M140 120Q150 123 160 120L159 123Q150 125 141 123Z" fill="#fff"/>`;
  else if (mood === 'sad') s += `<path d="M140 128Q150 118 160 128Q150 124 140 128Z" fill="${lip}" stroke="${lip}" stroke-width="2.4" stroke-linejoin="round"/>`;
  else if (mood === 'meh') s += `<path d="M141 123Q150 121 159 122Q150 127 141 123Z" fill="${lip}" stroke="${lip}" stroke-width="1.6"/>`;
  else s += `<path d="M139 120Q144 115 150 118Q156 115 161 120Q150 122 139 120Z" fill="${mix(lip, '#000000', .25)}"/><path d="M139 120Q150 123 161 120Q157 130 150 130Q143 130 139 120Z" fill="${lip}"/>`;
  if (m.gloss && mood !== 'happy') s += `<path d="M144 124q4 2 9 1" stroke="#fff" stroke-width="1.6" fill="none" opacity=".85" stroke-linecap="round"/>`;
  // face gems
  if (m.gems === 'stars') s += `<text x="118" y="112" font-size="8" fill="#fff6b0" stroke="#d6a13a" stroke-width=".5">★</text><text x="123" y="118" font-size="5" fill="#fff6b0" stroke="#d6a13a" stroke-width=".4">★</text>`;
  if (m.gems === 'rhine') s += [[118, 100], [120, 106], [123, 111], [182, 100], [180, 106], [177, 111]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" stroke="#9cc8f4" stroke-width=".6"/>`).join('');
  if (m.gems === 'heart') s += `<path d="M176 112l-3-3a2 2 0 0 1 3-2.4 2 2 0 0 1 3 2.4z" fill="#ff4f93"/>`;
  if (m.gems === 'glitter') s += [[128, 108], [132, 111], [136, 108], [164, 108], [168, 111], [172, 108], [130, 104], [170, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#ffe27a"/>`).join('');
  if (mood === 'sad') s += `<g class="tears"><path d="M128 102q-2 18 1 32" stroke="#8fc0ef" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/><path d="M172 102q2 18-1 32" stroke="#8fc0ef" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/><path class="drop" d="M129 136q-4 6 0 8q4-2 0-8z" fill="#8fc0ef"/><path class="drop d2" d="M171 136q-4 6 0 8q4-2 0-8z" fill="#8fc0ef"/></g>`;
  return s;
}
function dollSVG(st, mood = 'idle') {
  const g = girlOf(st), k = g.skin, id = ++uid;
  const ctx = { bootTop: st.shoes && IT[st.shoes].bootTop ? IT[st.shoes].bootTop : null };
  const it = x => x ? IT[x].draw(ctx) : '';
  const acc = layer => Object.values(st.acc || {}).filter(Boolean).map(x => IT[x]).filter(i => (i.layer || 'body') === layer).map(i => i.draw(ctx)).join('');
  const hair = hairParts(st, id);
  const head = `<g transform="translate(150 134) scale(1.32) translate(-150 -134)">`;
  return `${head}${hair.back}</g>` + bodyBase(k, st) +
    (st.dress ? '' : it(st.bottom)) + it(st.shoes) + (st.dress ? it(st.dress) : it(st.top)) + it(st.outer) + acc('body') +
    `${head}<ellipse cx="116" cy="98" rx="5" ry="9" fill="${k.c}" stroke="${k.s}" stroke-width="1.5"/><ellipse cx="184" cy="98" rx="5" ry="9" fill="${k.c}" stroke="${k.s}" stroke-width="1.5"/>
      <path d="M150 50C173 50 185 68 185 92C185 116 170 134 150 136C130 134 115 116 115 92C115 68 127 50 150 50Z" fill="${k.c}" stroke="${k.s}" stroke-width="1.8"/>
      <g class="face">${faceSVG(st, mood)}</g>${hair.front}${acc('head')}${acc('face')}</g>` + acc('bag');
}

/* ---------- scoring ---------- */
const BASIC = ['white', 'black', 'denim', 'neutral'];
const THEMES = [
  { id: 'dinner', icon: '🎄', n: 'Holiday Dinner Date', plan: 'a fancy holiday dinner with the girls', hint: 'think fur, leopard + sparkle', tags: ['fur', 'leopard', 'sparkle', 'glam', 'festive'], cold: true, love: 'the fur?? perfect for dinner 😍' },
  { id: 'skate', icon: '⛸', n: 'Ice Skating Date', plan: 'ice skating at the outdoor rink', hint: 'warm, cozy + cute (it’s freezing!)', tags: ['skate', 'warm', 'cozy', 'fur', 'sporty'], cold: true, love: 'rink-ready and SO cute ⛸' },
  { id: 'nye', icon: '✨', n: 'New Year’s Eve Party', plan: 'the biggest New Year’s Eve party', hint: 'sparkle, glam, a little edgy', tags: ['sparkle', 'glam', 'edgy', 'festive'], cold: false, love: 'you’re the countdown queen ✨' },
  { id: 'mall', icon: '🛍', n: 'Mall Hangout', plan: 'the mall and the movies', hint: 'cute + casual Y2K', tags: ['casual', 'street', 'girly', 'sporty'], cold: false, love: 'the food court isn’t ready for you 🛍' },
  { id: 'lodge', icon: '☕', n: 'Ski Lodge Cocoa', plan: 'hot cocoa at the ski lodge', hint: 'cozy knits, fur + warm layers', tags: ['cozy', 'warm', 'fur', 'casual'], cold: true, love: 'cozy queen!! cocoa time ☕' },
];
let theme = THEMES[0];
function judge(st) {
  const g = girlOf(st), m = st.makeup;
  const clothes = [st.top, st.bottom, st.dress, st.outer, st.shoes].filter(Boolean).map(x => IT[x]);
  const accs = Object.values(st.acc).filter(Boolean).map(x => IT[x]);
  const all = [...clothes, ...accs];
  const notes = [];
  let score = 0;
  const covered = st.dress || (st.top && st.bottom);
  score += covered ? 14 : (st.top || st.bottom) ? 5 : 0;
  score += st.shoes ? 8 : 0;
  if (!covered) notes.push(st.top || st.bottom ? (st.top ? 'no bottoms?!' : 'where is your top??') : 'you’re still in your pjs!!');
  if (!st.shoes) notes.push('you forgot shoes 😭');
  // colours: outfit + fun hair + eyeshadow
  const cols = new Set(all.flatMap(i => i.col).filter(c => !BASIC.includes(c)));
  const fun = (HAIR_COLORS.find(h => h.id === st.color) || {}).fun; if (fun) cols.add(fun);
  const sh = { pink: 'pink', icy: 'icy', purple: 'purple', green: 'green', gold: 'gold' }[m.shadow]; if (sh) cols.add(sh);
  score += cols.size <= 2 ? 14 : cols.size === 3 ? 9 : 3;
  if (cols.size >= 4) notes.push('too many colors at once');
  // style consistency
  const tally = {}; clothes.forEach(i => i.sty.forEach(s => tally[s] = (tally[s] || 0) + 1));
  const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
  const consistent = top && clothes.length && top[1] / clothes.length >= .6;
  score += consistent ? 14 : clothes.length ? 7 : 0;
  // tonight's theme
  const fits = all.filter(i => [...i.sty, ...(i.tags || [])].some(t => theme.tags.includes(t))).length;
  const themeFrac = all.length ? fits / all.length : 0;
  score += Math.round(themeFrac * 22);
  const warm = all.some(i => (i.tags || []).includes('warm'));
  if (theme.cold && !warm) { score -= 8; notes.push('it’s freezing out!! no coat?? 🥶') }
  if (all.length && themeFrac < .4) notes.push(`not really ${theme.n.toLowerCase()} vibes (${theme.hint})`);
  if (clothes.length > 1 && !consistent) notes.push('the pieces don’t really go together');
  // makeup
  const look = lookOf(m);
  const effort = (m.shadow !== 'none') + (m.liner !== 'none') + (m.blush !== 'none') + (m.lips !== 'nude') + (m.gems !== 'none') + (m.lashes === 'glam');
  let mk = effort === 0 ? 4 : effort <= 4 ? 10 : 9;
  const vibe = top ? top[0] : '';
  if ((vibe === 'glam' && ['bold', 'icy', 'pop'].includes(look)) || (vibe === 'girly' && ['pop', 'natural', 'icy'].includes(look)) || (vibe === 'edgy' && ['goth', 'bold'].includes(look)) || (['casual', 'sporty', 'street'].includes(vibe) && ['natural', 'icy'].includes(look))) mk = 12;
  score += mk;
  if (effort === 0) notes.push('no makeup for a night out? hmm');
  // hair
  const def = g.look;
  const styled = st.hair !== def.hair || (st.bangs || 'none') !== (def.bangs || 'none') || st.color !== def.color || st.hl !== 'none' || st.bling !== 'none';
  score += styled ? 7 : 3;
  if (!styled) notes.push('did you even touch your hair?');
  // accessories
  score += accs.length === 0 ? 2 : accs.length <= 3 ? 9 : 5;
  if (!accs.length) notes.push('some bling would help ✦');
  if (!covered) score = Math.min(score, 30);
  return { score: Math.max(0, Math.min(100, Math.round(score))), notes, cols: [...cols], styles: Object.keys(tally), themeFrac };
}
function friendRating(friend, base) {
  let s = base.score;
  const styHit = base.styles.some(x => friend.likes.sty.includes(x));
  s += (styHit ? 7 : -7) + (base.cols.some(c => friend.likes.col.includes(c)) ? 5 : 0);
  return Math.max(0, Math.min(100, Math.round(s)));
}
const LINES = {
  love: ['OMG you look SO good!!', '100% iconic, let’s gooo ✨', 'wait... teach me your ways 💖', 'SLAY!! obsessed', 'main character energy fr'],
  mid: ['it’s... cute I guess', 'hmm, kinda mid 😐', 'not bad, not great', 'ok it’s giving “almost”'],
  bad: ['ew... we’ll meet you there 🙄', 'um... we’re gonna go ahead', 'is THAT what you’re wearing??', 'byeee 💅'],
};

/* ---------- game state + UI ---------- */
let picked = null, cur = null, tab = 'hair', visited = new Set(), scene = 'choose';
const show = id => { ['scChoose', 'scIntro', 'scStudio', 'scParty'].forEach(s => $(s).classList.toggle('hidden', s !== id)) };

function chooseScreen() {
  scene = 'choose'; show('scChoose');
  $('girls').innerHTML = GIRLS.map(g => `<button class="girl-card${picked === g.id ? ' on' : ''}" data-g="${g.id}"><svg viewBox="40 -30 220 740">${dollSVG(stateFromLook(g))}</svg><b>${g.name}</b><small>${g.vibe}</small></button>`).join('');
  $('toIntro').disabled = !picked;
}
$('girls').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; picked = b.dataset.g; tone(1100, .06); chooseScreen() };
$('toIntro').onclick = () => {
  const g = GIRLS.find(x => x.id === picked), friends = GIRLS.filter(x => x.id !== picked).map(x => x.name);
  theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  const draw = () => { $('introText').innerHTML = `<span class="plan">${theme.icon} TONIGHT: ${theme.n.toUpperCase()}</span><br>It’s Friday night and <b>${friends[0]}</b>, <b>${friends[1]}</b> + <b>${friends[2]}</b> are picking <b>${g.name}</b> up at <b>8pm</b> for <b>${theme.plan}</b>! (${theme.hint})<br><br>She just got out of the shower... you have <b>5 minutes</b> to do her <b>hair</b>, her <b>makeup</b> and pick the cutest <b>outfit</b>. When time’s up they walk straight in, ready or not! ⏰` };
  draw(); $('newPlan').onclick = () => { let t; do { t = THEMES[Math.floor(Math.random() * THEMES.length)] } while (t === theme); theme = t; draw(); tone(1000, .05) };
  show('scIntro'); scene = 'intro';
};
$('toStudio').onclick = () => { cur = freshState(GIRLS.find(x => x.id === picked)); visited = new Set(); setTab('hair'); show('scStudio'); scene = 'studio'; $('tonight').textContent = `${theme.icon} ${theme.n}`; $('tonightHint').textContent = theme.hint; GameSound.setSpeed(1); startTimer(300) };

/* ---------- 10 minute countdown ---------- */
let timeLeft = 0, timer = null, warned = false;
function fmt(t) { return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') }
function drawClock() {
  const c = $('clock');
  c.innerHTML = `<small>friends arrive in</small>${fmt(timeLeft)}`;
  c.classList.toggle('hurry', timeLeft <= 60);
  $('timeBar').style.width = (timeLeft / timeTotal * 100) + '%';
}
let timeTotal = 600;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.remove('hidden'); void t.offsetWidth; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600) }
function startTimer(sec) {
  stopTimer(); timeLeft = timeTotal = sec; warned = sec <= 60; drawClock();
  timer = setInterval(() => {
    if (document.hidden || scene !== 'studio') return;
    timeLeft--; drawClock();
    if (timeLeft === 60 && !warned) { warned = true; GameSound.setSpeed(1.18); toast('📱 “we’re on our way!!” — 1 minute left!'); tone(1320, .08); setTimeout(() => tone(1320, .08), 160) }
    if (timeLeft <= 10 && timeLeft > 0) tone(700, .04);
    if (timeLeft <= 0) { stopTimer(); toast('🔔 DING DONG! time’s up — they’re here!'); setTimeout(() => goParty(true), 900) }
  }, 1000);
}
function stopTimer() { clearInterval(timer); timer = null }
$('backChoose').onclick = chooseScreen;

/* studio */
let vb = [40, -10, 220, 240], vbTarget = vb.slice(), anim = null;
function drawStudio(mood = 'idle') { $('studioDoll').innerHTML = dollSVG(cur, mood) }
function zoomTo(t) {
  vbTarget = t; cancelAnimationFrame(anim); const svg = $('studioSvg');
  const step = () => { vb = vb.map((v, i) => v + (vbTarget[i] - v) * .18); svg.setAttribute('viewBox', vb.map(r1).join(' ')); if (vb.some((v, i) => Math.abs(v - vbTarget[i]) > .5)) anim = requestAnimationFrame(step); else svg.setAttribute('viewBox', vbTarget.join(' ')) };
  step();
}
function setTab(t) {
  tab = t; visited.add(t);
  document.querySelectorAll('.side-tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  zoomTo(t === 'outfit' ? [-10, -40, 320, 760] : [30, -24, 240, 280]);
  $('panelTitle').textContent = { hair: 'DO YOUR HAIR', makeup: 'MAKEUP TIME', outfit: 'PICK YOUR OUTFIT' }[t];
  buildPanel(); drawStudio(); updateChecklist();
}
document.querySelectorAll('.side-tab').forEach(b => b.onclick = () => { tone(900, .05); setTab(b.dataset.tab) });
function updateChecklist() {
  const g = girlOf(cur);
  const done = {
    hair: cur.hair !== g.look.hair || (cur.bangs || 'none') !== (g.look.bangs || 'none') || cur.color !== g.look.color || cur.hl !== 'none' || cur.bling !== 'none',
    makeup: lookOf(cur.makeup) !== 'bare',
    outfit: !!((cur.dress || (cur.top && cur.bottom)) && cur.shoes),
  };
  $('checklist').innerHTML = Object.entries({ hair: 'do your hair', makeup: 'makeup', outfit: 'outfit + shoes' }).map(([k, v]) => `<li class="${done[k] ? 'done' : ''}">${done[k] ? '☑' : '☐'} ${v}</li>`).join('');
  const n = Object.values(done).filter(Boolean).length;
}
const sw = (items, active, onPick, kind = 'swatch') => items.map(i => `<button class="${kind}${i.id === active ? ' on' : ''}" data-v="${i.id}" title="${i.n}" aria-label="${i.n}" style="${i.c ? `background:${i.c}` : ''}">${i.label || (i.c ? '' : (i.icon || i.n))}</button>`).join('');
function section(title, html, key) { return `<h4>♥ ${title} ♥</h4><div class="row" data-key="${key}">${html}</div>` }
function thumb(markup, vbox) { return `<svg viewBox="${vbox}">${markup}</svg>` }
function buildPanel() {
  const p = $('panel'); let h = '';
  if (tab === 'hair') {
    h += section('STYLE', HAIR_STYLES.map(s => { const st = { ...cur, hair: s.id, bangs: 'none', hl: 'none', bling: 'none' }; const hp = hairParts(st, 'x' + s.id); const k = girlOf(cur).skin; return `<button class="tile${cur.hair === s.id ? ' on' : ''}" data-v="${s.id}" title="${s.n}">${thumb(hp.back + `<path d="M150 50C173 50 185 68 185 92C185 116 170 134 150 136C130 134 115 116 115 92C115 68 127 50 150 50Z" fill="${k.c}" stroke="${k.s}"/>` + hp.front, '60 0 180 260')}<span>${s.n}</span></button>` }).join(''), 'hair');
    h += section('BANGS', BANGS.map(b => `<button class="chip${(cur.bangs || 'none') === b.id ? ' on' : ''}" data-v="${b.id}">${b.n}</button>`).join(''), 'bangs');
    h += section('DYE IT', sw(HAIR_COLORS, cur.color), 'color');
    h += section('HIGHLIGHTS', HIGHLIGHTS.map(x => `<button class="swatch${cur.hl === x.id ? ' on' : ''}" data-v="${x.id}" title="${x.n}" aria-label="${x.n}" style="background:${x.c ? (x.chunky ? `repeating-linear-gradient(90deg,${hc(cur.color).c} 0 6px,${x.c} 6px 12px)` : `repeating-linear-gradient(90deg,${hc(cur.color).c} 0 3px,${x.c} 3px 5px)`) : hc(cur.color).c}">${x.id === 'none' ? '∅' : ''}</button>`).join(''), 'hl');
    h += section('HAIR BLING', HAIR_BLING.map(b => `<button class="chip${cur.bling === b.id ? ' on' : ''}" data-v="${b.id}">${b.n}</button>`).join(''), 'bling');
  }
  if (tab === 'makeup') {
    const look = lookOf(cur.makeup);
    h += section('READY-MADE LOOKS', LOOKS.map(l => `<button class="chip big${look === l.id ? ' on' : ''}" data-v="${l.id}">${l.icon} ${l.n}</button>`).join(''), 'look');
    h += `<div class="or">— or create your own —</div>`;
    h += section('EYESHADOW', sw(SHADOWS.map(s => ({ ...s, label: s.c ? '' : '∅' })), cur.makeup.shadow), 'shadow');
    h += section('EYELINER', ['none', 'thin', 'winged'].map(v => `<button class="chip${cur.makeup.liner === v ? ' on' : ''}" data-v="${v}">${v}</button>`).join('') + ['natural', 'glam'].map(v => `<button class="chip${cur.makeup.lashes === v ? ' on' : ''}" data-v="lash:${v}">${v} lashes</button>`).join(''), 'liner');
    h += section('BLUSH', sw(BLUSH.map(s => ({ ...s, label: s.c ? '' : '∅' })), cur.makeup.blush), 'blush');
    h += section('LIPS', sw(LIPS, cur.makeup.lips) + `<button class="chip${cur.makeup.gloss ? ' on' : ''}" data-v="gloss">✨ gloss</button>`, 'lips');
    h += section('FACE GEMS', GEMS.map(g => `<button class="chip${cur.makeup.gems === g.id ? ' on' : ''}" data-v="${g.id}">${g.n}</button>`).join(''), 'gems');
  }
  if (tab === 'outfit') {
    const tiles = cat => ITEMS.filter(i => i.cat === cat).map(i => { const on = cat === 'acc' ? cur.acc[i.slot] === i.id : cur[{ tops: 'top', bottoms: 'bottom', dresses: 'dress', outer: 'outer', shoes: 'shoes' }[cat]] === i.id; return `<button class="tile${on ? ' on' : ''}" data-v="${i.id}" title="${i.n}">${itemThumb(i)}<span>${i.n}</span></button>` }).join('');
    h += section('TOPS', tiles('tops'), 'item') + section('BOTTOMS', tiles('bottoms'), 'item') + section('DRESSES', tiles('dresses'), 'item') + section('COATS & FUR', tiles('outer'), 'item') + section('SHOES', tiles('shoes'), 'item') + section('ACCESSORIES', tiles('acc'), 'item');
  }
  p.innerHTML = h;
}
const thumbCache = {};
function itemThumb(i) {
  if (thumbCache[i.id]) return thumbCache[i.id];
  const s = document.createElementNS(NS, 'svg'); s.innerHTML = i.draw({}); $('measure').appendChild(s);
  let b; try { b = s.getBBox() } catch (_) { b = { x: 0, y: 0, width: 300, height: 300 } } $('measure').removeChild(s);
  const side = Math.max(b.width, b.height) + 10;
  return thumbCache[i.id] = `<svg viewBox="${r1(b.x + b.width / 2 - side / 2)} ${r1(b.y + b.height / 2 - side / 2)} ${r1(side)} ${r1(side)}">${i.draw({})}</svg>`;
}
$('panel').onclick = e => {
  const b = e.target.closest('button[data-v]'); if (!b) return;
  const key = b.closest('.row').dataset.key, v = b.dataset.v;
  if (key === 'hair') cur.hair = v;
  if (key === 'color') cur.color = v;
  if (key === 'bangs') cur.bangs = v;
  if (key === 'hl') cur.hl = v;
  if (key === 'bling') cur.bling = v;
  if (key === 'look') cur.makeup = makeupOf(v);
  if (key === 'shadow') cur.makeup.shadow = v;
  if (key === 'liner') { if (v.startsWith('lash:')) cur.makeup.lashes = v.slice(5); else cur.makeup.liner = v }
  if (key === 'blush') cur.makeup.blush = v;
  if (key === 'lips') { if (v === 'gloss') cur.makeup.gloss = !cur.makeup.gloss; else cur.makeup.lips = v }
  if (key === 'gems') cur.makeup.gems = v;
  if (key === 'item') {
    const i = IT[v];
    if (i.cat === 'acc') cur.acc[i.slot] = cur.acc[i.slot] === v ? null : v;
    else { const f = { tops: 'top', bottoms: 'bottom', dresses: 'dress', outer: 'outer', shoes: 'shoes' }[i.cat]; cur[f] = cur[f] === v ? null : v; if (f === 'dress' && cur.dress) { cur.top = cur.bottom = null } if ((f === 'top' || f === 'bottom') && cur[f]) cur.dress = null }
  }
  tone(850 + Math.random() * 400, .05);
  const sc = $('panel').scrollTop; buildPanel(); $('panel').scrollTop = sc; drawStudio(); updateChecklist();
};
$('nextStep').onclick = () => setTab(tab === 'hair' ? 'makeup' : tab === 'makeup' ? 'outfit' : 'outfit');
$('resetLook').onclick = () => { cur = freshState(girlOf(cur)); buildPanel(); drawStudio(); updateChecklist() };

/* party scene */
function goParty(timeUp) {
  stopTimer(); GameSound.setSpeed(1); scene = 'party'; show('scParty');
  const me = cur, friends = GIRLS.filter(g => g.id !== me.girl);
  const base = judge(me);
  const rates = friends.map(f => friendRating(f, base));
  const avg = Math.round(rates.reduce((a, b) => a + b, 0) / rates.length);
  const tier = avg >= 75 ? 'love' : avg >= 50 ? 'mid' : 'bad';
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fMood = tier === 'love' ? 'happy' : tier === 'mid' ? 'meh' : 'meh';
  $('partyStage').className = 'party-stage';
  $('partyStage').innerHTML = `<div class="night"></div><div class="door">🚪</div>` +
    friends.map((f, i) => `<div class="friend f${i}"><div class="bubble">${(rates[i] >= 75 && i === 1 && base.themeFrac >= .5 ? theme.love : pick(LINES[rates[i] >= 75 ? 'love' : rates[i] >= 50 ? 'mid' : 'bad']))}<b>${rates[i]}%</b></div><svg viewBox="-10 -40 320 760">${dollSVG(stateFromLook(f), rates[i] >= 75 ? 'happy' : 'meh')}</svg><span>${f.name}</span></div>`).join('') +
    `<div class="me"><svg viewBox="-10 -40 320 760">${dollSVG(me, 'idle')}</svg><span>${girlOf(me).name}</span></div><div id="fx2"></div>`;
  $('verdict').classList.add('hidden');
  tone(988, .25); setTimeout(() => tone(784, .35), 260); // ding dong
  setTimeout(() => $('partyStage').classList.add('arrive'), 400);
  setTimeout(() => {
    const st = $('partyStage');
    st.classList.add(tier);
    st.querySelector('.me svg').innerHTML = dollSVG(me, tier === 'love' ? 'happy' : tier === 'mid' ? 'meh' : 'sad');
    $('pct2').textContent = avg + '%';
    $('vTitle').textContent = tier === 'love' ? 'YOUR BESTIES LOVE IT!!' : tier === 'mid' ? 'it’s... mid 😐' : 'they left without you 💔';
    const notes = tier === 'love' ? ['everyone’s screaming (in a good way)', `off to ${theme.plan}! ✨`] : base.notes.slice(0, 3);
    if (timeUp) notes.unshift('⏰ time ran out — they came straight in!');
    else notes.unshift(`⚡ ready with ${fmt(timeLeft)} to spare`);
    $('vNotes').innerHTML = notes.map(n => `<li>${n}</li>`).join('');
    $('verdict').classList.remove('hidden');
    if (tier === 'love') { for (let i = 0; i < 26; i++) { const s = document.createElement('span'); s.textContent = ['♡', '✦', '💖', '✧', '⭐'][i % 5]; s.style.cssText = `left:${Math.random() * 100}%;top:${10 + Math.random() * 70}%;animation-delay:${Math.random() * 1.4}s;font-size:${14 + Math.random() * 20}px`; $('fx2').appendChild(s) } GameSound.win(avg >= 95 ? 'Perfect!' : undefined) }
    else if (tier === 'bad') GameSound.lose('Ew... bye!');
    else GameSound.meh();
  }, 2600);
}
$('ready').onclick = () => goParty(false);
$('tryAgain').onclick = () => { show('scStudio'); scene = 'studio'; setTab('outfit'); GameSound.setSpeed(1); startTimer(120); toast('they’ll give you 2 more minutes... hurry!! ⏰') };
$('newGame').onclick = () => { stopTimer(); picked = null; chooseScreen() };

$('defs').innerHTML = DEFS + EXTRA_DEFS;
GameSound.init('hype');
chooseScreen();
window.__mk = { theme: id => { theme = THEMES.find(t => t.id === id) || theme }, time: t => { timeLeft = t; drawClock() }, judge: () => judge(cur), set: o => { Object.assign(cur, o); buildPanel(); drawStudio(); updateChecklist() }, get: () => cur };
})();
