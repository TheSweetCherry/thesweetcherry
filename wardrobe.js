/* wardrobe.js: names, colours, vibes and warmth for every piece, the themes, and the (brutal) judges.
   Shared by Get Ready With Me (makeover.html) and Winter Dress Up (dressup.html). */
(function () {
  // [name, colour families, vibe tags, warmth 0-3]
  const M = {
    // ---------- tops ----------
    'top-g01': ['red velvet fur tube + opera gloves', ['red', 'black'], ['party', 'festive', 'glam', 'fur'], 1],
    'top-g02': ['black lace-up corset', ['black'], ['party', 'edgy', 'glam'], 0],
    'top-g03': ['hot pink sequin halter + fur shrug', ['pink', 'black'], ['party', 'glam', 'sparkle', 'fur'], 1],
    'top-g04': ['gold satin tie-front top', ['gold'], ['party', 'glam', 'sparkle'], 0],
    'top-g05': ['pink tee + fishnet sleeves', ['pink', 'black'], ['street', 'cute', 'edgy'], 1],
    'top-g06': ['white heart baby tee', ['white', 'red'], ['cute', 'street', 'casual'], 1],
    'top-g07': ['black rose crop tee', ['black', 'red'], ['street', 'edgy', 'casual'], 1],
    'top-g08': ['pink striped halter', ['pink', 'white'], ['cute', 'summer', 'casual'], 0],
    'top-g09': ['cream cable cardigan', ['cream', 'icy'], ['cozy', 'cute', 'casual'], 2],
    'top-g10': ['suede jacket with fur collar', ['brown', 'cream'], ['cozy', 'street', 'fur'], 3],
    'top-g11': ['burgundy track jacket + tiger tee', ['burgundy', 'gold'], ['sporty', 'street', 'leopard'], 2],
    'top-g12': ['long lilac fur coat', ['lilac', 'icy'], ['glam', 'cozy', 'fur', 'sparkle'], 3],
    'top-sep11': ['cable cardigan with fur hood', ['brown', 'cream'], ['cozy', 'fur', 'casual'], 3],
    'top-sep12': ['purple off-shoulder knit + corset', ['purple', 'lilac'], ['cute', 'boho', 'cozy'], 2],
    'top-sep13': ['pink fluffy fur sweater', ['pink'], ['cozy', 'glam', 'fur', 'cute'], 3],
    'top-sep14': ['ruffled chiffon blouse', ['pink', 'lilac'], ['boho', 'cute', 'glam'], 1],
    'top-sep21': ['rose blouse with lace sleeves', ['cream', 'red'], ['cute', 'glam', 'dinner'], 1],
    'top-sep22': ['pink lace halter', ['pink', 'cream'], ['party', 'cute', 'glam'], 0],
    'top-sep23': ['hot pink sequin tube', ['pink'], ['party', 'sparkle', 'street'], 0],
    'top-sep24': ['leopard babydoll halter', ['brown', 'gold'], ['leopard', 'street', 'party'], 0],
    'top-sep31': ['leopard lace cami', ['brown', 'gold'], ['leopard', 'street', 'edgy'], 0],
    'top-sep32': ['long suede coat with shaggy fur', ['brown', 'cream'], ['cozy', 'boho', 'fur', 'street'], 3],
    'top-sep33': ['denim jacket with fur collar + plaid top', ['icy', 'pink'], ['street', 'cute', 'fur'], 2],
    'top-sep34': ['yellow floral crop top', ['gold', 'pink'], ['summer', 'cute', 'boho'], 0],
    // ---------- bottoms ----------
    'bottom-g01': ['red fur-trim mini skirt', ['red'], ['party', 'festive', 'fur'], 0],
    'bottom-g02': ['cream tulle maxi skirt', ['cream', 'black'], ['glam', 'party'], 1],
    'bottom-g03': ['lilac satin mini', ['lilac', 'pink'], ['party', 'glam'], 0],
    'bottom-g04': ['white flares with gold swirls', ['white', 'gold'], ['glam', 'street', 'party'], 1],
    'bottom-g05': ['tutu over patched flares', ['blue', 'pink'], ['street', 'cute', 'edgy'], 1],
    'bottom-g06': ['pink ruffle mini', ['pink'], ['cute', 'party'], 0],
    'bottom-g07': ['striped cargo capris', ['blue', 'white'], ['street', 'sporty', 'casual'], 1],
    'bottom-g08': ['white flower capris', ['white', 'pink'], ['cute', 'summer', 'casual'], 1],
    'bottom-g09': ['dark low-rise jeans', ['navy'], ['street', 'casual', 'cozy'], 2],
    'bottom-g10': ['cream flares', ['cream'], ['casual', 'cozy', 'street'], 2],
    'bottom-g11': ['burgundy track pants', ['burgundy', 'gold'], ['sporty', 'street'], 2],
    'bottom-g12': ['silver star jeans', ['grey'], ['street', 'sparkle', 'glam'], 2],
    'bottom-sep11': ['light flared jeans', ['blue'], ['casual', 'street', 'cozy'], 2],
    'bottom-sep12': ['pleated denim mini + belt', ['blue', 'brown'], ['cute', 'street'], 0],
    'bottom-sep13': ['leopard mini with ring belt', ['brown', 'gold'], ['leopard', 'glam', 'party'], 0],
    'bottom-sep14': ['raspberry floral maxi skirt', ['pink', 'burgundy'], ['boho', 'glam'], 1],
    'bottom-sep21': ['burgundy rose mesh maxi', ['burgundy', 'red'], ['glam', 'dinner', 'cute'], 1],
    'bottom-sep22': ['champagne sequin midi', ['gold', 'cream'], ['party', 'glam', 'sparkle'], 1],
    'bottom-sep23': ['rhinestone flared jeans', ['navy', 'pink'], ['street', 'sparkle', 'party'], 2],
    'bottom-sep24': ['medium wash flares', ['blue', 'cream'], ['street', 'casual'], 2],
    'bottom-sep31': ['wide-leg jeans', ['blue', 'brown'], ['street', 'casual'], 2],
    'bottom-sep32': ['light flared jeans', ['icy', 'brown'], ['casual', 'street', 'boho'], 2],
    'bottom-sep33': ['denim ruffle mini', ['icy'], ['cute', 'street'], 0],
    'bottom-sep34': ['floral mini shorts', ['gold', 'pink'], ['summer', 'cute'], 0],
    // ---------- dresses ----------
    'dress-dress11': ['ivory sequin gown + fur stole', ['cream', 'white'], ['glam', 'gala', 'sparkle', 'fur', 'dinner'], 2],
    'dress-dress12': ['white fur mini dress', ['white'], ['glam', 'party', 'fur', 'cozy', 'sparkle'], 3],
    'dress-dress13': ['lilac tiered babydoll', ['lilac'], ['cute', 'party', 'sparkle'], 1],
    'dress-dress14': ['rust velvet button dress', ['red', 'orange'], ['cute', 'dinner', 'festive', 'boho'], 2],
    'dress-dress21': ['sunset slip dress', ['pink', 'purple'], ['party', 'glam', 'boho', 'dinner'], 0],
    'dress-dress22': ['rainbow tie-dye slip dress', ['pink', 'gold', 'icy'], ['party', 'summer', 'boho'], 0],
    'dress-dress23': ['navy velvet mermaid gown', ['navy', 'gold'], ['glam', 'gala', 'dinner', 'fur'], 3],
    'dress-dress24': ['black bell-sleeve mini', ['black'], ['glam', 'party', 'dinner', 'festive', 'edgy'], 2],
    'dress-dress31': ['rose chiffon babydoll', ['cream', 'pink'], ['cute', 'boho', 'dinner'], 1],
    'dress-dress32': ['white embroidered party dress', ['white', 'burgundy'], ['party', 'festive', 'cute', 'dinner'], 1],
    'dress-dress33': ['plaid pinafore + blouse', ['burgundy', 'grey'], ['cute', 'festive', 'casual'], 2],
    'dress-dress34': ['red plaid shift dress', ['red', 'gold'], ['festive', 'cute', 'dinner'], 2],
    // ---------- tights ----------
    'legwear-dress13': ['sheer tights', ['grey'], ['cozy', 'glam'], 1],
    'legwear-dress24': ['opaque tights', ['burgundy'], ['cozy', 'festive', 'glam'], 2],
    'legwear-dress31': ['lace thigh-highs', ['white'], ['cute', 'glam'], 1],
    // ---------- shoes ----------
    'shoes-g01': ['black knee platform boots', ['black'], ['party', 'edgy', 'glam'], 2],
    'shoes-g02': ['black strappy platforms', ['black'], ['party', 'glam'], 0],
    'shoes-g03': ['pink ankle-strap heels', ['pink'], ['party', 'glam', 'cute'], 0],
    'shoes-g04': ['gold platforms', ['gold'], ['party', 'glam', 'sparkle'], 0],
    'shoes-g05': ['black chunky boots', ['black'], ['street', 'edgy'], 2],
    'shoes-g06': ['pink chunky sneakers', ['pink'], ['street', 'sporty', 'cute'], 1],
    'shoes-g07': ['teal mary-jane platforms', ['icy'], ['cute', 'street'], 1],
    'shoes-g08': ['black platform sandals', ['black'], ['summer', 'street'], 0],
    'shoes-g09': ['icy fur leg warmers + sneakers', ['icy', 'grey'], ['cozy', 'sporty', 'fur', 'street'], 3],
    'shoes-g10': ['white platform boots', ['white'], ['street', 'glam'], 2],
    'shoes-g11': ['burgundy sneakers', ['burgundy'], ['sporty', 'street'], 1],
    'shoes-g12': ['brown platform clogs', ['brown'], ['boho', 'street'], 1],
    'shoes-dress12': ['white fur ankle boots', ['white'], ['cozy', 'fur', 'glam'], 3],
    'shoes-dress14': ['brown kitten-heel boots', ['brown'], ['boho', 'dinner', 'cute'], 2],
    'shoes-dress22': ['strappy gold heels', ['gold'], ['party', 'glam', 'summer'], 0],
    'shoes-dress32': ['burgundy pointed flats', ['burgundy'], ['cute', 'dinner'], 0],
    'shoes-dress34': ['red ruffle mary janes', ['red'], ['cute', 'festive'], 0],
    'shoes-sep11': ['suede fur-cuff wedge boots', ['brown', 'cream'], ['cozy', 'fur', 'boho'], 3],
    'shoes-sep12': ['brown knee platform boots', ['brown'], ['street', 'boho', 'edgy'], 2],
    'shoes-sep13': ['pink shaggy fur boots', ['pink', 'brown'], ['cozy', 'fur', 'glam'], 3],
    'shoes-sep14': ['raspberry lace-up boots', ['pink', 'burgundy'], ['boho', 'glam'], 2],
    'shoes-sep21': ['red rose heels', ['red', 'gold'], ['glam', 'dinner', 'party'], 0],
    'shoes-sep22': ['butterfly wrap heels', ['pink', 'white'], ['party', 'cute', 'glam'], 0],
    'shoes-sep24': ['leopard wedges', ['brown', 'gold'], ['leopard', 'summer', 'street'], 0],
    'shoes-sep31': ['tan shaggy fur boots', ['brown', 'cream'], ['cozy', 'fur'], 3],
    'shoes-sep33': ['pink patent knee boots', ['pink'], ['glam', 'party', 'street'], 2],
    // ---------- 4-girl outfit drop ----------
    'top-n01': ['pink off-shoulder knit', ['pink'], ['cozy', 'cute', 'casual'], 2], 'bottom-n01': ['denim mini skirt', ['blue'], ['street', 'casual', 'cute'], 0], 'legwear-n01': ['cream slouch leg warmers', ['cream'], ['cozy', 'cute'], 2], 'shoes-n01': ['tan sheepskin boots', ['brown'], ['cozy', 'casual', 'fur'], 3],
    'dress-n02': ['gold sequin bell-sleeve mini', ['gold'], ['party', 'sparkle', 'glam'], 1], 'shoes-n02': ['gold platform boots', ['gold'], ['party', 'glam', 'sparkle'], 1],
    'top-n03': ['lilac cable sweater', ['lilac'], ['cozy', 'cute', 'casual'], 3], 'bottom-n03': ['white pleated skater skirt', ['white'], ['cute', 'sporty', 'casual'], 0], 'legwear-n03': ['lilac fuzzy leg warmers', ['lilac'], ['cozy', 'fur', 'cute', 'sporty'], 2], 'shoes-n03': ['white ice skates', ['white'], ['sporty', 'cute'], 1],
    'top-n04': ['pink pajama top', ['pink'], ['cozy', 'cute', 'casual'], 2], 'bottom-n04': ['heart pajama pants', ['pink', 'white'], ['cozy', 'cute', 'casual'], 2], 'shoes-n04': ['bunny slippers', ['pink'], ['cozy', 'cute', 'fur'], 2],
    'top-n05': ['black star baby tee', ['black', 'pink'], ['street', 'edgy', 'casual'], 1], 'bottom-n05': ['pink plaid pleated mini', ['pink', 'black'], ['street', 'cute', 'edgy'], 0], 'legwear-n05': ['striped thigh-high socks', ['black', 'white'], ['edgy', 'street', 'cute'], 1], 'shoes-n05': ['black platform sneakers', ['black'], ['street', 'edgy', 'sporty'], 1],
    'dress-n06': ['burgundy velvet mini + fur cuffs', ['burgundy', 'white'], ['festive', 'party', 'glam', 'fur'], 2], 'legwear-n06': ['sheer black tights', ['black'], ['party', 'glam', 'edgy'], 1], 'shoes-n06': ['burgundy platform mary janes', ['burgundy'], ['party', 'cute', 'festive'], 0],
    'dress-n07': ['ruby glitter halter gown', ['red', 'burgundy'], ['gala', 'glam', 'sparkle', 'festive'], 1], 'shoes-n07': ['red strappy heels', ['red'], ['gala', 'glam', 'party'], 0],
    'dress-n08': ['ice blue embroidered mermaid gown', ['icy', 'white'], ['gala', 'glam'], 1], 'wrists-n08': ['ice blue opera gloves', ['icy', 'grey'], ['gala', 'glam'], 1], 'neck-n08': ['diamond drop necklace', ['grey'], ['gala', 'glam', 'sparkle'], 0], 'shoes-n08': ['silver pumps', ['grey'], ['gala', 'glam'], 0],
    'top-n09': ['hot pink satin corset', ['pink'], ['party', 'edgy', 'glam'], 0], 'bottom-n09': ['black pleated mini + charm chains', ['black', 'grey'], ['party', 'edgy', 'street'], 0], 'legwear-n09': ['fishnet tights', ['black'], ['edgy', 'party'], 0], 'shoes-n09': ['black fishnet platform boots', ['black'], ['edgy', 'party'], 1],
    'dress-n10': ['silver sequin slit gown', ['grey'], ['gala', 'glam', 'sparkle', 'party'], 1], 'wrists-n10': ['silver sequin opera gloves', ['grey'], ['gala', 'glam', 'sparkle'], 1], 'shoes-n10': ['silver platform sandals', ['grey'], ['glam', 'party', 'gala'], 0],
    'neck-n11': ['crystal choker', ['grey'], ['party', 'glam', 'sparkle'], 0], 'top-n11': ['chrome corset', ['grey'], ['party', 'edgy', 'glam'], 0], 'bottom-n11': ['silver sequin mini', ['grey'], ['party', 'sparkle', 'glam'], 0], 'shoes-n11': ['chrome knee boots', ['grey'], ['party', 'edgy', 'glam'], 2],
    'neck-n12': ['pink plaid scarf', ['pink', 'brown'], ['cozy', 'casual', 'cute'], 2], 'top-n12': ['black peacoat', ['black'], ['cozy', 'casual', 'street'], 3], 'bottom-n12': ['dark flare jeans', ['blue'], ['casual', 'street'], 2], 'shoes-n12': ['black lug boots', ['black'], ['street', 'edgy', 'casual'], 2],
    'neck-n13': ['polka dot neck scarf', ['brown', 'white'], ['cute', 'boho', 'casual'], 0], 'top-n13': ['mint bell-sleeve cardigan', ['green'], ['cute', 'boho', 'casual'], 1], 'bottom-n13': ['brown denim midi skirt', ['brown'], ['casual', 'boho', 'cute'], 1], 'shoes-n13': ['brown T-bar platforms', ['brown'], ['cute', 'boho', 'casual'], 1],
    'head-n14': ['ice blue earmuffs', ['icy', 'white'], ['cozy', 'fur', 'cute'], 2], 'top-n14': ['icy patent jacket + fur trim', ['icy', 'white'], ['cozy', 'fur', 'street', 'glam'], 3], 'bottom-n14': ['white skinny pants', ['white'], ['casual', 'street'], 1], 'shoes-n14': ['icy blue snow boots', ['icy'], ['cozy', 'sporty'], 3],
    'head-n15': ['pink beanie', ['pink'], ['cozy', 'cute', 'sporty'], 2], 'top-n15': ['shearling jacket + snowflake turtleneck', ['pink', 'cream'], ['cozy', 'fur', 'cute'], 3], 'bottom-n15': ['light flare jeans', ['blue'], ['casual', 'street'], 2], 'shoes-n15': ['pink fur boots', ['pink'], ['cozy', 'fur', 'cute'], 3],
    // ---------- accessories ----------
    'head-a11': ['pink paisley bandana', ['pink'], ['street', 'cute'], 0], 'head-a12': ['baby-blue padded headband', ['icy'], ['cute', 'glam'], 0],
    'head-a13': ['fluffy white earmuffs', ['white'], ['cozy', 'fur', 'cute'], 2], 'head-a14': ['butterfly + snap clips', ['pink', 'icy'], ['cute', 'street'], 0],
    'head-a21': ['tweed newsboy cap', ['brown'], ['street', 'boho'], 1], 'head-a22': ['fuzzy icy bucket hat', ['icy'], ['cozy', 'fur', 'street'], 2],
    'head-a23': ['navy beret', ['navy'], ['cute', 'glam'], 1], 'head-a24': ['shield shades on her head', ['icy'], ['street', 'sporty'], 0],
    'head-dress14': ['rust velvet headscarf', ['red', 'orange'], ['boho', 'cute'], 1], 'head-dress24': ['burgundy velvet bow', ['burgundy'], ['cute', 'festive', 'glam'], 0],
    'head-sep21': ['red rose hair comb', ['red'], ['glam', 'dinner'], 0], 'head-sep22': ['pink flower clip', ['pink'], ['cute', 'summer'], 0],
    'head-sep31': ['shaggy fur trapper hat', ['brown', 'cream'], ['cozy', 'fur'], 3],
    'glasses-a11': ['black wraparound shades', ['black'], ['street', 'edgy', 'glam'], 0], 'glasses-a13': ['pink tinted glasses', ['pink'], ['cute', 'street'], 0],
    'glasses-a22': ['pearl-rim brown shades', ['brown'], ['glam', 'boho'], 0], 'glasses-sep11': ['oversized brown shades', ['brown'], ['glam', 'boho'], 0],
    'glasses-sep31': ['tortoise cat-eye glasses', ['brown'], ['cute', 'boho'], 0],
    'earrings-a11': ['rhinestone hoops', ['silver'], ['glam', 'street', 'sparkle'], 0], 'earrings-a12': ['silver star danglers', ['silver'], ['cute', 'sparkle'], 0],
    'earrings-a14': ['heart studs', ['gold'], ['cute'], 0], 'earrings-a21': ['gold door-knocker hoops', ['gold'], ['street', 'glam'], 0],
    'earrings-a22': ['icy mini hoops', ['silver'], ['street', 'cute'], 0], 'earrings-a23': ['silver flower earrings', ['silver'], ['cute'], 0],
    'earrings-a24': ['rhinestone chandeliers', ['silver'], ['glam', 'party', 'sparkle'], 0], 'earrings-dress11': ['silver drops', ['silver'], ['glam', 'gala'], 0],
    'earrings-dress12': ['snowflake earrings', ['silver'], ['cute', 'festive', 'sparkle'], 0], 'earrings-dress21': ['gold bead drops', ['gold'], ['boho', 'glam'], 0],
    'earrings-dress23': ['amber drops', ['gold'], ['glam', 'dinner'], 0], 'earrings-dress31': ['orchid pearl drops', ['silver'], ['cute', 'glam'], 0],
    'earrings-sep14': ['pink flower danglers', ['pink'], ['boho', 'cute'], 0], 'earrings-sep22': ['pink gem drops', ['pink'], ['glam', 'party'], 0],
    'earrings-sep33': ['pink bow pearl drops', ['pink'], ['cute'], 0],
    'neck-a11': ['black velvet choker', ['black'], ['edgy', 'street', 'party'], 0], 'neck-a12': ['pearl necklace', ['silver'], ['glam', 'cute'], 0],
    'neck-a13': ['layered gold chains', ['gold'], ['glam', 'street'], 0], 'neck-a14': ['heart padlock necklace', ['gold'], ['cute'], 0],
    'neck-a21': ['chunky gold chains', ['gold'], ['street', 'glam'], 0], 'neck-a22': ['charm choker', ['silver'], ['cute', 'street'], 0],
    'neck-a23': ['pastel bead choker', ['pink', 'icy'], ['cute', 'summer'], 0], 'neck-a24': ['sparkly belly chain', ['silver'], ['party', 'glam', 'sparkle'], 0],
    'neck-dress23': ['gold lace choker', ['gold'], ['glam', 'gala'], 0], 'neck-sep21': ['little roses necklace', ['gold', 'red'], ['cute', 'glam'], 0],
    'wrists-a11': ['black lace gloves', ['black'], ['edgy', 'glam'], 0], 'wrists-a12': ['stacked silver bangles', ['silver'], ['glam', 'street'], 0],
    'wrists-a13': ['fluffy fur cuffs', ['white'], ['cozy', 'fur'], 1], 'wrists-a14': ['beaded charm bracelets', ['pink', 'icy'], ['cute'], 0],
    'wrists-a21': ['gold bangles', ['gold'], ['glam', 'street'], 0], 'wrists-a22': ['striped arm warmers', ['pink', 'white'], ['cozy', 'cute', 'street'], 1],
    'wrists-a23': ['lilac opera gloves', ['lilac'], ['glam', 'gala', 'party'], 1], 'wrists-a24': ['chunky silver cuff', ['silver'], ['glam', 'street'], 0],
    'wrists-dress34': ['red fur-cuff gloves', ['red'], ['cozy', 'festive', 'fur'], 2], 'wrists-sep21': ['cream lace gloves', ['cream'], ['glam', 'cute', 'dinner'], 0],
    'bag-a11': ['grey leopard fur bag', ['grey'], ['leopard', 'fur', 'glam'], 0], 'bag-a12': ['black star slouch bag', ['black'], ['street', 'edgy'], 0],
    'bag-a13': ['turquoise moto bag', ['icy'], ['street', 'glam'], 0], 'bag-a14': ['pink zebra bag', ['pink', 'black'], ['party', 'street'], 0],
    'bag-a21': ['brown padlock bag', ['brown'], ['glam', 'street'], 0], 'bag-a22': ['baby-blue quilted bag', ['icy'], ['cute', 'glam'], 0],
    'bag-a23': ['white fur bag', ['white'], ['cozy', 'fur', 'glam'], 0], 'bag-a24': ['black patent star bag', ['black'], ['party', 'edgy'], 0],
    'bag-dress33': ['burgundy bow bag', ['burgundy'], ['cute', 'festive'], 0], 'bag-sep14': ['gold beaded fringe bag', ['gold'], ['boho', 'party'], 0],
    'bag-sep21': ['red sequin rose clutch', ['red'], ['glam', 'dinner', 'party'], 0], 'bag-sep22': ['pink daisy knit baguette', ['pink'], ['cute', 'summer'], 0],
    'bag-sep33': ['pink heart bag', ['pink'], ['cute', 'street'], 0],
  };
  const HIDE = new Set(['earrings-sep31', 'wrists-sep14']);   // cut-out scraps, not real pieces
  const HAIR = ['platinum knee-length', 'tinsel bangs', 'high ponytail', 'two-tone sleek', 'long golden waves', 'spiral curls', 'curly bangs', 'curly updo', 'micro braids', 'boho braids', 'micro-braid bob', 'braided pigtails', 'space knots', 'high pigtails', 'crimped', '90s blowout',
    'shag bob', '60s flip + headband', 'finger-wave bob', 'platinum bouffant', 'honey flip', 'bouffant waves', 'Hollywood waves', 'half-up bump', 'long straight + headband', 'waves + lilac headband', 'beachy waves + flower', 'sleek + front braids', 'braided shag', 'braided flip', 'long braids + headband', 'sleek braids + cuffs'];
  const UPDO = new Set(['hair-h08', 'hair-h13', 'hair-h20', 'hair-h22', 'hair-h24', 'hair-h03', 'hair-h14']);
  const SHORT = new Set(['hair-h11', 'hair-h17', 'hair-h18', 'hair-h19', 'hair-h20', 'hair-h29', 'hair-h30']);
  const COLOR_FAM = { pink: 'pink', hotpink: 'pink', red: 'red', burgundy: 'burgundy', orange: 'orange', gold: 'gold', cream: 'cream', mint: 'green', green: 'green', teal: 'icy', babyblue: 'icy', navy: 'navy', lilac: 'lilac', purple: 'purple', brown: 'brown', black: 'black', white: 'white', grey: 'grey' };
  const NEUTRAL = new Set(['black', 'white', 'grey', 'cream', 'brown', 'blue', 'navy', 'silver']);   // denim + neutrals go with anything
  const FRIENDS = { // colours that go together (beyond neutrals)
    pink: ['red', 'burgundy', 'lilac', 'purple', 'icy', 'gold'], red: ['pink', 'burgundy', 'gold'], burgundy: ['pink', 'red', 'gold', 'purple'], gold: ['red', 'burgundy', 'pink', 'orange'],
    lilac: ['pink', 'purple', 'icy'], purple: ['lilac', 'pink', 'burgundy'], icy: ['pink', 'lilac'], orange: ['gold', 'pink'], green: ['gold', 'pink'],
  };

  window.WARDROBE = {
    meta(id) {
      if (!id) return null;
      if (id.startsWith('hair-')) { const n = +id.slice(6); return { name: HAIR[n - 1] || 'hairstyle', c: [], t: [], w: 0, updo: UPDO.has(id), short: SHORT.has(id) } }
      const m = M[id]; if (!m) return { name: id, c: [], t: [], w: 0 };
      return { name: m[0], c: m[1], t: m[2], w: m[3] };
    },
    hidden: id => HIDE.has(id),
    colourFam: sw => COLOR_FAM[sw] || sw,
  };

  // ---------- themes ----------
  const THEMES = {
    grwm: [
      { id: 'dinner', avoid: ['sporty','cozy','summer','casual'], icon: '🕯', n: 'Fancy Dinner Downtown', plan: 'a fancy candlelit dinner downtown', hint: 'glam, sparkle, a gown or a cute dress', want: ['glam', 'dinner', 'gala', 'sparkle', 'party'], cold: false, updo: true },
      { id: 'club', avoid: ['cozy','sporty','casual'], icon: '🪩', n: 'Club Night', plan: 'the hottest club in the city', hint: 'sparkle, sequins + a little edge', want: ['party', 'sparkle', 'glam', 'edgy'], cold: false },
      { id: 'mall', icon: '🛍', n: 'Mall + Boba Run', avoid: ['gala'], plan: 'the mall, the photo booth and boba', hint: 'cute, casual Y2K street style', want: ['street', 'cute', 'casual', 'sporty'], cold: false },
      { id: 'gala', icon: '👑', n: 'Winter Ball', avoid: ['sporty','street','casual','summer'], plan: 'the winter ball at the grand hotel', hint: 'a GOWN, fur + serious jewelry', want: ['gala', 'glam', 'sparkle', 'fur'], cold: true, gown: true, updo: true },
      { id: 'movie', avoid: ['gala'], icon: '🍿', n: 'Movie Night at Yara’s', plan: 'movie night + pizza at Yara’s', hint: 'cozy but still cute', want: ['cozy', 'cute', 'casual', 'street'], cold: true },
      { id: 'skate', avoid: ['summer','gala'], icon: '⛸', n: 'Ice Skating Date', plan: 'ice skating at the outdoor rink', hint: 'warm, fluffy + cute (it’s freezing!)', want: ['cozy', 'fur', 'cute', 'sporty'], cold: true },
    ],
    winter: [
      { id: 'snow', avoid: ['summer','gala','party'], icon: '❄', n: 'Snow Day', plan: 'snowball fight at the park, then hot cocoa', hint: 'warm layers, fur + boots', want: ['cozy', 'fur', 'sporty', 'cute'], cold: true },
      { id: 'holiday', avoid: ['sporty','summer'], icon: '🎄', n: 'Holiday Party', plan: 'mistletoe, music + a sparkly entrance', hint: 'festive reds, velvet + sparkle', want: ['festive', 'party', 'glam', 'sparkle'], cold: false },
      { id: 'cafe', avoid: ['gala','sporty'], icon: '☕', n: 'Café Date', plan: 'peppermint lattes with your crush', hint: 'cozy, cute + a little preppy', want: ['cozy', 'cute', 'casual', 'boho'], cold: true },
      { id: 'ski', avoid: ['summer','gala','party'], icon: '⛷', n: 'Ski Trip', plan: 'first time on the slopes', hint: 'MAX warmth: fur, boots, hats', want: ['cozy', 'fur', 'sporty', 'street'], cold: true, veryCold: true },
      { id: 'nye', avoid: ['cozy','sporty','summer'], icon: '✨', n: 'New Year’s Eve', plan: 'countdown, confetti + the midnight kiss', hint: 'sparkle, sequins, black + gold', want: ['party', 'sparkle', 'glam', 'edgy'], cold: false },
      { id: 'gala', icon: '👑', n: 'Snow Ball Gala', avoid: ['sporty','street','casual','summer'], plan: 'the snow ball at the ice palace', hint: 'gowns, fur stoles + diamonds', want: ['gala', 'glam', 'fur', 'sparkle'], cold: true, gown: true, updo: true },
      { id: 'mall', icon: '🛍', n: 'Holiday Shopping', avoid: ['gala'], plan: 'the mall for holiday shopping', hint: 'cute street style + a big bag', want: ['street', 'cute', 'casual', 'sporty'], cold: false, bag: true },
    ],
  };

  // ---------- the judges (no mercy) ----------
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function judge(look, theme, opts = {}) {
    const s = look.sel || {}, col = look.col || {};
    const fam = cat => { const id = s[cat]; if (!id) return []; const c = col[cat] && col[cat][0]; return c ? [WARDROBE.colourFam(c)] : WARDROBE.meta(id).c };
    const notes = [], good = [];
    let score = 0;
    // 1. is she even dressed (25)
    const covered = s.dress || (s.top && s.bottom);
    if (covered) score += 17;
    else if (s.top || s.bottom) { score += 5; notes.push(s.top ? 'no bottoms?? she is NOT leaving like that 😭' : 'a bra and jeans is not an outfit, babe') }
    else notes.push('she’s literally in her underwear. that’s a no from me 💀');
    if (s.shoes) score += 6; else notes.push(theme.cold ? 'barefoot. in the SNOW. are you okay??' : 'shoes, bestie. SHOES.');
    if (s.hair) score += 2; else notes.push('the slicked-back bun? we said get READY');
    // 2. vibe check (30)
    const main = ['top', 'bottom', 'dress', 'shoes', 'legwear'].filter(c => s[c]);
    let hit = 0, tot = 0, wrong = [];
    for (const c of main) {
      tot++; const t = WARDROBE.meta(s[c]).t;
      let v = Math.min(1, t.filter(x => theme.want.includes(x)).length / 2);
      if (t.some(x => (theme.avoid || []).includes(x))) { v -= .6; wrong.push(WARDROBE.meta(s[c]).name) }
      hit += v;
    }
    const vibe = tot ? Math.max(0, hit / tot) : 0;
    score += Math.round(vibe * 30);
    if (wrong.length) notes.push(pick([`the ${wrong[0]}? at ${theme.n.toLowerCase()}?? read the room`, `${wrong[0]} does NOT belong here, sorry not sorry`, `who wears ${wrong[0]} to ${theme.n.toLowerCase()}… genuinely asking`]));
    if (tot && vibe < .34) notes.push(pick([`this is NOT a ${theme.n.toLowerCase()} look. did you read the invite?`, `wrong event, wrong vibe, wrong everything 🙃`, `you dressed for a completely different party`]));
    else if (vibe >= .75) good.push(pick(['the vibe is PERFECT for tonight', 'you understood the assignment', 'dressed exactly for the occasion ✓']));
    if (theme.gown && !(s.dress && WARDROBE.meta(s.dress).t.includes('gala'))) { score -= 8; notes.push('it’s a BALL. where is the gown?? 👗') }
    // 3. warmth
    if (theme.cold) {
      const w = ['top', 'bottom', 'dress', 'shoes', 'legwear', 'head', 'wrists'].reduce((a, c) => a + (s[c] ? WARDROBE.meta(s[c]).w : 0), 0);
      const need = theme.veryCold ? 8 : 5;
      if (w < need - 3) { score -= 12; notes.push(pick(['she’s going to freeze. like actually. hypothermia is not a trend 🥶', 'it is SNOWING and she’s dressed for the beach', 'cute… for July'])) }
      else if (w < need) { score -= 5; notes.push('a little chilly… a coat or fur boots would’ve saved this') }
      else good.push('warm AND cute, that’s talent ❄');
      if (s.shoes && WARDROBE.meta(s.shoes).w === 0) { score -= 4; notes.push('open-toe heels in the snow?? her toes are crying') }
    }
    // 4. colours (20)
    const fams = [...new Set(['top', 'bottom', 'dress', 'shoes', 'bag', 'legwear'].flatMap(fam))].filter(f => !NEUTRAL.has(f));
    let clash = 0;
    for (let i = 0; i < fams.length; i++) for (let j = i + 1; j < fams.length; j++) if (!(FRIENDS[fams[i]] || []).includes(fams[j])) clash++;
    if (fams.length <= 2 && !clash) { score += 18; if (fams.length) good.push('the colours are SO coordinated') }
    else if (clash <= 1 && fams.length <= 3) score += 11;
    else if (clash <= 3) { score += 6; notes.push('the colours are fighting each other. pick a side') }
    else notes.push(pick(['this is a whole rainbow and not in a cute way 🌈💀', 'too many colours, my eyes hurt']));
    const tone = fam('top')[0] || fam('dress')[0];
    if (tone && s.shoes && fam('shoes').includes(tone) && !NEUTRAL.has(tone)) { score += 3; good.push('matching shoes = instant points') }
    if (tone && s.bag && fam('bag').includes(tone) && !NEUTRAL.has(tone)) score += 2;
    // 5. accessories (15)
    const accs = ['head', 'glasses', 'earrings', 'neck', 'wrists', 'bag'].filter(c => s[c]);
    if (!accs.length) notes.push('not ONE accessory?? not even earrings?? 😐');
    else if (accs.length <= 2) { score += 6; notes.push('one or two more accessories would’ve finished it') }
    else if (accs.length <= 4) { score += 12; good.push('accessorized like a pro') }
    else { score += 8; notes.push('calm down, she’s not a jewelry store 💍💍💍') }
    const metals = new Set(['earrings', 'neck', 'wrists'].flatMap(fam).filter(f => f === 'gold' || f === 'silver'));
    if (metals.size > 1) { score -= 3; notes.push('gold AND silver together? choose one queen') }
    if (theme.bag && !s.bag) { score -= 4; notes.push('shopping with no bag. where are the gifts going, your pockets?') }
    // 6. makeup + hair (10)
    if (s.eyes && s.lips) { score += 7; } else if (s.eyes || s.lips) { score += 3; notes.push(s.eyes ? 'eyes done, lips bare… finish the face!' : 'lips but no eye look? half a face is giving rushed') }
    else notes.push(opts.makeupMatters ? 'no makeup on a night OUT? bold. wrong, but bold' : 'a little makeup would’ve pulled it together');
    if (theme.updo && s.hair && WARDROBE.meta(s.hair).updo) { score += 3; good.push('the updo is giving elegance') }
    if (Object.keys(col).length) { score += 2; good.push('custom colours, a designer is born') }
    if (opts.timeUp && !covered) { score -= 10; notes.push('the girls waited and you were NOT ready. embarrassing.') }
    if (s.hair && theme.updo && !WARDROBE.meta(s.hair).updo) notes.push('hair down for THIS? an updo would’ve been so much classier')
    if (score < 95 && notes.length < 2) notes.push(pick(['it’s safe. where’s the RISK?', 'try changing a colour to tie it all together', 'cute, but I’ve seen this look a hundred times', 'a statement piece would’ve made it iconic']));
    score = Math.max(0, Math.min(100, Math.round(score)));
    return { score, notes, good, verdict: verdict(score), vibe };
  }
  function verdict(p) {
    if (p >= 92) return pick(['QUIT YOUR DAY JOB. FASHION DESIGNER ERA 👑', 'Runway ready. Somebody call a magazine 📸', 'Iconic. We’re framing this one ✨']);
    if (p >= 80) return pick(['Okay she ATE. Tiny notes, but we’ll allow it 💅', 'Slay, honestly. Almost perfect', 'The girls are OBSESSED']);
    if (p >= 65) return pick(['Cute… but you could’ve done SO much better', 'It’s giving “almost there” 😐', 'Not bad. Not iconic either']);
    if (p >= 45) return pick(['Babe… it’s giving “got dressed in the dark” 🌚', 'Hmm. We need to talk about this', 'Mid. Painfully mid']);
    if (p >= 25) return pick(['Absolutely not. Go back upstairs 🙅‍♀️', 'The fashion police are on their way 🚨', 'Who let you leave the house like that?? 😭']);
    return pick(['A crime. A fashion CRIME 💀', 'The girls left without you. Can you blame them?', 'Delete this look. Immediately.']);
  }
  window.WARDROBE.THEMES = THEMES;
  window.WARDROBE.judge = judge;
  window.WARDROBE.reaction = function (score) {
    if (score >= 80) return pick(['OMG you look SO good!!', 'wait… teach me your ways 💖', 'SLAY!! obsessed', 'main character energy fr', 'okay I’m stealing this look']);
    if (score >= 60) return pick(['it’s cute I guess', 'hmm, kinda mid 😐', 'not bad, not great', 'okay it’s giving “almost”']);
    return pick(['ew… we’ll meet you there 🙄', 'is THAT what you’re wearing??', 'um… we’re gonna go ahead', 'byeee 💅', 'I can’t be seen with this 😭']);
  };
})();
