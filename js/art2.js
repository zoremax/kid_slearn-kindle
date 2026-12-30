/* 写实静物图鉴 · 科学器材 / 天气天文 / 水果乐器 / 蒙氏教具，灰阶体积与材质细节 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var H = P.Art.H, C = H.C, K = C.K, D = C.D, M = C.M, L = C.L, P1 = C.P, W = C.W;
  var G = H.G, E = H.E;

  P.Art.add({
    /* ---------- 科学器材 ---------- */
    flask: G(60, 108, 30, 5)
      + '<path d="M46 18h28v6l-4 4v6l22 54a6 6 0 0 1-6 8H34a6 6 0 0 1-6-8l22-54v-6l-4-4z" fill="' + W + '"/>'
      + '<path d="M34 74h52l8 20a6 6 0 0 1-6 8H60V74z" fill="' + L + '" stroke="none"/>'
      + '<path d="M46 18h28v6l-4 4v6l22 54a6 6 0 0 1-6 8H34a6 6 0 0 1-6-8l22-54v-6l-4-4z"/>'
      + '<path d="M34 74h52" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M42 86h36M46 94h28" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="52" cy="84" r="2.2" fill="' + W + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="70" cy="90" r="1.6" fill="' + W + '" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M44 44l-12 28" stroke="' + W + '" stroke-width="3.4"/>'
      + '<path d="M42 14h36" stroke="' + K + '" stroke-width="3"/>',

    magnet: G(60, 110, 36, 5)
      + '<path d="M28 22v42a32 32 0 0 0 64 0V22H76v42a20 20 0 0 1-40 0V22z" fill="' + D + '"/>'
      + '<path d="M60 22v84a32 32 0 0 0 32-32V22z" fill="' + M + '" stroke="none"/>'
      + '<path d="M28 22v42a32 32 0 0 0 64 0V22H76v42a20 20 0 0 1-40 0V22z"/>'
      + '<path d="M28 34h16M76 34h16" stroke="' + W + '" stroke-width="6"/>'
      + '<path d="M28 34h16M76 34h16" stroke="' + K + '" stroke-width="1.4"/>'
      + '<text x="36" y="31" font-size="9" font-family="sans-serif" fill="' + K + '" stroke="none" text-anchor="middle">N</text>'
      + '<text x="84" y="31" font-size="9" font-family="sans-serif" fill="' + K + '" stroke="none" text-anchor="middle">S</text>'
      + '<path d="M34 48v16M86 48v16" stroke="' + L + '" stroke-width="1.4"/>'
      + '<path d="M20 88l6 4M16 96l8 4M100 88l-6 4M104 96l-8 4" stroke="' + M + '" stroke-width="1.4"/>',

    rock: G(60, 108, 42, 5)
      + '<path d="M16 78l10-36 28-18 34 14 8 36-24 18-40 2z" fill="' + L + '"/>'
      + '<path d="M54 24l34 14 8 36-24 18-18-12z" fill="' + M + '" stroke="none"/>'
      + '<path d="M16 78l10-36 28-18 34 14 8 36-24 18-40 2z"/>'
      + '<path d="M26 42l28 18 34-14M54 60l-6 32M54 60l34-14" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M30 52l10 4M32 66l12 4M68 74l10-4" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M22 72l8 12" stroke="' + W + '" stroke-width="2.4"/>',

    wood: G(60, 108, 44, 5)
      + '<path d="M20 40h72v48H20z" fill="' + L + '"/>'
      + '<path d="M60 40h32v48H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M20 40h72v48H20z"/>'
      + '<ellipse cx="20" cy="64" rx="10" ry="24" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<ellipse cx="20" cy="64" rx="5" ry="13" fill="none" stroke="' + M + '" stroke-width="1.2"/>'
      + '<ellipse cx="20" cy="64" rx="2" ry="5" fill="' + M + '"/>'
      + '<path d="M34 48q26 4 54 0M34 58q26 6 54 0M34 70q26-4 54 0M34 80q26 4 54 0" stroke="' + M + '" stroke-width="1.1"/>'
      + '<path d="M92 40v48" stroke="' + K + '" stroke-width="1.8"/>',

    spoon: G(60, 108, 24, 4)
      + '<ellipse cx="60" cy="36" rx="20" ry="26" fill="' + W + '"/>'
      + '<ellipse cx="60" cy="36" rx="14" ry="20" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<ellipse cx="60" cy="36" rx="20" ry="26"/>'
      + '<path d="M54 62l6 4 6-4-2 42q-4 6-8 0z" fill="' + L + '"/>'
      + '<path d="M60 66v40" stroke="' + W + '" stroke-width="2"/>'
      + '<path d="M54 62l6 4 6-4-2 42q-4 6-8 0z"/>'
      + '<path d="M48 24q-4 10-2 20" stroke="' + W + '" stroke-width="3"/>',

    iron: G(60, 108, 44, 5)
      + '<path d="M18 68h68l14 22H18z" fill="' + L + '"/>'
      + '<path d="M60 68h26l14 22H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M18 68h68l14 22H18z"/>'
      + '<path d="M28 68V46a14 14 0 0 1 28 0v10" stroke="' + K + '" stroke-width="7"/>'
      + '<path d="M28 68V46a14 14 0 0 1 28 0v10" stroke="' + L + '" stroke-width="3"/>'
      + '<path d="M24 82h70" stroke="' + W + '" stroke-width="2"/>'
      + '<path d="M32 74h36" stroke="' + M + '" stroke-width="1"/>',

    cork: G(60, 108, 28, 5)
      + '<path d="M34 26h52l-6 72H40z" fill="' + L + '"/>'
      + '<path d="M60 26h26l-6 72H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M34 26h52l-6 72H40z"/>'
      + '<ellipse cx="60" cy="26" rx="26" ry="7" fill="' + W + '"/>'
      + '<ellipse cx="60" cy="26" rx="26" ry="7"/>'
      + '<circle cx="46" cy="46" r="2" fill="' + D + '"/><circle cx="72" cy="52" r="2.6" fill="' + D + '"/>'
      + '<circle cx="54" cy="68" r="1.8" fill="' + D + '"/><circle cx="76" cy="78" r="2.2" fill="' + D + '"/>'
      + '<circle cx="44" cy="84" r="1.6" fill="' + D + '"/><circle cx="64" cy="88" r="2" fill="' + D + '"/>'
      + '<path d="M44 36v60" stroke="' + W + '" stroke-width="2.4"/>',

    ice: G(60, 108, 36, 5)
      + '<path d="M60 16l34 18v52L60 104 26 86V34z" fill="' + W + '"/>'
      + '<path d="M60 16l34 18v52L60 104z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 16l34 18v52L60 104 26 86V34z"/>'
      + '<path d="M26 34l34 18 34-18M60 52v52" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M36 46l24 13M84 46L60 59" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M34 38v34" stroke="' + W + '" stroke-width="3"/>'
      + '<path d="M70 68l12 6M66 80l10 5" stroke="' + M + '" stroke-width="1"/>',

    magnifier: G(56, 108, 30, 5)
      + '<path d="M76 76l28 28" stroke="' + D + '" stroke-width="10"/>'
      + '<path d="M76 76l28 28" stroke="' + L + '" stroke-width="4"/>'
      + '<circle cx="50" cy="50" r="30" fill="' + P1 + '"/>'
      + '<path d="M50 20a30 30 0 0 1 0 60z" fill="' + W + '" stroke="none"/>'
      + '<circle cx="50" cy="50" r="30"/>'
      + '<circle cx="50" cy="50" r="24" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M34 40a20 20 0 0 1 14-10" stroke="' + W + '" stroke-width="4"/>'
      + '<path d="M42 58q8 6 16 0" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M74 74l4-4" stroke="' + K + '" stroke-width="3"/>',

    thermometer: G(60, 110, 18, 4)
      + '<path d="M52 18a8 8 0 0 1 16 0v56a18 18 0 1 1-16 0z" fill="' + W + '"/>'
      + '<path d="M60 10a8 8 0 0 1 8 8v56a18 18 0 0 1-8 32z" fill="' + L + '" stroke="none"/>'
      + '<path d="M52 18a8 8 0 0 1 16 0v56a18 18 0 1 1-16 0z"/>'
      + '<path d="M60 30v52" stroke="' + D + '" stroke-width="5"/>'
      + '<circle cx="60" cy="88" r="9" fill="' + D + '"/>'
      + '<path d="M68 30h8M68 42h6M68 54h8M68 66h6" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M55 24v44" stroke="' + W + '" stroke-width="2"/>',

    seed: G(60, 106, 26, 5)
      + '<path d="M60 18c16 16 24 32 24 48a24 24 0 0 1-48 0c0-16 8-32 24-48z" fill="' + W + '"/>'
      + '<path d="M60 18c16 16 24 32 24 48a24 24 0 0 1-24 24z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 18c16 16 24 32 24 48a24 24 0 0 1-48 0c0-16 8-32 24-48z"/>'
      + '<path d="M60 34q-8 22-8 40" stroke="' + M + '" stroke-width="1.4"/>'
      + '<path d="M46 48q-6 12-4 26" stroke="' + W + '" stroke-width="3"/>'
      + '<ellipse cx="60" cy="88" rx="4" ry="2" fill="' + D + '"/>',

    sprout: G(60, 108, 36, 5)
      + '<path d="M24 100q36-10 72 0v6H24z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M28 98q14-4 32-4" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M60 96V48" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M60 64C42 64 30 52 30 34c18 0 30 12 30 30z" fill="' + W + '"/>'
      + '<path d="M60 58C78 58 90 46 90 28c-18 0-30 12-30 30z" fill="' + L + '"/>'
      + '<path d="M60 64C42 64 30 52 30 34c18 0 30 12 30 30z"/>'
      + '<path d="M60 58C78 58 90 46 90 28c-18 0-30 12-30 30z"/>'
      + '<path d="M60 64L36 40M60 58L84 34" stroke="' + M + '" stroke-width="1.2"/>'
      + '<circle cx="40" cy="96" r="1.6" fill="' + D + '"/><circle cx="80" cy="98" r="1.4" fill="' + D + '"/>',

    sun: '<circle cx="60" cy="60" r="28" fill="' + W + '"/>'
      + '<path d="M60 32a28 28 0 0 1 0 56z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="60" r="28"/>'
      + '<circle cx="60" cy="60" r="22" stroke="' + M + '" stroke-width="1" stroke-dasharray="3 3"/>'
      + '<path d="M60 8v14M60 98v14M8 60h14M98 60h14M23 23l10 10M87 87l10 10M97 23L87 33M33 87L23 97" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M60 18v8M60 94v8M18 60h8M94 60h8M32 32l6 6M82 82l6 6M88 32l-6 6M38 82l-6 6" stroke="' + M + '" stroke-width="1.6"/>'
      + '<circle cx="48" cy="50" r="5" fill="' + P1 + '" stroke="' + M + '" stroke-width="1"/>',

    cloud: G(60, 102, 40, 5)
      + '<path d="M24 78q-12 0-12-12 0-10 10-12 2-20 22-20 8 0 14 4 6-16 24-16 18 0 20 18 12 0 12 12 0 10-10 12z" fill="' + W + '"/>'
      + '<path d="M60 22q6-16 24-16 18 0 20 18 12 0 12 12 0 10-10 12H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M24 78q-12 0-12-12 0-10 10-12 2-20 22-20 8 0 14 4 6-16 24-16 18 0 20 18 12 0 12 12 0 10-10 12z"/>'
      + '<path d="M22 70q36 8 76 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M32 50q8-10 18-8" stroke="' + M + '" stroke-width="1"/>',

    rain: '<path d="M24 66q-12 0-12-11 0-9 10-11 2-18 22-18 8 0 14 4 6-14 24-14 18 0 20 16 12 0 12 11 0 11-10 11z" fill="' + W + '"/>'
      + '<path d="M60 16q6-14 24-14 18 0 20 16 12 0 12 11 0 11-10 11H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M24 66q-12 0-12-11 0-9 10-11 2-18 22-18 8 0 14 4 6-14 24-14 18 0 20 16 12 0 12 11 0 11-10 11z"/>'
      + '<path d="M32 82l-5 16M56 82l-5 16M80 82l-5 16M44 96l-4 12M68 96l-4 12" stroke="' + K + '" stroke-width="2.4"/>'
      + '<path d="M30 82l-2 6M54 82l-2 6" stroke="' + W + '" stroke-width="1"/>'
      + '<ellipse cx="60" cy="112" rx="40" ry="4" fill="' + P1 + '" stroke="none"/>',

    snow: '<g stroke="' + K + '" stroke-width="2.2">'
      + '<path d="M60 10v100M17 35l86 50M103 35L17 85"/>'
      + '<path d="M50 22l10 10 10-10M50 98l10-10 10 10"/>'
      + '<path d="M26 51l16 1-6 14M94 69l-16-1 6-14"/>'
      + '<path d="M94 51l-16 1 6 14M26 69l16-1-6-14"/>'
      + '</g><circle cx="60" cy="60" r="7" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M56 56l4 4" stroke="' + M + '" stroke-width="1.2"/>',

    wind: '<path d="M14 38h62q14 0 14-10 0-8-8-8-6 0-8 5" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M10 60h86q12 0 12 10 0 9-9 9-7 0-9-6" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M18 84h46q12 0 12 9 0 8-8 8-5 0-7-4" stroke="' + K + '" stroke-width="2.4"/>'
      + '<path d="M22 46h44M20 70h54" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M80 30q4-4 8 0M94 52q4-4 8 0" stroke="' + M + '" stroke-width="1.4"/>',

    saturn: '<ellipse cx="60" cy="62" rx="50" ry="14" transform="rotate(-18 60 62)" fill="none" stroke="' + K + '" stroke-width="2.2"/>'
      + '<circle cx="60" cy="60" r="27" fill="' + W + '"/>'
      + '<path d="M60 33a27 27 0 0 1 0 54z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="60" r="27"/>'
      + '<path d="M36 52q24 8 48 0M34 64q26 8 52 0M38 74q22 6 44 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M18 76q42 16 84-26" fill="none" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M24 78q40 14 78-24" fill="none" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M46 44q-6 6-6 14" stroke="' + W + '" stroke-width="3"/>',

    earth: G(60, 108, 28, 4)
      + '<circle cx="60" cy="58" r="36" fill="' + W + '"/>'
      + '<path d="M60 22a36 36 0 0 1 0 72z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="36"/>'
      + '<path d="M60 22v72M24 58h72" stroke="' + M + '" stroke-width="1.1"/>'
      + '<ellipse cx="60" cy="58" rx="18" ry="36" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M36 40q10-6 18 2 6 6-2 12-10 4-16-4zM72 56q14-4 18 8 4 10-6 14-12 2-14-10z" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M44 78q10-4 14 4-4 8-14 6z" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M36 38q-6 12-4 24" stroke="' + W + '" stroke-width="2.6"/>',

    /* ---------- 水果与乐器 ---------- */
    banana: G(60, 106, 40, 5)
      + '<path d="M20 36q2 46 44 52 26 4 38-16-2 26-32 30-48 4-56-56z" fill="' + W + '"/>'
      + '<path d="M64 88q26 4 38-16-2 26-32 30z" fill="' + L + '" stroke="none"/>'
      + '<path d="M20 36q2 46 44 52 26 4 38-16-2 26-32 30-48 4-56-56z"/>'
      + '<path d="M22 42q10 36 42 42" stroke="' + M + '" stroke-width="1.4"/>'
      + '<path d="M26 32l-2 8 6-2z" fill="' + D + '"/><path d="M98 72l8-4-2 8z" fill="' + D + '"/>'
      + '<path d="M32 52q6 22 26 30" stroke="' + W + '" stroke-width="2.6"/>',

    grape: G(60, 110, 32, 5)
      + '<path d="M60 26V14" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M60 20q14-12 26-6-4 16-26 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="60" cy="38" r="11" fill="' + W + '"/><circle cx="44" cy="50" r="11" fill="' + L + '"/>'
      + '<circle cx="76" cy="50" r="11" fill="' + W + '"/><circle cx="60" cy="60" r="11" fill="' + L + '"/>'
      + '<circle cx="36" cy="68" r="10" fill="' + W + '"/><circle cx="84" cy="68" r="10" fill="' + L + '"/>'
      + '<circle cx="52" cy="78" r="10" fill="' + W + '"/><circle cx="68" cy="78" r="10" fill="' + L + '"/>'
      + '<circle cx="60" cy="94" r="9" fill="' + W + '"/>'
      + '<circle cx="60" cy="38" r="11"/><circle cx="44" cy="50" r="11"/><circle cx="76" cy="50" r="11"/>'
      + '<circle cx="60" cy="60" r="11"/><circle cx="36" cy="68" r="10"/><circle cx="84" cy="68" r="10"/>'
      + '<circle cx="52" cy="78" r="10"/><circle cx="68" cy="78" r="10"/><circle cx="60" cy="94" r="9"/>'
      + '<path d="M40 46q-3 4-2 8M72 46q-3 4-2 8M48 74q-3 4-2 8" stroke="' + W + '" stroke-width="2"/>',

    pear: G(60, 108, 28, 5)
      + '<path d="M60 20c-10 0-12 12-10 22-12 10-16 26-10 40 6 14 34 14 40 0 6-14 2-30-10-40 2-10 0-22-10-22z" fill="' + W + '"/>'
      + '<path d="M60 20c10 0 12 12 10 22 12 10 16 26 10 40-6 14-34 14-40 0z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 20c-10 0-12 12-10 22-12 10-16 26-10 40 6 14 34 14 40 0 6-14 2-30-10-40 2-10 0-22-10-22z"/>'
      + '<path d="M60 20V10" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M60 16q12-10 22-6-4 14-22 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M44 62q-4 14 2 24" stroke="' + W + '" stroke-width="3"/>'
      + '<circle cx="76" cy="76" r="1.4" fill="' + M + '"/><circle cx="70" cy="88" r="1.2" fill="' + M + '"/>',

    orange: G(60, 108, 34, 5)
      + '<circle cx="60" cy="66" r="34" fill="' + W + '"/>'
      + '<path d="M60 32a34 34 0 0 1 0 68z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="66" r="34"/>'
      + '<path d="M60 32V20" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M60 24q14-12 24-6-4 16-24 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M42 48q-8 10-8 24" stroke="' + W + '" stroke-width="4"/>'
      + '<circle cx="74" cy="52" r="1.4" fill="' + M + '"/><circle cx="80" cy="70" r="1.4" fill="' + M + '"/>'
      + '<circle cx="68" cy="84" r="1.4" fill="' + M + '"/><circle cx="50" cy="80" r="1.4" fill="' + M + '"/>'
      + '<circle cx="52" cy="60" r="1.4" fill="' + M + '"/>'
      + '<path d="M60 66L86 46" stroke="' + M + '" stroke-width="0.9"/>',

    watermelon: G(60, 106, 44, 5)
      + '<path d="M12 42h96a48 48 0 0 1-96 0z" fill="' + W + '"/>'
      + '<path d="M60 42h48a48 48 0 0 1-48 48z" fill="' + L + '" stroke="none"/>'
      + '<path d="M12 42h96" stroke="' + K + '" stroke-width="2.4"/>'
      + '<path d="M12 42h96a48 48 0 0 1-96 0z"/>'
      + '<path d="M20 48h80a40 40 0 0 1-80 0z" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M36 60l2 5 3-5M56 68l2 5 3-5M76 60l2 5 3-5M46 54l2 5 3-5M66 54l2 5 3-5" fill="' + D + '" stroke="none"/>'
      + '<path d="M24 52q36 6 72 0" stroke="' + M + '" stroke-width="1"/>',

    piano: G(60, 108, 46, 5)
      + '<path d="M16 34h88v52H16z" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M20 38h80v34H20z" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M20 60h80" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M34 38v22M48 38v22M62 38v22M76 38v22M90 38v22" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M29 38v14h8v-14zM43 38v14h8v-14zM71 38v14h8v-14zM85 38v14h8v-14z" fill="' + K + '" stroke="none"/>'
      + '<path d="M28 86h8M84 86h8" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M20 44h80" stroke="' + M + '" stroke-width="1"/>',

    flute: G(60, 104, 44, 4)
      + '<rect x="14" y="52" width="92" height="14" rx="7" fill="' + L + '"/>'
      + '<path d="M14 59h92v7a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7z" fill="' + M + '" stroke="none"/>'
      + '<rect x="14" y="52" width="92" height="14" rx="7"/>'
      + '<ellipse cx="14" cy="59" rx="4" ry="7" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M22 52v14" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="36" cy="59" r="2.6" fill="' + D + '"/><circle cx="52" cy="59" r="2.6" fill="' + D + '"/>'
      + '<circle cx="68" cy="59" r="2.6" fill="' + D + '"/><circle cx="84" cy="59" r="2.6" fill="' + D + '"/>'
      + '<circle cx="36" cy="47" r="4" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="68" cy="47" r="4" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M22 56h76" stroke="' + W + '" stroke-width="2"/>',

    guitar: G(54, 112, 32, 5)
      + '<path d="M66 44l30-30 6 6-30 30z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<rect x="90" y="8" width="14" height="16" rx="2" transform="rotate(45 97 16)" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="44" cy="76" r="28" fill="' + W + '"/>'
      + '<path d="M44 48a28 28 0 0 1 0 56z" fill="' + L + '" stroke="none"/>'
      + '<path d="M62 52q16-4 20-14-12-4-22 4z" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M62 94q16 4 20 14-12 4-22-4z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="44" cy="76" r="28"/>'
      + '<circle cx="44" cy="76" r="10" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="44" cy="76" r="7" fill="' + W + '" stroke="none"/>'
      + '<rect x="26" y="72" width="36" height="8" rx="2" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M34 82v14M40 83v12M48 83v12M54 82v14" stroke="' + M + '" stroke-width="0.9"/>'
      + '<path d="M34 84L96 18M40 85l56-62M48 85l48-62M54 84l42-62" stroke="' + K + '" stroke-width="0.8"/>'
      + '<path d="M70 40l6 6M76 34l6 6M82 28l6 6" stroke="' + K + '" stroke-width="1.2"/>',

    /* ---------- 蒙氏教具与生活物品 ---------- */
    mysterybag: G(60, 110, 34, 5)
      + '<path d="M40 38q20-12 40 0l10 58q-30 12-60 0z" fill="' + L + '"/>'
      + '<path d="M60 34q20 0 20 4l10 58q-16 6-30 6z" fill="' + M + '" stroke="none"/>'
      + '<path d="M40 38q20-12 40 0l10 58q-30 12-60 0z"/>'
      + '<path d="M40 38q-2-16 10-18 4 8-2 16M80 38q2-16-10-18-4 8 2 16" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M36 42h48" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M44 52q-4 24-2 38M76 52q4 24 2 38" stroke="' + M + '" stroke-width="1.2"/>'
      + '<text x="60" y="82" font-size="34" font-family="serif" font-weight="bold" fill="' + D + '" stroke="none" text-anchor="middle">?</text>',

    numberrod: G(60, 108, 46, 5)
      + '<rect x="16" y="64" width="22" height="24" rx="2" fill="' + W + '"/>'
      + '<rect x="16" y="64" width="11" height="24" fill="' + D + '" stroke="none"/>'
      + '<rect x="16" y="64" width="22" height="24" rx="2"/>'
      + '<rect x="38" y="64" width="44" height="24" rx="2" fill="' + W + '"/>'
      + '<path d="M49 64v24M60 64v24M71 64v24" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M38 64h11v24H38zM60 64h11v24H60z" fill="' + D + '" stroke="none"/>'
      + '<rect x="38" y="64" width="44" height="24" rx="2"/>'
      + '<path d="M16 60h66" stroke="' + M + '" stroke-width="1" stroke-dasharray="3 3"/>'
      + '<path d="M16 94h66" stroke="' + M + '" stroke-width="1.4"/>',

    pinktower: G(60, 110, 40, 5)
      + '<rect x="22" y="84" width="76" height="20" rx="1" fill="' + L + '"/>'
      + '<rect x="60" y="84" width="38" height="20" fill="' + M + '" stroke="none"/>'
      + '<rect x="22" y="84" width="76" height="20" rx="1"/>'
      + '<rect x="30" y="64" width="60" height="20" rx="1" fill="' + L + '"/>'
      + '<rect x="60" y="64" width="30" height="20" fill="' + M + '" stroke="none"/>'
      + '<rect x="30" y="64" width="60" height="20" rx="1"/>'
      + '<rect x="38" y="44" width="44" height="20" rx="1" fill="' + L + '"/>'
      + '<rect x="60" y="44" width="22" height="20" fill="' + M + '" stroke="none"/>'
      + '<rect x="38" y="44" width="44" height="20" rx="1"/>'
      + '<rect x="46" y="24" width="28" height="20" rx="1" fill="' + L + '"/>'
      + '<rect x="60" y="24" width="14" height="20" fill="' + M + '" stroke="none"/>'
      + '<rect x="46" y="24" width="28" height="20" rx="1"/>'
      + '<path d="M22 84l6-4M30 64l6-4M38 44l6-4" stroke="' + W + '" stroke-width="1.6"/>',

    threecard: '<rect x="34" y="20" width="66" height="80" rx="5" transform="rotate(8 67 60)" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<rect x="20" y="18" width="66" height="82" rx="5" fill="' + W + '"/>'
      + '<rect x="20" y="18" width="66" height="82" rx="5"/>'
      + '<rect x="28" y="28" width="50" height="42" rx="2" fill="' + P1 + '" stroke="' + M + '" stroke-width="1.2"/>'
      + '<circle cx="53" cy="48" r="11" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="49" cy="45" r="2" fill="' + K + '"/><circle cx="57" cy="45" r="2" fill="' + K + '"/>'
      + '<path d="M30 82h44M30 90h30" stroke="' + K + '" stroke-width="2"/>',

    practical: G(60, 110, 36, 5)
      + '<path d="M38 32l22 10 22-10 16 16-14 12-8-6v44H44V54l-8 6-14-12z" fill="' + W + '"/>'
      + '<path d="M60 42v66h16V54l8 6 14-12-16-16z" fill="' + L + '" stroke="none"/>'
      + '<path d="M38 32l22 10 22-10 16 16-14 12-8-6v44H44V54l-8 6-14-12z"/>'
      + '<path d="M60 42v66" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="60" cy="58" r="3" fill="' + D + '"/><circle cx="60" cy="74" r="3" fill="' + D + '"/>'
      + '<circle cx="60" cy="90" r="3" fill="' + D + '"/>'
      + '<path d="M44 46l-6 4M76 46l6 4" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M44 100h32" stroke="' + K + '" stroke-width="2.2"/>',

    button: G(60, 108, 28, 5)
      + '<circle cx="60" cy="58" r="32" fill="' + L + '"/>'
      + '<path d="M60 26a32 32 0 0 1 0 64z" fill="' + M + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="32"/>'
      + '<circle cx="60" cy="58" r="24" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="60" cy="58" r="19" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<circle cx="52" cy="50" r="3" fill="' + D + '"/><circle cx="68" cy="50" r="3" fill="' + D + '"/>'
      + '<circle cx="52" cy="66" r="3" fill="' + D + '"/><circle cx="68" cy="66" r="3" fill="' + D + '"/>'
      + '<path d="M52 50q16 16 16 16M68 50q-16 16-16 16" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M40 42q-4 8-4 16" stroke="' + W + '" stroke-width="3"/>',

    zip: '<path d="M24 14v92M96 14v92" stroke="' + K + '" stroke-width="2.2"/>'
      + '<path d="M30 18v84M90 18v84" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M24 22h12M24 30h12M24 38h12M24 46h12M24 54h12M24 62h12M24 70h12M24 78h12M24 86h12M24 94h12" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M96 22H84M96 30H84M96 38H84M96 46H84M96 54H84M96 62H84M96 70H84M96 78H84M96 86H84M96 94H84" stroke="' + K + '" stroke-width="2"/>'
      + '<rect x="48" y="42" width="24" height="28" rx="4" fill="' + L + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M54 48h12v12H54z" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M60 70v22" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M52 70h16v6H52z" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>',

    shoe: G(60, 108, 46, 5)
      + '<path d="M18 82q0-22 14-30l12 12 16 4 22 12q14 4 14 16v6H18z" fill="' + L + '"/>'
      + '<path d="M60 68l22 12q14 4 14 16v6H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M18 82q0-22 14-30l12 12 16 4 22 12q14 4 14 16v6H18z"/>'
      + '<path d="M14 88h92v10q0 4-6 4H20q-6 0-6-4z" fill="' + W + '"/>'
      + '<path d="M14 88h92v10q0 4-6 4H20q-6 0-6-4z"/>'
      + '<path d="M14 94h92" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M44 62l12 6M48 68l12 4M52 74l12 3" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M32 54q8-4 14 2" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M24 80q8 4 14 2" stroke="' + W + '" stroke-width="2"/>',

    towel: G(60, 110, 34, 5)
      + '<rect x="24" y="16" width="72" height="86" rx="3" fill="' + W + '"/>'
      + '<path d="M60 16h36v86H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="24" y="16" width="72" height="86" rx="3"/>'
      + '<path d="M24 36h72M24 44h72" stroke="' + M + '" stroke-width="1.6"/>'
      + '<path d="M24 84h72M24 90h72" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M34 102v8M44 102v8M54 102v8M64 102v8M74 102v8M84 102v8" stroke="' + K + '" stroke-width="1.4"/>',

    fork: G(60, 110, 22, 4)
      + '<path d="M34 18v26q0 14 26 14t26-14V18" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M42 18v26M52 18v26M62 18v26M72 18v26" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M46 18v26M56 18v26M66 18v26" stroke="' + W + '" stroke-width="1"/>'
      + '<path d="M34 40q0 18 26 18" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M60 58v44" stroke="' + K + '" stroke-width="7"/>'
      + '<path d="M60 58v44" stroke="' + L + '" stroke-width="3"/>'
      + '<path d="M60 102v6" stroke="' + K + '" stroke-width="2"/>',

    plate: G(60, 108, 40, 5)
      + '<ellipse cx="60" cy="62" rx="44" ry="36" fill="' + L + '"/>'
      + '<path d="M60 26a44 36 0 0 1 0 72z" fill="' + M + '" stroke="none"/>'
      + '<ellipse cx="60" cy="62" rx="44" ry="36"/>'
      + '<ellipse cx="60" cy="62" rx="32" ry="25" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<ellipse cx="60" cy="62" rx="26" ry="20" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M32 48q10-12 26-14" stroke="' + W + '" stroke-width="3"/>',

    brush: G(60, 110, 24, 4)
      + '<rect x="52" y="22" width="16" height="54" rx="6" fill="' + W + '"/>'
      + '<path d="M60 22h8v54h-8z" fill="' + L + '" stroke="none"/>'
      + '<rect x="52" y="22" width="16" height="54" rx="6"/>'
      + '<path d="M48 76h24v8H48z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M50 84v16M54 84v18M58 84v18M62 84v18M66 84v18M70 84v16" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M56 34v30" stroke="' + M + '" stroke-width="1.2"/>',

    tray: G(60, 108, 44, 5)
      + '<path d="M14 52h92l-8 44H22z" fill="' + L + '"/>'
      + '<path d="M60 52h46l-8 44H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M14 52h92l-8 44H22z"/>'
      + '<path d="M14 52l10-18h72l10 18z" fill="' + W + '"/>'
      + '<path d="M14 52l10-18h72l10 18z"/>'
      + '<rect x="44" y="62" width="32" height="22" rx="3" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M50 70h20M50 76h14" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M18 58h84" stroke="' + M + '" stroke-width="1"/>',

    /* ---------- 实验室新增物品 ---------- */
    feather: G(60, 108, 30, 4)
      + '<path d="M60 18q22 18 16 44-6 26-16 38-10-12-16-38-6-26 16-44z" fill="' + W + '"/>'
      + '<path d="M60 18q22 18 16 44-6 26-16 38z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 18q22 18 16 44-6 26-16 38-10-12-16-38-6-26 16-44z"/>'
      + '<path d="M60 26v70M60 40l-10 8M60 40l10 8M60 56l-12 8M60 56l12 8M60 72l-10 8M60 72l10 8M60 88l-7 6" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M60 96v10" stroke="' + K + '" stroke-width="2"/>',

    coin: G(60, 108, 30, 4)
      + '<circle cx="60" cy="58" r="34" fill="' + W + '"/>'
      + '<path d="M60 24a34 34 0 0 1 0 68z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="34"/>'
      + '<circle cx="60" cy="58" r="26" fill="none" stroke="' + M + '" stroke-width="1.4"/>'
      + '<text x="60" y="72" text-anchor="middle" font-size="36" font-weight="700" fill="' + K + '" font-family="serif">1</text>'
      + '<path d="M34 40q8-8 18-10" stroke="' + W + '" stroke-width="3"/>',

    key: G(60, 108, 34, 4)
      + '<circle cx="42" cy="42" r="18" fill="none" stroke="' + K + '" stroke-width="7"/>'
      + '<circle cx="42" cy="42" r="18" fill="none" stroke="' + W + '" stroke-width="3"/>'
      + '<path d="M54 54l34 34" stroke="' + K + '" stroke-width="7"/>'
      + '<path d="M54 54l34 34" stroke="' + W + '" stroke-width="3"/>'
      + '<path d="M76 76l8 8M84 68l8 8M70 82l8 8" stroke="' + K + '" stroke-width="6"/>'
      + '<path d="M76 76l8 8M84 68l8 8M70 82l8 8" stroke="' + W + '" stroke-width="2"/>'
      + '<circle cx="42" cy="42" r="6" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>',

    candle: G(60, 110, 26, 4)
      + '<path d="M60 18q6 8 0 14-6-6 0-14z" fill="' + M + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M60 20q10 2 12 10-8 4-12-2-4 6-12 2 2-8 12-10z" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<rect x="48" y="34" width="24" height="58" rx="4" fill="' + W + '"/>'
      + '<path d="M60 34h12v58h-12z" fill="' + L + '" stroke="none"/>'
      + '<rect x="48" y="34" width="24" height="58" rx="4"/>'
      + '<path d="M48 92h24v10q0 4-4 4H52q-4 0-4-4z" fill="' + L + '"/>'
      + '<path d="M48 92h24v10q0 4-4 4H52q-4 0-4-4z"/>'
      + '<path d="M54 50v34M66 46v38" stroke="' + M + '" stroke-width="1"/>',

    paper: G(60, 108, 34, 4)
      + '<rect x="30" y="20" width="60" height="76" rx="3" fill="' + W + '" transform="rotate(-4 60 58)"/>'
      + '<rect x="30" y="20" width="60" height="76" rx="3" transform="rotate(-4 60 58)"/>'
      + '<path d="M38 40l40-3M38 52l40-3M38 64l28-2M38 76l20-2" stroke="' + M + '" stroke-width="2" transform="rotate(-4 60 58)"/>'
      + '<path d="M84 24q6 2 4 8l-2 2" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M60 100q-16 4-28 0" stroke="' + L + '" stroke-width="2"/>',

    sponge: G(60, 108, 38, 5)
      + '<rect x="20" y="40" width="80" height="52" rx="10" fill="' + W + '"/>'
      + '<path d="M60 40h40v52H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="20" y="40" width="80" height="52" rx="10"/>'
      + '<circle cx="38" cy="58" r="5" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="58" cy="70" r="6" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="80" cy="56" r="5" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="72" cy="80" r="4" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="44" cy="82" r="4" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M24 48q8-6 20-6" stroke="' + W + '" stroke-width="2.4"/>'
  });
})(window);
