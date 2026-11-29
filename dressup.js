/* =========================================================
   THE SWEET CHERRY — winter dress up
   ========================================================= */
(() => {
const { NS, table, T_HW, L_CX, L_HW, A_CX, A_HW, tL, tR, legO, legI, armO, armI, span, mir, r1, smooth, P, L, sleeve, bothSleeves, neckPts, bodice, pants, skirtPts, coatPanels, legPiece, footPts, DEFS, fuzzyEdge, HAIR_COLORS, HAIR_STYLES, HIGHLIGHTS, BANGS, hairParts, hc, WEAR } = window.DollKit;
/* ---------- palettes ---------- */
const SKIN = [
  { id: 'porcelain', c: '#fde4d3', s: '#d9a58f' }, { id: 'peach', c: '#f6cfb0', s: '#cf9a7a' }, { id: 'honey', c: '#e8b48a', s: '#b9805a' },
  { id: 'tan', c: '#d39a6a', s: '#a46c43' }, { id: 'caramel', c: '#b97b4f', s: '#8a5333' }, { id: 'mocha', c: '#8e5a39', s: '#633a22' }, { id: 'cocoa', c: '#5e3a26', s: '#3e2316' }
];
const EYES = [{ id: '#6b3f22', n: 'brown' }, { id: '#4c86c6', n: 'blue' }, { id: '#4f8a55', n: 'green' }, { id: '#9a6a2e', n: 'hazel' }, { id: '#8a5aa8', n: 'violet' }];
const SHADOW = [{ id: 'none', c: 'transparent', n: 'none' }, { id: 'pink', c: '#f08cb0', n: 'pink' }, { id: 'smoky', c: '#6b5560', n: 'smoky' }, { id: 'gold', c: '#e1b45a', n: 'gold' }, { id: 'ice', c: '#9cc4ec', n: 'icy' }];
const LIPS = [{ id: '#d98a8a', n: 'nude' }, { id: '#c4173f', n: 'cherry' }, { id: '#f07aa8', n: 'pink gloss' }, { id: '#7d1d43', n: 'berry' }];

/* fabric pattern defs */

/* ---------- wardrobe ----------
   colors: cherry, pink, neutral, black, denim, icy, green, gold
   styles: cozy, glam, sporty, preppy, edgy, y2k, festive
   warmth: 0-3                                              */
const WARDROBE = [
  // TOPS
  { id: 'turtle', cat: 'tops', name: 'cable-knit turtleneck', col: ['neutral'], sty: ['cozy', 'preppy'], w: 2,
    draw: () => bothSleeves(172, 372, 3, 'url(#pCable)', '#a88d6a', '#e9d8bd') + P(bodice({ neck: 'turtle', hem: 306, p: 3 }), 'url(#pCable)', '#a88d6a') + L([[141, 152], [150, 154], [159, 152]], '#c2a77f', 1.2) },
  { id: 'cardi', cat: 'tops', name: 'cherry cropped cardigan', col: ['cherry'], sty: ['y2k', 'preppy'], w: 1,
    draw: () => bothSleeves(172, 370, 2.5, '#b3203f', '#6e0f25', '#8e1530') + P(bodice({ neck: 'v', hem: 268, p: 2.5 }), '#b3203f', '#6e0f25') + L([[150, 205], [150, 268]], '#6e0f25', 1.4) + [218, 236, 254].map(y => `<circle cx="153" cy="${y}" r="2.6" fill="#fff4f0" stroke="#6e0f25"/>`).join('') + P([[tL(258, 3), 258, 1], [tR(258, 3), 258, 1], [tR(270, 3), 270, 1], [tL(270, 3), 270, 1]], '#8e1530', '#6e0f25') },
  { id: 'fuzzy', cat: 'tops', name: 'pink fuzzy sweater', col: ['pink'], sty: ['cozy', 'y2k'], w: 2,
    draw: () => bothSleeves(172, 372, 4.5, 'url(#pFuzz)', '#c7638b', '#f590b5') + P(bodice({ neck: 'scoop', hem: 300, p: 4.5 }), 'url(#pFuzz)', '#c7638b') + `<text x="150" y="246" text-anchor="middle" font-size="22" fill="#fff" stroke="#c7638b" stroke-width=".8">♡</text>` },
  { id: 'cami', cat: 'tops', name: 'black lace cami', col: ['black'], sty: ['glam', 'edgy'], w: 0,
    draw: () => L([[138, 193], [133, 172]], '#1e1a24', 1.6) + L([[162, 193], [167, 172]], '#1e1a24', 1.6) + P(bodice({ neck: 'strap', hem: 292, p: 1.5 }), '#231e29', '#0d0a10') + L(span(tL(198, 1), tR(198, 1), 5).map((x, i) => [x, 199 + (i % 2) * 3]), '#6f6680', 1.4) },
  { id: 'babytee', cat: 'tops', name: 'icy baby tee', col: ['icy'], sty: ['y2k', 'sporty'], w: 0,
    draw: () => bothSleeves(172, 214, 2.5, '#cfe2f6', '#6f93bd') + P(bodice({ neck: 'crew', hem: 270, p: 2 }), '#cfe2f6', '#6f93bd') + `<text x="150" y="232" text-anchor="middle" font-size="12" font-weight="900" font-family="Georgia" font-style="italic" fill="#d8467c">angel</text><text x="150" y="246" text-anchor="middle" font-size="9" fill="#d8467c">♡</text>` },
  { id: 'flannel', cat: 'tops', name: 'plaid flannel shirt', col: ['cherry'], sty: ['cozy', 'edgy'], w: 1,
    draw: () => bothSleeves(172, 372, 3.5, 'url(#pPlaidSoft)', '#5a0b23', '#8f2038') + P(bodice({ neck: 'v', hem: 318, p: 3.5, hemCurve: 6 }), 'url(#pPlaidSoft)', '#5a0b23') + L([[150, 205], [150, 322]], '#5a0b23', 1.2) + P([[150, 167], [139, 167], [146, 190, 1]], '#c5304f', '#5a0b23') + P([[150, 167], [161, 167], [154, 190, 1]], '#c5304f', '#5a0b23') },
  { id: 'halter', cat: 'tops', name: 'gold sequin halter', col: ['gold'], sty: ['glam', 'festive', 'y2k'], w: 0,
    draw: () => P(bodice({ neck: 'halter', hem: 262, p: 1.5, hemCurve: 10 }), 'url(#pSeqG)', '#9a6f1f') },
  { id: 'ribbed', cat: 'tops', name: 'forest ribbed top', col: ['green'], sty: ['cozy', 'preppy'], w: 1,
    draw: () => bothSleeves(172, 372, 2, 'url(#pRib)', '#1b3624') + P(bodice({ neck: 'scoop', hem: 296, p: 2 }), 'url(#pRib)', '#1b3624') },

  // BOTTOMS
  { id: 'flares', cat: 'bottoms', name: 'low-rise flare jeans', col: ['denim'], sty: ['y2k', 'cozy'], w: 1,
    draw: c => P(pants({ waist: 300, hem: 662, p: 2.5, flare: 13, bootTop: c.bootTop }), 'url(#pDenim)', '#2f4d77') + L([[tL(305, 2), 305], [150, 309], [tR(305, 2), 305]], '#e3b35a', 1, 'stroke-dasharray="3 2"') + L([[124, 316], [132, 326], [140, 318]], '#e3b35a', 1, 'stroke-dasharray="3 2"') + L([[176, 316], [168, 326], [160, 318]], '#e3b35a', 1, 'stroke-dasharray="3 2"') },
  { id: 'plaidskirt', cat: 'bottoms', name: 'tartan pleated mini', col: ['cherry'], sty: ['preppy', 'y2k'], w: 0,
    draw: () => P(skirtPts({ waist: 284, hem: 388, flare: 20 }), 'url(#pPlaid)', '#3d0716') + [-34, -20, -7, 7, 20, 34].map(o => L([[150 + o * .7, 300], [150 + o * 1.18, 388]], '#3d0716', 1.1)).join('') + P([[tL(284, 3), 284, 1], [tR(284, 3), 284, 1], [tR(293, 3), 293, 1], [tL(293, 3), 293, 1]], '#5a0b23', '#3d0716') },
  { id: 'leather', cat: 'bottoms', name: 'black leather mini', col: ['black'], sty: ['edgy', 'glam'], w: 0,
    draw: () => P(skirtPts({ waist: 292, hem: 372, flare: 5, curve: 1 }), '#1c181f', '#000') + L([[135, 300], [138, 360]], '#4a4452', 2, 'opacity=".6"') + L([[150, 293], [150, 330]], '#bbb', 1.2) },
  { id: 'velour', cat: 'bottoms', name: 'pink velour track pants', col: ['pink'], sty: ['sporty', 'y2k', 'cozy'], w: 1,
    draw: c => P(pants({ waist: 300, hem: 656, p: 4, flare: 9, bootTop: c.bootTop }), '#f28cb6', '#b54c78') + L([[tL(345, 4) + 1, 340], [legO(500, 4) + 1, 500], [legO(640, 4) + 4, 640]], '#fff', 2.4, 'opacity=".85"') + L([[tR(345, 4) - 1, 340], [300 - legO(500, 4) - 1, 500], [300 - legO(640, 4) - 4, 640]], '#fff', 2.4, 'opacity=".85"') + `<text x="168" y="334" font-size="7" font-weight="900" font-style="italic" fill="#fff">cherry</text>` },
  { id: 'cords', cat: 'bottoms', name: 'camel corduroy pants', col: ['neutral'], sty: ['cozy', 'preppy'], w: 1,
    draw: c => P(pants({ waist: 278, hem: 656, p: 3, flare: 6, bootTop: c.bootTop }), 'url(#pCord)', '#6f4521') + P([[tL(278, 3), 278, 1], [tR(278, 3), 278, 1], [tR(288, 3), 288, 1], [tL(288, 3), 288, 1]], '#a87244', '#6f4521') + `<rect x="146" y="279" width="8" height="8" fill="none" stroke="#e3c27a" stroke-width="1.6"/>` },
  { id: 'skipants', cat: 'bottoms', name: 'white ski pants', col: ['icy'], sty: ['sporty'], w: 2,
    draw: c => P(pants({ waist: 268, hem: 654, p: 6, flare: 6, bootTop: c.bootTop }), '#f4f8fc', '#8ea9c6') + L([[tL(300, 6) + 3, 300], [legO(470, 6) + 3, 470]], '#cfdcec', 1.2) + L([[tR(300, 6) - 3, 300], [300 - legO(470, 6) - 3, 470]], '#cfdcec', 1.2) + L([[124, 430], [138, 432]], '#cfdcec', 2) + L([[176, 430], [162, 432]], '#cfdcec', 2) },
  { id: 'denimskirt', cat: 'bottoms', name: 'denim mini skirt', col: ['denim'], sty: ['y2k'], w: 0,
    draw: () => P(skirtPts({ waist: 298, hem: 368, flare: 8, curve: 2 }), 'url(#pDenimL)', '#4c6a96') + L([[tL(306, 3), 306], [tR(306, 3), 306]], '#e3b35a', 1, 'stroke-dasharray="3 2"') + L([[150, 306], [150, 368]], '#4c6a96', 1.2) },

  // DRESSES
  { id: 'velvetslip', cat: 'dresses', name: 'velvet slip dress', col: ['cherry'], sty: ['glam', 'festive'], w: 0,
    draw: () => L([[138, 192], [133, 172]], '#5a0b23', 1.6) + L([[162, 192], [167, 172]], '#5a0b23', 1.6) + P(bodice({ neck: 'strap', hem: 420, p: 2, flare: 14, hemCurve: 4 }), 'url(#pVelvet)', '#4a0a22') },
  { id: 'sequinmini', cat: 'dresses', name: 'black sequin mini', col: ['black'], sty: ['glam', 'festive', 'edgy'], w: 0,
    draw: () => P(bodice({ neck: 'tube', hem: 368, p: 1.5, flare: 6, hemCurve: 2 }), 'url(#pSeqB)', '#000') },
  { id: 'sweaterdress', cat: 'dresses', name: 'cream sweater dress', col: ['neutral'], sty: ['cozy', 'preppy'], w: 2,
    draw: () => bothSleeves(172, 372, 4, 'url(#pKnit)', '#a8916f', '#e6d6bd') + P(bodice({ neck: 'turtle', hem: 412, p: 4, flare: 8, hemCurve: 3 }), 'url(#pKnit)', '#a8916f') + P([[tL(390, 6), 400, 1], [tR(390, 6), 400, 1], [tR(390, 9) + 1, 413, 1], [tL(390, 9) - 1, 413, 1]], '#e6d6bd', '#a8916f') },
  { id: 'partydress', cat: 'dresses', name: 'pink satin bow dress', col: ['pink'], sty: ['glam', 'y2k', 'festive'], w: 0,
    draw: () => P(bodice({ neck: 'strap', hem: 392, p: 2, flare: 30, hemCurve: 8 }), '#f59cc0', '#c04e80') + L([[138, 193], [133, 172]], '#c04e80', 1.6) + L([[162, 193], [167, 172]], '#c04e80', 1.6) + P([[150, 268], [128, 256], [126, 280, 1]], '#e0679b', '#a63a6a') + P([[150, 268], [172, 256], [174, 280, 1]], '#e0679b', '#a63a6a') + `<circle cx="150" cy="268" r="5" fill="#c04e80"/>` + L([[132, 330], [126, 380]], '#fff', 2, 'opacity=".5"') },
  { id: 'pinafore', cat: 'dresses', name: 'tartan pinafore + tee', col: ['cherry'], sty: ['preppy', 'cozy'], w: 1,
    draw: () => bothSleeves(172, 220, 2.5, '#fff', '#b39aa5') + P(bodice({ neck: 'crew', hem: 260, p: 2 }), '#fff', '#b39aa5') + P(bodice({ neck: 'strap', hem: 395, p: 3, flare: 22, hemCurve: 4 }).map(([x, y, c]) => [x, Math.max(y, 212), c]), 'url(#pPlaid)', '#3d0716') + L([[139, 213], [137, 175]], '#5a0b23', 4) + L([[161, 213], [163, 175]], '#5a0b23', 4) },
  { id: 'silverdress', cat: 'dresses', name: 'icy metallic dress', col: ['icy'], sty: ['glam', 'festive'], w: 0,
    draw: () => P(bodice({ neck: 'halter', hem: 400, p: 2, flare: 12, hemCurve: 4 }), 'url(#pSilver)', '#6f88a8') + L([[150, 318], [150, 400]], '#fff', 1.4, 'opacity=".6"') },

  // OUTERWEAR
  { id: 'puffer', cat: 'outer', name: 'pink puffer jacket', col: ['pink'], sty: ['sporty', 'y2k'], w: 3,
    draw: () => { const [a, b] = coatPanels({ hem: 304, p: 10, gap: 3, flare: 0 }); return bothSleeves(170, 372, 9, '#ff9ec4', '#c4517f', '#f07aa8') + [214, 250, 286, 330].map(y => L([[armO(y, 9), y], [armI(y, 9), y]], '#c4517f', 1.2) + L([[300 - armO(y, 9), y], [300 - armI(y, 9), y]], '#c4517f', 1.2)).join('') + P(a, '#ff9ec4', '#c4517f') + P(b, '#ff9ec4', '#c4517f') + [204, 236, 270].map(y => L([[tL(y, 10), y], [147, y + 2]], '#c4517f', 1.2) + L([[tR(y, 10), y], [153, y + 2]], '#c4517f', 1.2)).join('') + P([[122, 160], [150, 150], [178, 160], [176, 176], [150, 170], [124, 176]], '#ffb8d4', '#c4517f') } },
  { id: 'shearling', cat: 'outer', name: 'shearling aviator', col: ['neutral'], sty: ['cozy', 'edgy'], w: 3,
    draw: () => { const [a, b] = coatPanels({ hem: 318, p: 7, gap: 12 }); return bothSleeves(170, 368, 6, '#7a4a2c', '#4a2a17', 'url(#pSherpa)') + P(a, '#7a4a2c', '#4a2a17') + P(b, '#7a4a2c', '#4a2a17') + P([[138, 166], [114, 178], [126, 226], [138, 236, 1]], 'url(#pSherpa)', '#b9a58a') + P([[162, 166], [186, 178], [174, 226], [162, 236, 1]], 'url(#pSherpa)', '#b9a58a') + L([[tL(312, 7) + 2, 312], [138, 312]], '#f3e9da', 4) + L([[tR(312, 7) - 2, 312], [162, 312]], '#f3e9da', 4) } },
  { id: 'leocoat', cat: 'outer', name: 'leopard faux-fur coat', col: ['neutral'], sty: ['glam', 'edgy'], w: 3,
    draw: () => { const [a, b] = coatPanels({ hem: 430, p: 8, gap: 10, flare: 14 }); return bothSleeves(170, 368, 7, 'url(#pLeo)', '#6b4422', '#c99556') + P(a, 'url(#pLeo)', '#6b4422') + P(b, 'url(#pLeo)', '#6b4422') + fuzzyEdge([[124, 170], [132, 176], [138, 190], [140, 206], [140, 222], [172, 170], [166, 178], [161, 192], [160, 207], [160, 222], [116, 168], [184, 168], [150, 162]], 7, '#d9a76a', '#9b6a3c') } },
  { id: 'moto', cat: 'outer', name: 'black moto jacket', col: ['black'], sty: ['edgy'], w: 1,
    draw: () => { const [a, b] = coatPanels({ hem: 296, p: 5, gap: 10, flare: 0 }); return bothSleeves(170, 368, 4, '#221d25', '#000') + P(a, '#221d25', '#000') + P(b, '#221d25', '#000') + P([[140, 166], [122, 176], [132, 214], [140, 232, 1]], '#2e2833', '#000') + P([[160, 166], [178, 176], [168, 214], [160, 232, 1]], '#2e2833', '#000') + L([[168, 230], [178, 292]], '#c9c9d1', 1.6) + `<circle cx="134" cy="268" r="1.8" fill="#c9c9d1"/><circle cx="166" cy="268" r="1.8" fill="#c9c9d1"/>` } },
  { id: 'trench', cat: 'outer', name: 'camel long coat', col: ['neutral'], sty: ['preppy'], w: 2,
    draw: () => { const [a, b] = coatPanels({ hem: 458, p: 6, gap: 6, flare: 16 }); return bothSleeves(170, 368, 5, '#c8945e', '#7c5530') + P(a, '#c8945e', '#7c5530') + P(b, '#c8945e', '#7c5530') + P([[141, 166], [124, 174], [134, 222], [144, 238, 1]], '#b5844f', '#7c5530') + P([[159, 166], [176, 174], [166, 222], [156, 238, 1]], '#b5844f', '#7c5530') + P([[tL(272, 7), 266, 1], [tR(272, 7), 266, 1], [tR(272, 7), 276, 1], [tL(272, 7), 276, 1]], '#b5844f', '#7c5530') + [250, 290, 330].map(y => `<circle cx="138" cy="${y}" r="2.6" fill="#5e3f22"/><circle cx="162" cy="${y}" r="2.6" fill="#5e3f22"/>`).join('') } },
  { id: 'skijacket', cat: 'outer', name: 'white ski jacket', col: ['icy'], sty: ['sporty'], w: 3,
    draw: () => { const [a, b] = coatPanels({ hem: 318, p: 10, gap: 2, flare: 0 }); return bothSleeves(170, 372, 9, '#f7fbff', '#8ea9c6', '#bcd5ef') + P(a, '#f7fbff', '#8ea9c6') + P(b, '#f7fbff', '#8ea9c6') + L([[tL(230, 10), 230], [147, 232]], '#7fa6cf', 6) + L([[tR(230, 10), 230], [153, 232]], '#e2789a', 6) + P([[124, 156], [150, 146], [176, 156], [174, 176], [150, 170], [126, 176]], '#dfeaf6', '#8ea9c6') + L([[150, 170], [150, 318]], '#8ea9c6', 1.4) } },
  { id: 'denimjacket', cat: 'outer', name: 'sherpa denim jacket', col: ['denim'], sty: ['y2k', 'cozy'], w: 2,
    draw: () => { const [a, b] = coatPanels({ hem: 300, p: 6, gap: 12, flare: 0 }); return bothSleeves(170, 368, 5, 'url(#pDenim)', '#2f4d77', '#3f6290') + P(a, 'url(#pDenim)', '#2f4d77') + P(b, 'url(#pDenim)', '#2f4d77') + P([[140, 166], [118, 176], [128, 206], [138, 212, 1]], 'url(#pSherpa)', '#b9a58a') + P([[160, 166], [182, 176], [172, 206], [162, 212, 1]], 'url(#pSherpa)', '#b9a58a') + P([[tL(290, 6), 288, 1], [138, 288, 1], [138, 300, 1], [tL(300, 6), 300, 1]], '#3f6290', '#2f4d77') + P([[tR(290, 6), 288, 1], [162, 288, 1], [162, 300, 1], [tR(300, 6), 300, 1]], '#3f6290', '#2f4d77') + L([[124, 232], [138, 232]], '#e3b35a', 1, 'stroke-dasharray="2 2"') + L([[176, 232], [162, 232]], '#e3b35a', 1, 'stroke-dasharray="2 2"') } },

  // SHOES
  { id: 'uggs', cat: 'shoes', name: 'fluffy tan boots', col: ['neutral'], sty: ['cozy', 'y2k'], w: 2, bootTop: 540,
    draw: () => P(legPiece('L', 540, 7), '#c9925e', '#7c5530') + P(legPiece('R', 540, 7), '#c9925e', '#7c5530') + P([[legO(540, 9), 536, 1], [legI(540, 9), 536, 1], [legI(552, 8), 552, 1], [legO(552, 8), 552, 1]], '#f3e9da', '#b9a58a') + P(mir([[legO(540, 9), 536, 1], [legI(540, 9), 536, 1], [legI(552, 8), 552, 1], [legO(552, 8), 552, 1]]), '#f3e9da', '#b9a58a') },
  { id: 'kneeboots', cat: 'shoes', name: 'black heeled knee boots', col: ['black'], sty: ['glam', 'edgy'], w: 1, bootTop: 470,
    draw: () => ['L', 'R'].map(s => { const h = s === 'L' ? [[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]] : mir([[134, 672], [138, 690, 1], [141, 690, 1], [142, 672]]); return P(h, '#111', '#000') + P(legPiece(s, 470, 2.5), '#1c181f', '#000') }).join('') + L([[legO(476, 2) + 4, 476], [legO(620, 2) + 4, 620]], '#4a4452', 1.4) + L([[300 - legO(476, 2) - 4, 476], [300 - legO(620, 2) - 4, 620]], '#4a4452', 1.4) },
  { id: 'snowboots', cat: 'shoes', name: 'white snow boots', col: ['icy'], sty: ['sporty', 'cozy'], w: 2, bootTop: 575,
    draw: () => ['L', 'R'].map(s => P(legPiece(s, 575, 8, 3), '#f7fbff', '#8ea9c6') + P(s === 'L' ? footPts('L', 6).map(([x, y]) => [x, Math.max(y, 664)]) : footPts('R', 6).map(([x, y]) => [x, Math.max(y, 664)]), '#9cb8d6', '#6f88a8')).join('') + fuzzyEdge(span(legO(575, 10), legI(575, 10), 6).map(x => [x, 575]), 5, '#fff', '#bcd5ef') + fuzzyEdge(span(300 - legI(575, 10), 300 - legO(575, 10), 6).map(x => [x, 575]), 5, '#fff', '#bcd5ef') },
  { id: 'sneakers', cat: 'shoes', name: 'pink platform sneakers', col: ['pink'], sty: ['sporty', 'y2k'], w: 0,
    draw: () => ['L', 'R'].map(s => { const f = footPts(s, 4).map(([x, y]) => [x, Math.max(y, 630)]); const sole = s === 'L' ? [[121, 670], [149, 668], [149, 682, 1], [121, 684, 1]] : mir([[121, 670], [149, 668], [149, 682, 1], [121, 684, 1]]); return P(sole, '#fff', '#b54c78') + P(f, '#f59cc0', '#b54c78') + L(s === 'L' ? [[132, 648], [142, 646]] : mir([[132, 648], [142, 646]]), '#fff', 1.6) + L(s === 'L' ? [[131, 656], [143, 654]] : mir([[131, 656], [143, 654]]), '#fff', 1.6) }).join('') },
  { id: 'redheels', cat: 'shoes', name: 'cherry strappy heels', col: ['cherry'], sty: ['glam', 'festive'], w: 0,
    draw: () => ['L', 'R'].map(s => { const m = s === 'L' ? (a => a) : mir; return P(m([[138, 668], [140, 692, 1], [143, 692, 1], [144, 666]]), '#8e1530', '#4a0a22') + P(m([[126, 664], [131, 662], [139, 670], [140, 677, 1], [125, 678, 1], [123, 672]]), '#c4173f', '#6e0f25') + L(m([[130, 641], [145, 641]]), '#c4173f', 2.4) + L(m([[127, 664], [145, 650]]), '#c4173f', 2.2) }).join('') },
  { id: 'combat', cat: 'shoes', name: 'brown lace-up boots', col: ['neutral'], sty: ['edgy', 'cozy'], w: 1, bootTop: 590,
    draw: () => ['L', 'R'].map(s => { const sole = s === 'L' ? [[120, 672], [150, 670], [150, 682, 1], [120, 684, 1]] : mir([[120, 672], [150, 670], [150, 682, 1], [120, 684, 1]]); return P(sole, '#2b1a10', '#1a0e08') + P(legPiece(s, 590, 5), '#6b3a22', '#3a1f10') + [600, 612, 624, 636].map(y => L(s === 'L' ? [[132, y], [144, y + 4]] : mir([[132, y], [144, y + 4]]), '#e8d3b0', 1.2)).join('') }).join('') },
  { id: 'gogo', cat: 'shoes', name: 'white go-go boots', col: ['icy'], sty: ['y2k', 'glam'], w: 1, bootTop: 480,
    draw: () => ['L', 'R'].map(s => { const h = s === 'L' ? [[133, 672], [136, 688, 1], [142, 688, 1], [143, 672]] : mir([[133, 672], [136, 688, 1], [142, 688, 1], [143, 672]]); return P(h, '#dfe7f1', '#8ea9c6') + P(legPiece(s, 480, 3), '#fbfdff', '#8ea9c6') + L(s === 'L' ? [[legO(500, 3) + 4, 500], [legO(620, 3) + 3, 620]] : mir([[legO(500, 3) + 4, 500], [legO(620, 3) + 3, 620]]), '#fff', 2.6) }).join('') },

  // ACCESSORIES  (slot = only one per slot)
  { id: 'earmuffs', cat: 'acc', slot: 'head', name: 'fluffy earmuffs', col: ['pink'], sty: ['cozy', 'y2k'], w: 1, layer: 'top',
    draw: () => L([[112, 92], [118, 56], [150, 38], [182, 56], [188, 92]], '#c4517f', 4) + `<circle cx="112" cy="98" r="15" fill="url(#pFuzz)" stroke="#c4517f" stroke-width="1.6"/><circle cx="188" cy="98" r="15" fill="url(#pFuzz)" stroke="#c4517f" stroke-width="1.6"/>` },
  { id: 'beanie', cat: 'acc', slot: 'head', name: 'cherry pom beanie', col: ['cherry'], sty: ['cozy', 'sporty'], w: 1, layer: 'top',
    draw: () => P([[108, 80], [112, 54], [130, 38], [150, 34], [170, 38], [188, 54], [192, 80, 1]], '#b3203f', '#6e0f25') + span(118, 182, 8).map(x => L([[x, 44 + Math.abs(x - 150) * .3], [x * 1.04 - 6, 74]], '#8e1530', 1.2)).join('') + P([[106, 70, 1], [194, 70, 1], [196, 86, 1], [104, 86, 1]], '#8e1530', '#6e0f25') + span(110, 190, 6).map(x => L([[x, 72], [x, 84]], '#6e0f25', 1)).join('') + `<circle cx="150" cy="28" r="12" fill="#fff4f0" stroke="#d8c3c3"/><circle cx="146" cy="24" r="4" fill="#fff"/>` },
  { id: 'beret', cat: 'acc', slot: 'head', name: 'black beret', col: ['black'], sty: ['preppy', 'glam'], w: 0, layer: 'top',
    draw: () => `<ellipse cx="156" cy="56" rx="46" ry="17" transform="rotate(-12 156 56)" fill="#1e1a24" stroke="#000" stroke-width="1.6"/><path d="M118 66c10 6 50 4 72-8" stroke="#3b3447" stroke-width="2" fill="none"/><path d="M158 39l2-7" stroke="#1e1a24" stroke-width="4" stroke-linecap="round"/>` },
  { id: 'tiara', cat: 'acc', slot: 'head', name: 'sparkly tiara', col: ['gold'], sty: ['glam', 'festive'], w: 0, layer: 'top',
    draw: () => P([[118, 58], [126, 44], [134, 52], [142, 34], [150, 46], [158, 34], [166, 52], [174, 44], [182, 58], [170, 54], [150, 52], [130, 54]].map(([x, y]) => [x, y, 1]), '#e8c15a', '#9a6f1f') + `<circle cx="150" cy="47" r="3.2" fill="#e2577f" stroke="#fff"/><circle cx="142" cy="38" r="2" fill="#bcd5ef"/><circle cx="158" cy="38" r="2" fill="#bcd5ef"/>` },
  { id: 'scarfcream', cat: 'acc', slot: 'neck', name: 'chunky knit scarf', col: ['neutral'], sty: ['cozy'], w: 1, layer: 'mid',
    draw: () => P([[128, 156], [150, 162], [172, 156], [174, 172], [150, 182], [126, 172]], 'url(#pKnit)', '#a8916f') + P([[150, 172], [138, 176], [132, 250, 1], [152, 252, 1], [154, 178]], 'url(#pKnit)', '#a8916f') + [134, 139, 144, 149].map(x => L([[x, 252], [x - 1, 262]], '#c9b08a', 2)).join('') },
  { id: 'scarfplaid', cat: 'acc', slot: 'neck', name: 'tartan scarf', col: ['cherry'], sty: ['cozy', 'preppy'], w: 1, layer: 'mid',
    draw: () => P([[129, 156], [150, 162], [171, 156], [173, 170], [150, 178], [127, 170]], 'url(#pPlaid)', '#3d0716') + P([[160, 170], [170, 174], [176, 246, 1], [160, 248, 1]], 'url(#pPlaid)', '#3d0716') + P([[142, 172], [152, 172], [150, 234, 1], [136, 232, 1]], 'url(#pPlaid)', '#3d0716') + [162, 166, 170, 174].map(x => L([[x, 248], [x, 256]], '#a3183f', 1.6)).join('') },
  { id: 'heartchain', cat: 'acc', slot: 'jewel', name: 'heart pendant', col: ['gold'], sty: ['glam', 'y2k'], w: 0, layer: 'mid',
    draw: () => L([[140, 164], [143, 186], [150, 196], [157, 186], [160, 164]], '#d9aa46', 1.2) + `<path d="M150 210l-7-7a4 4 0 0 1 7-5 4 4 0 0 1 7 5z" fill="#e2577f" stroke="#d9aa46" stroke-width="1.4"/>` },
  { id: 'pearls', cat: 'acc', slot: 'jewel', name: 'pearl choker', col: ['icy'], sty: ['glam', 'preppy'], w: 0, layer: 'mid',
    draw: () => span(140, 160, 3.3).map(x => `<circle cx="${r1(x)}" cy="${r1(150 + Math.pow((x - 150) / 10, 2) * -2 + 2)}" r="2.3" fill="#fdfbf6" stroke="#c9c2b3" stroke-width=".7"/>`).join('') },
  { id: 'hoops', cat: 'acc', slot: 'ears', name: 'big gold hoops', col: ['gold'], sty: ['y2k', 'glam'], w: 0, layer: 'top',
    draw: () => `<circle cx="114" cy="118" r="9" fill="none" stroke="#e0b453" stroke-width="2.2"/><circle cx="186" cy="118" r="9" fill="none" stroke="#e0b453" stroke-width="2.2"/>` },
  { id: 'shades', cat: 'acc', slot: 'eyes', name: 'pink tinted shades', col: ['pink'], sty: ['y2k'], w: 0, layer: 'top',
    draw: () => `<rect x="122" y="88" width="25" height="16" rx="7" fill="#ff7fb0" fill-opacity=".55" stroke="#c4517f" stroke-width="2"/><rect x="153" y="88" width="25" height="16" rx="7" fill="#ff7fb0" fill-opacity=".55" stroke="#c4517f" stroke-width="2"/><path d="M147 94h6M122 94l-6-2M178 94l6-2" stroke="#c4517f" stroke-width="2"/><path d="M127 92l5-2M158 92l5-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` },
  { id: 'mittens', cat: 'acc', slot: 'hands', name: 'snowflake mittens', col: ['icy'], sty: ['cozy', 'sporty'], w: 1, layer: 'hands',
    draw: () => [0, 1].map(i => { const m = i ? mir : (a => a); return P(m([[86, 372, 1], [104, 372, 1], [106, 396], [102, 414], [94, 418], [86, 410], [84, 394]]), '#bcd5ef', '#6f88a8') + P(m([[85, 368, 1], [105, 368, 1], [105, 378, 1], [85, 378, 1]]), '#fff', '#6f88a8') + `<text x="${i ? 205 : 95}" y="402" text-anchor="middle" font-size="9" fill="#fff">❄</text>` }).join('') },
  { id: 'shoulderbag', cat: 'acc', slot: 'bag', name: 'brown shoulder bag', col: ['neutral'], sty: ['cozy', 'preppy'], w: 0, layer: 'bag',
    draw: () => L([[194, 176], [214, 260], [222, 330]], '#5b3a22', 2.6) + P([[200, 330, 1], [246, 330, 1], [248, 372, 1], [198, 372, 1]], '#7a4a2c', '#4a2a17') + P([[200, 330, 1], [246, 330, 1], [242, 350], [204, 350]], '#8e5a36', '#4a2a17') + `<rect x="219" y="344" width="8" height="8" fill="#e0b453"/>` },
  { id: 'baguette', cat: 'acc', slot: 'bag', name: 'pink mini baguette', col: ['pink'], sty: ['y2k', 'glam'], w: 0, layer: 'bag',
    draw: () => L([[200, 398], [212, 380], [228, 396]], '#c4517f', 2.6) + P([[192, 396, 1], [240, 396, 1], [238, 422, 1], [194, 422, 1]], '#f59cc0', '#b54c78') + P([[192, 396, 1], [240, 396, 1], [236, 410], [196, 410]], '#f7b2cf', '#b54c78') + `<text x="216" y="420" text-anchor="middle" font-size="8" font-weight="900" fill="#fff">♡</text>` },
  { id: 'quilted', cat: 'acc', slot: 'bag', name: 'black quilted chain bag', col: ['black'], sty: ['glam'], w: 0, layer: 'bag',
    draw: () => L([[200, 396], [214, 374], [232, 392]], '#d9aa46', 2, 'stroke-dasharray="3 1.5"') + P([[192, 392, 1], [238, 392, 1], [238, 432, 1], [192, 432, 1]], 'url(#pQuilt)', '#000') + P([[192, 392, 1], [238, 392, 1], [215, 410]], '#26212a', '#000') + `<rect x="211" y="406" width="8" height="6" rx="1" fill="#d9aa46"/>` },
  // ---- new winter pieces ----
  { id: 'fairisle', cat: 'tops', name: 'snowflake sweater', col: ['icy'], sty: ['cozy', 'preppy'], w: 2, draw: WEAR.fairisle },
  { id: 'fuzzycrop', cat: 'tops', name: 'fuzzy pink crop sweater', col: ['pink'], sty: ['cozy', 'y2k'], w: 1, draw: WEAR.fuzzycrop },
  { id: 'velvetcorset', cat: 'tops', name: 'red velvet corset', col: ['cherry'], sty: ['glam', 'festive'], w: 0, draw: WEAR.velvetcorset },
  { id: 'sequintop', cat: 'tops', name: 'silver sequin top', col: ['icy'], sty: ['glam', 'festive'], w: 0, draw: WEAR.sequintop },
  { id: 'leomini', cat: 'bottoms', name: 'leopard mini skirt', col: ['neutral'], sty: ['glam', 'edgy'], w: 0, draw: WEAR.leomini },
  { id: 'skater', cat: 'bottoms', name: 'white skater skirt', col: ['icy'], sty: ['sporty', 'y2k'], w: 0, draw: WEAR.skater },
  { id: 'leatherflares', cat: 'bottoms', name: 'black leather flares', col: ['black'], sty: ['edgy', 'glam'], w: 1, draw: WEAR.leatherflares },
  { id: 'santadress', cat: 'dresses', name: 'red velvet fur-trim dress', col: ['cherry'], sty: ['festive', 'glam'], w: 1, draw: WEAR.santadress },
  { id: 'goldmini', cat: 'dresses', name: 'gold sequin mini', col: ['gold'], sty: ['glam', 'festive'], w: 0, draw: WEAR.goldmini },
  { id: 'furcoat', cat: 'outer', name: 'white faux fur coat', col: ['icy'], sty: ['glam', 'cozy'], w: 3, draw: WEAR.furcoat },
  { id: 'leojacket', cat: 'outer', name: 'leopard fur jacket', col: ['neutral'], sty: ['glam', 'edgy'], w: 2, draw: WEAR.leojacket },
  { id: 'furshrug', cat: 'outer', name: 'pink fur shrug', col: ['pink'], sty: ['glam', 'y2k'], w: 1, draw: WEAR.furshrug },
  { id: 'camelfur', cat: 'outer', name: 'camel coat + fur collar', col: ['neutral'], sty: ['preppy', 'glam'], w: 3, draw: WEAR.camelfur },
  { id: 'furboots', cat: 'shoes', name: 'fluffy white boots', col: ['icy'], sty: ['cozy', 'y2k'], w: 2, bootTop: 556, draw: WEAR.furboots },
  { id: 'leoboots', cat: 'shoes', name: 'leopard heeled boots', col: ['neutral'], sty: ['glam', 'edgy'], w: 1, bootTop: 486, draw: WEAR.leoboots },
  { id: 'skates', cat: 'shoes', name: 'white ice skates', col: ['icy'], sty: ['sporty'], w: 0, bootTop: 596, draw: WEAR.skates },
  { id: 'furhat', cat: 'acc', slot: 'head', name: 'white fur hat', col: ['icy'], sty: ['glam', 'cozy'], w: 1, layer: 'top', draw: WEAR.furhat },
  { id: 'stole', cat: 'acc', slot: 'neck', name: 'faux fur stole', col: ['icy'], sty: ['glam', 'festive'], w: 1, layer: 'mid', draw: WEAR.stole },
  { id: 'leobag', cat: 'acc', slot: 'bag', name: 'leopard handbag', col: ['neutral'], sty: ['glam'], w: 0, layer: 'bag', draw: WEAR.leobag },
];
const BY_ID = Object.fromEntries(WARDROBE.map(i => [i.id, i]));


/* ---------- themes ---------- */
const THEMES = [
  { id: 'snow', icon: '❄', name: 'Snow Day', blurb: 'snowball fight at the park, then hot cocoa!', warm: 6, sty: ['cozy', 'sporty'], col: ['icy', 'pink', 'neutral', 'cherry'] },
  { id: 'pumpkin', icon: '🎃', name: 'Pumpkin Patch', blurb: 'hayrides, apple cider + cute fall pics', warm: 4, sty: ['cozy', 'preppy'], col: ['neutral', 'cherry', 'green', 'denim'] },
  { id: 'holiday', icon: '🎄', name: 'Holiday Party', blurb: 'mistletoe, music + a sparkly entrance', warm: 2, sty: ['glam', 'festive'], col: ['cherry', 'gold', 'black', 'green', 'icy'] },
  { id: 'cafe', icon: '☕', name: 'Café Date', blurb: 'peppermint lattes with your crush ♡', warm: 4, sty: ['cozy', 'preppy', 'y2k'], col: ['pink', 'neutral', 'cherry', 'denim'] },
  { id: 'ski', icon: '⛷', name: 'Ski Trip', blurb: 'first time on the slopes — stay warm!', warm: 8, sty: ['sporty', 'cozy'], col: ['icy', 'pink', 'black', 'cherry'] },
  { id: 'nye', icon: '✨', name: "New Year's Eve", blurb: 'countdown, confetti + the midnight kiss', warm: 2, sty: ['glam', 'festive', 'edgy'], col: ['black', 'gold', 'icy', 'cherry'] },
  { id: 'mall', icon: '🛍', name: 'Mall Hangout', blurb: 'food court, photo booth + gossip', warm: 3, sty: ['y2k', 'sporty', 'glam'], col: ['pink', 'denim', 'icy', 'black'] },
];

/* ---------- state ---------- */
const BLANK = () => ({ skin: 'peach', hair: 'waves', hairColor: 'blonde', bangs: 'none', hl: 'none', eyes: EYES[0].id, shadow: 'none', lips: LIPS[2].id, tops: null, bottoms: null, dresses: null, outer: null, shoes: null, acc: {} });
let S = BLANK();
let theme = THEMES[Math.floor(Math.random() * THEMES.length)];
let mood = 'idle';

/* ---------- drawing the doll ---------- */
const $ = id => document.getElementById(id);
function skin() { return SKIN.find(s => s.id === S.skin) }
const hairState = () => ({ hair: S.hair, color: S.hairColor, bangs: S.bangs, hl: S.hl, bling: 'none' });

function bodySVG() {
  const k = skin();
  const left = [...span(160, 188, 4).map(y => [tL(y), y]), ...span(196, 345, 10).map(y => [tL(y), y]), ...span(355, 636, 14).map(y => [legO(y), y]), [legO(642) , 642, 1], [legI(642), 642, 1], ...span(636, 356, 14).map(y => [legI(y), y]), [150, 352, 1]];
  const torso = [...left, ...mir(left.slice(0, -1)).reverse()];
  const arm = side => { let p = [...span(168, 414, 12).map(y => [armO(y), y]), [A_CX(418), 419], ...span(414, 196, 12).map(y => [armI(y), y])]; return side === 'R' ? mir(p) : p };
  const sh = k.s;
  return `<g id="body">
    ${P(arm('L'), k.c, sh)}${P(arm('R'), k.c, sh)}
    ${P(footPts('L'), k.c, sh)}${P(footPts('R'), k.c, sh)}
    <path d="M141 118V170H159V118Z" fill="${k.c}" stroke="${sh}" stroke-width="1.8"/>
    ${P(torso, k.c, sh)}
    ${L([[141, 158], [150, 164], [159, 158]], sh, 1, 'opacity=".5"')}
    ${L([[136, 230], [144, 236]], sh, 1, 'opacity=".45"')}${L([[164, 230], [156, 236]], sh, 1, 'opacity=".45"')}
    ${L([[150, 270], [150, 282]], sh, 1, 'opacity=".4"')}
    ${L([[132, 485], [138, 488]], sh, 1, 'opacity=".4"')}${L([[168, 485], [162, 488]], sh, 1, 'opacity=".4"')}
    <!-- basics: white cami + shorts -->
    ${L([[138, 193], [133, 172]], '#e9e2ea', 1.4)}${L([[162, 193], [167, 172]], '#e9e2ea', 1.4)}
    ${P(bodice({ neck: 'strap', hem: 286, p: .5 }), '#fff', '#d9cbd8')}
    ${P(pants({ waist: 292, hem: 368, p: .8, flare: 0 }), '#fff', '#d9cbd8')}
  </g>`;
}
function headSVG(front) {
  const k = skin(), hp = hairParts(hairState(), 'd');
  if (!front) return hp.back;
  return `<ellipse cx="116" cy="98" rx="5" ry="9" fill="${k.c}" stroke="${k.s}" stroke-width="1.5"/><ellipse cx="184" cy="98" rx="5" ry="9" fill="${k.c}" stroke="${k.s}" stroke-width="1.5"/>
    <path d="M150 50C172 50 184 68 184 92C184 114 170 132 150 134C130 132 116 114 116 92C116 68 128 50 150 50Z" fill="${k.c}" stroke="${k.s}" stroke-width="1.8"/>
    <g id="face">${faceSVG()}</g>` + hp.front;
}
function faceSVG() {
  const k = skin();
  const sh = SHADOW.find(x => x.id === S.shadow);
  const blush = `<ellipse cx="128" cy="112" rx="10" ry="6" fill="url(#gBlush)"/><ellipse cx="172" cy="112" rx="10" ry="6" fill="url(#gBlush)"/>`;
  const nose = `<path d="M150 102q-1 7-4 9q3 2 7 0" fill="none" stroke="${k.s}" stroke-width="1.3" stroke-linecap="round"/>`;
  const eye = (cx, flip) => {
    const f = flip ? -1 : 1;
    return `${sh.id !== 'none' ? `<ellipse cx="${cx}" cy="90" rx="13" ry="7" fill="${sh.c}" opacity=".6"/>` : ''}
      <path d="M${cx - 11} 95Q${cx} 84 ${cx + 11} 95Q${cx} 103 ${cx - 11} 95Z" fill="#fff" stroke="#3a2230" stroke-width="1"/>
      <circle cx="${cx + f * .5}" cy="94.5" r="5.6" fill="${S.eyes}"/><circle cx="${cx + f * .5}" cy="94.5" r="2.6" fill="#140a10"/><circle cx="${cx + f * 2.5}" cy="92.5" r="1.6" fill="#fff"/>
      <path d="M${cx - 12} 95Q${cx} 83 ${cx + 12} 94" fill="none" stroke="#1a0d14" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M${flip ? cx - 12 : cx + 12} 94l${f * 4}-4M${flip ? cx - 9 : cx + 9} 89.5l${f * 3}-4" stroke="#1a0d14" stroke-width="1.6" stroke-linecap="round"/>`;
  };
  if (mood === 'happy') {
    return `<path d="M127 80q9-5 17 0M156 80q9-5 17 0" stroke="#5a3a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M125 96Q136 84 147 96M153 96Q164 84 175 96" stroke="#1a0d14" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${blush}${blush}${nose}
      <path d="M138 116Q150 121 162 116Q159 132 150 133Q141 132 138 116Z" fill="#7a1430" stroke="${S.lips}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M141 118Q150 121 159 118L158 121Q150 123 142 121Z" fill="#fff"/>`;
  }
  if (mood === 'sad') {
    return `<path d="M127 84q9-1 16-7M157 77q7 6 16 7" stroke="#5a3a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      ${eye(136, true)}${eye(164, false)}
      <path d="M126 99q10 4 20 0M154 99q10 4 20 0" stroke="#9cc4ec" stroke-width="2" fill="none" opacity=".9"/>
      ${blush}${nose}
      <path d="M141 126Q150 117 159 126Q150 123 141 126Z" fill="${S.lips}" stroke="${S.lips}" stroke-width="2" stroke-linejoin="round"/>
      <g class="tears">
        <path d="M131 101q-2 18 1 34" stroke="#8fc0ef" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
        <path d="M169 101q2 18-1 34" stroke="#8fc0ef" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
        <path class="drop d1" d="M132 136q-4 6 0 8q4-2 0-8z" fill="#8fc0ef"/>
        <path class="drop d2" d="M168 136q-4 6 0 8q4-2 0-8z" fill="#8fc0ef"/>
        <path class="drop d3" d="M131 136q-3 5 0 7q3-2 0-7z" fill="#bcd5ef"/>
      </g>`;
  }
  return `<path d="M126 80q10-6 18-1M156 79q8-5 18 1" stroke="#5a3a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${eye(136, true)}${eye(164, false)}${blush}${nose}
    <path d="M140 119Q145 116 150 118Q155 116 160 119Q156 126 150 126Q144 126 140 119Z" fill="${S.lips}" stroke="${S.lips}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M141 119.5Q150 121.5 159 119.5" stroke="#6a1030" stroke-width="1" fill="none"/>
    <path d="M144 122q3 1.6 5 1" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8" stroke-linecap="round"/>`;
}

function render() {
  const ctx = { bootTop: S.shoes && BY_ID[S.shoes].bootTop ? BY_ID[S.shoes].bootTop : null };
  const it = id => id ? BY_ID[id].draw(ctx) : '';
  const acc = layer => Object.values(S.acc).filter(Boolean).map(id => BY_ID[id]).filter(i => i.layer === layer).map(i => i.draw(ctx)).join('');
  const longCoat = S.outer && ['leocoat', 'trench'].includes(S.outer);
  const svg = `
    ${headSVG(false)}
    ${bodySVG()}
    ${S.dresses ? '' : it(S.bottoms)}
    ${it(S.shoes)}
    ${S.dresses ? it(S.dresses) : it(S.tops)}
    ${longCoat ? '' : acc('mid')}
    ${it(S.outer)}
    ${longCoat ? acc('mid') : ''}
    ${acc('hands')}
    ${headSVG(true)}
    ${acc('top')}
    ${acc('bag')}`;
  $('doll').innerHTML = svg;
}

/* ---------- picker UI ---------- */
function thumbSVG(markup, pad = 6) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('class', 'thumb'); s.innerHTML = markup;
  $('measure').appendChild(s);
  let b; try { b = s.getBBox() } catch (_) { b = { x: 0, y: 0, width: 300, height: 720 } }
  $('measure').removeChild(s);
  const side = Math.max(b.width, b.height) + pad * 2;
  s.setAttribute('viewBox', `${r1(b.x + b.width / 2 - side / 2)} ${r1(b.y + b.height / 2 - side / 2)} ${r1(side)} ${r1(side)}`);
  return s;
}
function tile(label, svgEl, on, onClick, extraClass = '') {
  const b = document.createElement('button');
  b.className = 'tile ' + extraClass + (on ? ' on' : ''); b.title = label; b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (svgEl) b.appendChild(svgEl);
  b.onclick = onClick; return b;
}
function hairThumb(id) {
  const hp = hairParts({ ...hairState(), hair: id, bangs: 'none', hl: 'none' }, 't' + id);
  return thumbSVG(hp.back + `<path d="M150 50C172 50 184 68 184 92C184 114 170 132 150 134C130 132 116 114 116 92C116 68 128 50 150 50Z" fill="#fff" stroke="#e2c8d2" stroke-width="1.5"/>` + hp.front, 4);
}
function buildPickers() {
  const sec = (id, items) => { const el = $(id); el.innerHTML = ''; items.forEach(t => el.appendChild(t)) };
  sec('pickHair', HAIR_STYLES.map(h => tile(h.n, hairThumb(h.id), S.hair === h.id, () => { S.hair = h.id; changed() })));
  sec('pickHairColor', HAIR_COLORS.map(c => { const b = tile('hair: ' + c.n, null, S.hairColor === c.id, () => { S.hairColor = c.id; changed() }, 'swatch small'); b.style.background = c.c; return b }));
  sec('pickBangs', BANGS.map(x => { const b = tile(x.n, null, S.bangs === x.id, () => { S.bangs = x.id; changed() }, 'chip'); b.textContent = x.n; return b }));
  sec('pickHl', HIGHLIGHTS.map(x => { const b = tile(x.n, null, S.hl === x.id, () => { S.hl = x.id; changed() }, 'swatch small'); b.style.background = x.c ? `repeating-linear-gradient(90deg,${hc(S.hairColor).c} 0 3px,${x.c} 3px 6px)` : hc(S.hairColor).c; if (x.id === 'none') b.textContent = '∅'; return b }));
  ['tops', 'bottoms', 'dresses', 'outer', 'shoes'].forEach(cat => {
    sec('pick-' + cat, WARDROBE.filter(i => i.cat === cat).map(i => tile(i.name, thumbSVG(i.draw({ bootTop: null })), S[cat] === i.id, () => wear(i))));
  });
  sec('pick-acc', WARDROBE.filter(i => i.cat === 'acc').map(i => tile(i.name, thumbSVG(i.draw({})), S.acc[i.slot] === i.id, () => wear(i))));
  sec('pickSkin', SKIN.map(k => { const b = tile('skin: ' + k.id, null, S.skin === k.id, () => { S.skin = k.id; changed() }, 'swatch'); b.style.background = k.c; return b }));
  const sw = (list, key, lab) => list.map(x => { const b = tile(lab + ': ' + x.n, null, S[key] === x.id, () => { S[key] = x.id; changed() }, 'swatch small'); b.style.background = x.c || x.id; if (x.id === 'none') b.textContent = '∅'; return b });
  sec('pickEyes', sw(EYES, 'eyes', 'eyes'));
  sec('pickShadow', sw(SHADOW, 'shadow', 'eyeshadow'));
  sec('pickLips', sw(LIPS, 'lips', 'lips'));
}
function wear(i) {
  if (i.cat === 'acc') { S.acc[i.slot] = S.acc[i.slot] === i.id ? null : i.id }
  else {
    S[i.cat] = S[i.cat] === i.id ? null : i.id;
    if (i.cat === 'dresses' && S.dresses) { S.tops = null; S.bottoms = null }
    if ((i.cat === 'tops' || i.cat === 'bottoms') && S[i.cat]) S.dresses = null;
  }
  tone(900 + Math.random() * 300, .05);
  changed();
}
function changed() { if (mood !== 'idle') setMood('idle'); hideResult(); render(); buildPickers() }

/* ---------- theme ---------- */
function showTheme() {
  $('themeIcon').textContent = theme.icon; $('themeName').textContent = theme.name; $('themeBlurb').textContent = theme.blurb;
}
$('newTheme').onclick = () => { let t; do { t = THEMES[Math.floor(Math.random() * THEMES.length)] } while (t === theme); theme = t; showTheme(); hideResult(); setMood('idle') };

/* ---------- scoring ---------- */
function rate() {
  const worn = [S.tops, S.bottoms, S.dresses, S.outer, S.shoes, ...Object.values(S.acc)].filter(Boolean).map(id => BY_ID[id]);
  const clothes = worn.filter(i => i.cat !== 'acc');
  const accs = worn.filter(i => i.cat === 'acc');
  const tips = [];
  // 1. complete outfit (30)
  let complete = 0;
  const covered = S.dresses || (S.tops && S.bottoms);
  if (covered) complete += 20; else if (S.tops || S.bottoms) { complete += 8; tips.push(S.tops ? 'she needs a bottom! pants or a skirt ♡' : 'she needs a top!') } else tips.push('she’s still in her pjs — pick a top + bottom or a dress!');
  if (S.shoes) complete += 10; else tips.push('don’t forget shoes!! her toes are freezing');
  // 2. weather (20)
  const warmth = worn.reduce((a, i) => a + (i.w || 0), 0);
  const diff = warmth - theme.warm;
  let weather = Math.max(0, 20 - Math.abs(diff) * (diff < 0 ? 4 : 2.5));
  if (diff <= -3) tips.push(`way too cold for ${theme.name.toLowerCase()}! add a coat, scarf or boots ❄`);
  else if (diff < 0) tips.push('a little chilly... one more cozy layer?');
  else if (diff >= 4) tips.push('she’s melting! too many warm layers for this');
  // 3. vibe (25)
  const vibeHits = clothes.length ? clothes.reduce((a, i) => a + (i.sty.some(s => theme.sty.includes(s)) ? 1 : 0), 0) / clothes.length : 0;
  let vibe = Math.round(vibeHits * 25);
  if (clothes.length && vibeHits < .5) tips.push(`not really the ${theme.name.toLowerCase()} vibe — try something more ${theme.sty.slice(0, 2).join(' or ')}`);
  // 4. colors (15)
  const basics = ['neutral', 'black', 'denim'];
  const fams = new Set(worn.flatMap(i => i.col).filter(c => !basics.includes(c)));
  let colors = fams.size <= 2 ? 15 : fams.size === 3 ? 8 : 2;
  if (fams.size >= 3) tips.push('too many colors fighting each other — keep it to 2 main colors');
  if (worn.some(i => i.col.some(c => theme.col.includes(c)))) colors = Math.min(15, colors + 2);
  // 5. accessories (10)
  let accScore = accs.length === 0 ? 3 : accs.length <= 3 ? 10 : 6;
  if (!accs.length) tips.push('add an accessory or two for extra sparkle ✦');
  if (accs.length >= 5) tips.push('slightly over-accessorized hehe');
  let total = complete + weather + vibe + colors + accScore;
  if (!covered) total = Math.min(total, 35);
  if (S.shadow !== 'none' && covered) total += 2;
  total = Math.max(0, Math.min(100, Math.round(total)));
  return { total, tips, warmth };
}
function hideResult() { $('result').classList.add('hidden') }
function setMood(m) {
  mood = m;
  const stage = $('dollWrap');
  stage.classList.remove('happy', 'sad'); void stage.offsetWidth;
  if (m !== 'idle') stage.classList.add(m);
  const face = document.getElementById('face'); if (face) face.innerHTML = faceSVG();
  $('fx').innerHTML = '';
  if (m === 'happy') { for (let i = 0; i < 16; i++) { const s = document.createElement('span'); s.textContent = ['♡', '✦', '❄', '💖', '✧'][i % 5]; s.style.cssText = `left:${10 + Math.random() * 80}%;top:${20 + Math.random() * 60}%;animation-delay:${Math.random() * 1.2}s;font-size:${14 + Math.random() * 18}px`; $('fx').appendChild(s) } }
  if (m === 'sad') { const c = document.createElement('div'); c.className = 'cloud'; c.innerHTML = '☁<i></i><i></i><i></i><i></i><i></i>'; $('fx').appendChild(c) }
}
$('rateBtn').onclick = () => {
  const r = rate();
  const good = r.total >= 65;
  $('result').classList.remove('hidden');
  $('result').classList.toggle('bad', !good);
  $('verdict').textContent = good ? (r.total >= 90 ? 'ICONIC!!' : r.total >= 78 ? 'so cute!!' : 'cute! ♡') : (r.total >= 45 ? 'hmm... not quite' : 'fashion emergency!!');
  $('tips').innerHTML = (good && r.total >= 90 ? ['she LOVES it — this is a whole moment ♡'] : r.tips.slice(0, 3)).map(t => `<li>${t}</li>`).join('') || '<li>perfect for ' + theme.name.toLowerCase() + ' ♡</li>';
  $('stars').textContent = '★★★★★'.slice(0, Math.max(1, Math.round(r.total / 20))) + '☆☆☆☆☆'.slice(0, 5 - Math.max(1, Math.round(r.total / 20)));
  // count up
  const bar = $('meterFill'), num = $('pct'); let n = 0; bar.style.width = '0%';
  setMood('idle');
  const step = () => { n = Math.min(r.total, n + Math.max(1, Math.round(r.total / 30))); num.textContent = n + '%'; bar.style.width = n + '%'; if (n < r.total) { tone(500 + n * 8, .03); requestAnimationFrame(() => setTimeout(step, 22)) } else { setMood(good ? 'happy' : 'sad'); good ? GameSound.win(r.total >= 95 ? 'Perfect!' : undefined) : GameSound.lose(r.total < 40 ? 'Oh no!' : undefined) } };
  step();
};
$('closeResult').onclick = () => { hideResult(); setMood('idle') };

/* ---------- buttons ---------- */
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
$('randomBtn').onclick = () => {
  const cat = c => WARDROBE.filter(i => i.cat === c);
  S.hair = pick(HAIR_STYLES).id; S.hairColor = pick(HAIR_COLORS).id; S.bangs = pick(BANGS).id; S.hl = Math.random() < .3 ? pick(HIGHLIGHTS).id : 'none'; S.skin = pick(SKIN).id; S.eyes = pick(EYES).id; S.lips = pick(LIPS).id; S.shadow = pick(SHADOW).id;
  if (Math.random() < .35) { S.dresses = pick(cat('dresses')).id; S.tops = S.bottoms = null } else { S.dresses = null; S.tops = pick(cat('tops')).id; S.bottoms = pick(cat('bottoms')).id }
  S.outer = Math.random() < .6 ? pick(cat('outer')).id : null;
  S.shoes = pick(cat('shoes')).id; S.acc = {};
  WARDROBE.filter(i => i.cat === 'acc' && Math.random() < .25).forEach(i => S.acc[i.slot] = i.id);
  tone(1200, .08); changed();
};
$('resetBtn').onclick = () => { const keep = { skin: S.skin, hair: S.hair, hairColor: S.hairColor, bangs: S.bangs, hl: S.hl }; S = { ...BLANK(), ...keep }; changed() };
$('saveBtn').onclick = () => {
  const src = $('dollSvg').cloneNode(true);
  src.setAttribute('width', 600); src.setAttribute('height', 1440);
  const defs = document.createElementNS(NS, 'defs'); defs.innerHTML = DEFS; src.insertBefore(defs, src.firstChild);
  const xml = new XMLSerializer().serializeToString(src);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 900; c.height = 1560; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1560); g.addColorStop(0, '#fbe3ea'); g.addColorStop(1, '#dce9f7'); x.fillStyle = g; x.fillRect(0, 0, 900, 1560);
    x.fillStyle = '#fff'; for (let i = 0; i < 140; i++) { x.beginPath(); x.arc(Math.random() * 900, Math.random() * 1560, 1 + Math.random() * 3, 0, 7); x.fill() }
    x.drawImage(img, 150, 40, 600, 1440);
    x.fillStyle = '#8a1538'; x.font = 'italic bold 52px Georgia'; x.textAlign = 'center'; x.fillText('thesweetcherry ♡ ' + theme.name.toLowerCase(), 450, 1530);
    const a = document.createElement('a'); a.download = 'my-sweetcherry-look.png'; a.href = c.toDataURL('image/png'); a.click();
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
};

/* ---------- init ---------- */
document.getElementById('defs').innerHTML = DEFS;
GameSound.init('snow');
showTheme(); render(); buildPickers();
window.__dress = { set: o => { Object.assign(S, o); changed() }, theme: id => { theme = THEMES.find(t => t.id === id) || theme; showTheme() } };
})();
