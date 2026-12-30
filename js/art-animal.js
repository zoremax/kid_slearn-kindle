/* 写实动物图鉴 · 32 种，博物插图风格，灰阶体积、毛发与结构细节 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var H = P.Art.H, C = H.C, K = C.K, D = C.D, M = C.M, L = C.L, P1 = C.P, W = C.W;
  var G = H.G, E = H.E;

  P.Art.add({
    /* ---------- 基础动物 ---------- */
    chick: G(60, 108, 32, 5)
      + '<path d="M30 78q0-28 30-28 30 0 30 28 0 20-30 20-30 0-30-20z" fill="' + W + '"/>'
      + '<path d="M60 50q30 0 30 28 0 20-30 20z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="46" r="20" fill="' + W + '"/>'
      + '<path d="M60 26a20 20 0 0 1 0 40z" fill="' + L + '" stroke="none"/>'
      + '<path d="M30 78q0-28 30-28 30 0 30 28 0 20-30 20-30 0-30-20z"/>'
      + '<circle cx="60" cy="46" r="20"/>'
      + '<path d="M40 68q18 14 38 0" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M44 68q8 8 16 8M76 68q-8 8-16 8" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M74 44l16 4-16 6z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(69, 40, 3) + '<path d="M54 24l4-7 5 6" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M50 98l-4 8M70 98l4 8M44 106h10M66 106h10" stroke="' + K + '" stroke-width="2.2"/>',

    rabbit: G(60, 110, 30, 5)
      + '<ellipse cx="44" cy="30" rx="8" ry="24" transform="rotate(-10 44 30)" fill="' + W + '"/>'
      + '<ellipse cx="74" cy="30" rx="8" ry="24" transform="rotate(10 74 30)" fill="' + W + '"/>'
      + '<ellipse cx="44" cy="30" rx="4" ry="17" transform="rotate(-10 44 30)" fill="' + L + '" stroke="none"/>'
      + '<ellipse cx="74" cy="30" rx="4" ry="17" transform="rotate(10 74 30)" fill="' + L + '" stroke="none"/>'
      + '<ellipse cx="44" cy="30" rx="8" ry="24" transform="rotate(-10 44 30)"/>'
      + '<ellipse cx="74" cy="30" rx="8" ry="24" transform="rotate(10 74 30)"/>'
      + '<ellipse cx="60" cy="80" rx="30" ry="26" fill="' + W + '"/>'
      + '<path d="M60 54a30 26 0 0 1 0 52z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="54" r="20" fill="' + W + '"/>'
      + '<ellipse cx="60" cy="80" rx="30" ry="26"/><circle cx="60" cy="54" r="20"/>'
      + '<ellipse cx="54" cy="88" rx="13" ry="15" fill="' + P1 + '" stroke="' + M + '" stroke-width="1.2"/>'
      + E(51, 51, 3) + E(69, 51, 3)
      + '<path d="M56 61l4 4 4-4M60 65v4" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M36 96q-8 2-8 8h16M84 96q8 2 8 8H76" fill="' + W + '"/>'
      + '<circle cx="88" cy="86" r="8" fill="' + W + '"/>'
      + '<path d="M38 66l-6 2M82 66l6 2" stroke="' + M + '" stroke-width="1.1"/>',

    panda: G(60, 110, 36, 5)
      + '<circle cx="38" cy="32" r="10" fill="' + D + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="82" cy="32" r="10" fill="' + D + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<ellipse cx="60" cy="82" rx="34" ry="26" fill="' + W + '"/>'
      + '<path d="M60 56a34 26 0 0 1 0 52z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="52" r="24" fill="' + W + '"/>'
      + '<ellipse cx="60" cy="82" rx="34" ry="26"/><circle cx="60" cy="52" r="24"/>'
      + '<path d="M30 72q-8 10 0 22 8 6 16 0l-2-20zM90 72q8 10 0 22-8 6-16 0l2-20z" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<ellipse cx="48" cy="50" rx="7" ry="9" transform="rotate(-18 48 50)" fill="' + D + '"/>'
      + '<ellipse cx="72" cy="50" rx="7" ry="9" transform="rotate(18 72 50)" fill="' + D + '"/>'
      + E(48, 50, 2.4) + E(72, 50, 2.4)
      + '<ellipse cx="60" cy="62" rx="5" ry="3.5" fill="' + D + '"/>'
      + '<path d="M54 68q6 5 12 0" stroke-width="1.6"/>'
      + '<path d="M40 94l-4 12h14M80 94l4 12H70" fill="' + D + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<path d="M98 24v72" stroke="' + M + '" stroke-width="3"/>'
      + '<path d="M98 46q-12-6-14-14 12 0 14 14zM98 62q12-6 14-14-12 0-14 14z" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>',

    fox: G(60, 110, 38, 5)
      + '<path d="M76 90q26 2 28-22-2-14-14-16 10 12 2 22-8 8-20 6z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M96 64q4 8-4 16-6 6-14 6 12-2 18-14z" fill="' + W + '" stroke="none"/>'
      + '<path d="M34 52l4-22 14 12h16l14-12 4 22z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M40 56q20-10 40 0l12 16-14 26H42L28 72z" fill="' + W + '"/>'
      + '<path d="M60 46q20 0 32 26l-14 26H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M40 56q20-10 40 0l12 16-14 26H42L28 72z"/>'
      + '<path d="M34 60q-12 10-10 26 2 14 18 20 12 4 18-6-14 0-20-12-4-10 2-22z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M42 72q18 14 36 0-18 24-36 0z" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>'
      + E(48, 58, 2.8) + E(72, 58, 2.8)
      + '<path d="M54 66l6 5 6-5z" fill="' + D + '"/>'
      + '<path d="M42 102v6M78 102v6" stroke="' + K + '" stroke-width="2.6"/>',

    bear: G(60, 110, 38, 5)
      + '<circle cx="34" cy="38" r="9" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="86" cy="38" r="9" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M24 86q0-26 36-26 36 0 36 26 0 20-36 20-36 0-36-20z" fill="' + L + '"/>'
      + '<path d="M60 60q36 0 36 26 0 20-36 20z" fill="' + M + '" stroke="none"/>'
      + '<circle cx="60" cy="46" r="23" fill="' + L + '"/>'
      + '<path d="M60 23a23 23 0 0 1 0 46z" fill="' + M + '" stroke="none"/>'
      + '<path d="M24 86q0-26 36-26 36 0 36 26 0 20-36 20-36 0-36-20z"/>'
      + '<circle cx="60" cy="46" r="23"/>'
      + '<ellipse cx="60" cy="58" rx="10" ry="8" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M42 78q-8 12 2 22M78 78q8 12-2 22" stroke="' + K + '" stroke-width="1.6"/>'
      + E(50, 43, 2.8) + E(70, 43, 2.8)
      + '<ellipse cx="60" cy="54" rx="4" ry="3" fill="' + D + '"/>'
      + '<path d="M54 60q6 5 12 0" stroke-width="1.6"/>'
      + '<path d="M34 104l-3 5M46 106l-2 4M74 106l2 4M86 104l3 5" stroke="' + K + '" stroke-width="1.4"/>',

    duck: '<ellipse cx="60" cy="96" rx="46" ry="7" fill="' + P1 + '" stroke="none"/>'
      + '<path d="M18 68q0-22 28-22h22q18 0 22 14l6 4-8 8q-6 14-30 14-32 0-40-18z" fill="' + W + '"/>'
      + '<path d="M50 46h18q18 0 22 14l6 4-8 8q-6 14-30 14z" fill="' + L + '" stroke="none"/>'
      + '<path d="M18 68q0-22 28-22h22q18 0 22 14l6 4-8 8q-6 14-30 14-32 0-40-18z"/>'
      + '<path d="M34 60q18-8 34 4-10 16-28 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M40 62q10 4 20 2M38 68q10 4 18 2" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="34" cy="42" r="14" fill="' + W + '"/>'
      + '<path d="M34 28a14 14 0 0 1 0 28z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="34" cy="42" r="14"/>'
      + '<path d="M20 46L6 50l14 5z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(38, 38, 2.4)
      + '<path d="M12 90q16 5 32 0t32 0 32 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M22 98q18 4 36 0t36 0" stroke="' + L + '" stroke-width="1.2"/>',

    tiger: G(60, 110, 46, 5)
      + '<path d="M100 70q18-6 14-22-4-10-12-6 6 8-2 14-8 6-8 16z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M104 50l4-6M100 58l6-4" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M18 70q0-20 30-20h30q20 0 22 18-2 16-20 18H38q-20 0-20-16z" fill="' + L + '"/>'
      + '<path d="M40 86h40q20-2 22-18-2 16-20 18z" fill="' + W + '" stroke="none"/>'
      + '<path d="M18 70q0-20 30-20h30q20 0 22 18-2 16-20 18H38q-20 0-20-16z"/>'
      + '<circle cx="32" cy="48" r="16" fill="' + L + '"/>'
      + '<path d="M20 40l2-10 10 6M44 40l-2-10-10 6" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="32" cy="48" r="16"/>'
      + '<path d="M28 58q4 6 10 0" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(26, 45, 2.4) + E(38, 45, 2.4)
      + '<path d="M48 52v14M60 50v16M72 52v14M84 56v12M54 68l-4 14M78 68l4 14" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M32 84v22M48 86v20M76 86v20M92 82v24" stroke="' + K + '" stroke-width="5"/>'
      + '<path d="M28 106h10M44 106h10M72 106h10M88 106h10" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M18 60l-8-2M18 64l-8 2" stroke="' + M + '" stroke-width="1"/>',

    frog: G(60, 108, 38, 5)
      + '<circle cx="38" cy="36" r="12" fill="' + L + '" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="82" cy="36" r="12" fill="' + L + '" stroke="' + K + '" stroke-width="2"/>'
      + '<ellipse cx="60" cy="74" rx="36" ry="28" fill="' + L + '"/>'
      + '<path d="M60 46a36 28 0 0 1 0 56z" fill="' + M + '" stroke="none"/>'
      + '<ellipse cx="60" cy="74" rx="36" ry="28"/>'
      + '<circle cx="38" cy="36" r="12"/><circle cx="82" cy="36" r="12"/>'
      + E(38, 36, 4) + E(82, 36, 4)
      + '<ellipse cx="60" cy="82" rx="22" ry="16" fill="' + W + '" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M40 62q20 12 40 0" stroke-width="2"/>'
      + '<path d="M24 92l-14 12 6 2 10-6M96 92l14 12-6 2-10-6" fill="' + L + '"/>'
      + '<path d="M24 92l-14 12 6 2 10-6M96 92l14 12-6 2-10-6"/>'
      + '<circle cx="34" cy="66" r="2" fill="' + M + '"/><circle cx="86" cy="66" r="2" fill="' + M + '"/>',

    penguin: G(60, 110, 30, 5)
      + '<path d="M34 36q0-22 26-22t26 22v50q0 20-26 20T34 86z" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M42 44q0-14 18-14t18 14v54q0 16-18 16t-18-16z" fill="' + W + '" stroke="none"/>'
      + '<path d="M34 36q0-22 26-22t26 22v50q0 20-26 20T34 86z"/>'
      + '<path d="M42 44q0-14 18-14t18 14v54q0 16-18 16t-18-16z" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M34 54q-12 12-8 34 8-2 12-14zM86 54q12 12 8 34-8-2-12-14z" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + E(51, 36, 2.8) + E(69, 36, 2.8)
      + '<path d="M56 42l4 8 4-8z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M44 104l-10 6h18M76 104l10 6H68" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M46 68q14 6 28 0M48 80q12 4 24 0" stroke="' + L + '" stroke-width="1"/>',

    owl: G(60, 110, 32, 5)
      + '<path d="M28 34l-6-14 18 8M92 34l6-14-18 8" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M30 44q0-22 30-22t30 22v42q0 20-30 20T30 86z" fill="' + L + '"/>'
      + '<path d="M60 22q30 0 30 22v42q0 20-30 20z" fill="' + M + '" stroke="none"/>'
      + '<path d="M30 44q0-22 30-22t30 22v42q0 20-30 20T30 86z"/>'
      + '<circle cx="46" cy="46" r="12" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="74" cy="46" r="12" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + E(46, 46, 5) + E(74, 46, 5)
      + '<path d="M56 54l4 8 4-8z" fill="' + D + '"/>'
      + '<ellipse cx="60" cy="80" rx="20" ry="22" fill="' + P1 + '" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M46 68q5 5 10 0M64 68q5 5 10 0M44 78q6 5 12 0M64 78q6 5 12 0M50 88q5 5 10 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M48 104l-5 6h12M72 104l5 6H65" stroke="' + K + '" stroke-width="2"/>',

    fish: '<ellipse cx="60" cy="98" rx="40" ry="5" fill="' + P1 + '" stroke="none"/>'
      + '<path d="M88 58l24-18v36z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M44 36q14-16 32-4l-4 8z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M14 58q22-26 54-20 18 4 24 20-6 18-24 22-32 4-54-22z" fill="' + W + '"/>'
      + '<path d="M14 58q22-26 54-20 18 4 24 20z" fill="' + L + '" stroke="none"/>'
      + '<path d="M14 58q22-26 54-20 18 4 24 20-6 18-24 22-32 4-54-22z"/>'
      + '<path d="M44 72q14 16 28 4l-8-14z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M40 40q-8 18 0 36" stroke="' + M + '" stroke-width="1.6"/>'
      + '<path d="M52 44q8 14 0 28M64 42q8 16 0 32M76 44q8 14 0 28" stroke="' + M + '" stroke-width="1"/>'
      + E(28, 54, 3.4) + '<circle cx="40" cy="48" r="1.4" fill="' + M + '"/>'
      + '<path d="M92 48l8-4M92 68l8 4" stroke="' + M + '" stroke-width="1"/>',

    /* ---------- 扩展动物 ---------- */
    elephant: G(60, 112, 44, 5)
      + '<path d="M104 56q-4-8-10-6l-4 8 4 4z" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M18 60q0-26 30-26 24 0 30 22 8 0 12 10 4 12-4 18l-4 22H22l-4-28z" fill="' + L + '"/>'
      + '<path d="M60 34q24 0 30 22 8 0 12 10 4 12-4 18l-4 22H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M18 60q0-26 30-26 24 0 30 22 8 0 12 10 4 12-4 18l-4 22H22l-4-28z"/>'
      + '<path d="M28 48q-12 4-12 20 0 18 12 22 12-4 14-22 0-16-14-20z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M26 54q-6 12-4 26M32 56q-2 12 2 24" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M84 54q10 6 10 20 0 22-12 30-8 6-14 0l-4-6" fill="' + L + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M88 78l-3 4M86 86l-3 4M82 94l-3 4" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M84 68l14 8-12 4z" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(78, 56, 2.6)
      + '<path d="M28 86v24M46 86v24M70 86v24M84 86v24" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M22 110h12M40 110h12M64 110h12M78 110h12" stroke="' + K + '" stroke-width="2.4"/>'
      + '<path d="M18 62l-6 26" stroke="' + K + '" stroke-width="1.8"/>',

    giraffe: G(60, 114, 36, 5)
      + '<path d="M30 76q0-16 20-16 20 0 22 18 0 10-10 12H38q-8-2-8-14z" fill="' + L + '"/>'
      + '<path d="M50 60q20 0 22 18 0 10-10 12H50z" fill="' + M + '" stroke="none"/>'
      + '<path d="M30 76q0-16 20-16 20 0 22 18 0 10-10 12H38q-8-2-8-14z"/>'
      + '<path d="M62 62q0-24 6-42 2-8 10-8l8 4-2 8-6 2q-4 18-2 38z" fill="' + L + '"/>'
      + '<path d="M62 62q0-24 6-42 2-8 10-8l8 4-2 8-6 2q-4 18-2 38z"/>'
      + '<path d="M78 16l8-12 4 12z" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M72 16l-4-10" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="70" cy="14" r="3" fill="' + D + '"/>'
      + '<path d="M84 14l12 2-10 5z" fill="' + W + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(82, 17, 2)
      + '<polygon points="38,68 46,64 48,72 40,76" fill="' + M + '" stroke="none"/>'
      + '<polygon points="54,66 62,64 64,72 56,74" fill="' + M + '" stroke="none"/>'
      + '<polygon points="44,78 52,76 54,84 46,86" fill="' + M + '" stroke="none"/>'
      + '<polygon points="68,30 74,28 76,36 70,38" fill="' + M + '" stroke="none"/>'
      + '<polygon points="70,44 76,42 78,50 72,52" fill="' + M + '" stroke="none"/>'
      + '<path d="M36 86v26M48 86v26M64 86v26M72 86v26" stroke="' + K + '" stroke-width="3.2"/>'
      + '<path d="M32 112h8M44 112h8M60 112h8M68 112h8" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M28 74l-8 24" stroke="' + K + '" stroke-width="1.6"/>',

    camel: G(60, 112, 44, 5)
      + '<path d="M24 58q6-20 18-18 10 2 12 18 4-16 16-16 14 0 18 22l-6 22H20z" fill="' + L + '"/>'
      + '<path d="M54 58q4-16 16-16 14 0 18 22l-6 22H54z" fill="' + M + '" stroke="none"/>'
      + '<path d="M24 58q6-20 18-18 10 2 12 18 4-16 16-16 14 0 18 22l-6 22H20z"/>'
      + '<path d="M86 52q4-18 12-22 6-4 10 2l4 8-4 8-8-2q-2 8-4 14z" fill="' + L + '"/>'
      + '<path d="M86 52q4-18 12-22 6-4 10 2l4 8-4 8-8-2q-2 8-4 14z"/>'
      + E(104, 38, 2.2)
      + '<path d="M28 84v26M46 84v26M72 84v26M88 84v26" stroke="' + K + '" stroke-width="3.4"/>'
      + '<path d="M24 110h10M42 110h10M68 110h10M84 110h10" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M20 64l-8 20" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M34 52q6 6 12 0M68 50q6 6 12 0" stroke="' + M + '" stroke-width="1"/>',

    whale: '<ellipse cx="60" cy="104" rx="44" ry="5" fill="' + P1 + '" stroke="none"/>'
      + '<path d="M20 70q0-26 36-30 26-2 38 18 8 14-2 22-16 12-42 10-24-2-30-20z" fill="' + L + '"/>'
      + '<path d="M56 40q26-2 38 18 8 14-2 22-16 12-42 10z" fill="' + M + '" stroke="none"/>'
      + '<path d="M20 70q0-26 36-30 26-2 38 18 8 14-2 22-16 12-42 10-24-2-30-20z"/>'
      + '<path d="M94 58l18-14-4 18 4 18z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M52 74q18 14 36 4-10 14-28 10z" fill="' + W + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<path d="M28 80q28 12 54 0" stroke="' + M + '" stroke-width="1.3"/>'
      + '<path d="M34 76v10M42 78v10M50 80v9M58 81v8" stroke="' + M + '" stroke-width="1"/>'
      + E(34, 62, 2.6)
      + '<path d="M56 40q4-6 8-8" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M52 28q-4-8-10-10M58 28q4-8 10-10" stroke="' + M + '" stroke-width="1.2"/>',

    dolphin: '<ellipse cx="60" cy="104" rx="44" ry="5" fill="' + P1 + '" stroke="none"/>'
      + '<path d="M14 66q16-24 44-22 24 2 34 18 4 6 14 4v8q-10 2-16 8-16 14-40 10-24-4-36-26z" fill="' + L + '"/>'
      + '<path d="M58 44q24 2 34 18 4 6 14 4v8q-10 2-16 8-14 12-32 10z" fill="' + M + '" stroke="none"/>'
      + '<path d="M14 66q16-24 44-22 24 2 34 18 4 6 14 4v8q-10 2-16 8-16 14-40 10-24-4-36-26z"/>'
      + '<path d="M58 46l12-20 8 22z" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M44 74l-12 16 20-8z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M14 66L4 70l10 6" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M20 74q22 12 46 2" stroke="' + W + '" stroke-width="1.6"/>'
      + E(28, 62, 2.4),

    seal: G(60, 108, 46, 5)
      + '<path d="M12 78q12-16 34-16h28q14 0 18-14 4-12-4-18-10-6-18 4-4 8 4 10" fill="' + L + '"/>'
      + '<path d="M60 62h28q14 0 18-14 4-12-4-18-10-6-18 4-4 8 4 10" fill="' + M + '" stroke="none"/>'
      + '<path d="M12 78q12-16 34-16h28q14 0 18-14 4-12-4-18-10-6-18 4-4 8 4 10"/>'
      + '<path d="M20 76L8 64l14 4z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M50 80q10 10 26 4" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(86, 40, 2.6)
      + '<path d="M96 46l8-2M96 50l8 2M94 54l6 4" stroke="' + M + '" stroke-width="1.1"/>'
      + '<path d="M28 78q16 8 36 4" stroke="' + M + '" stroke-width="1"/>',

    turtle: G(60, 108, 44, 5)
      + '<path d="M28 70l-10-4-4 10 10 4zM92 70l10-4 4 10-10 4z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M22 80l-12 6 4 8 12-4zM98 80l12 6-4 8-12-4z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M104 62q12-4 14 2-4 8-14 6z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M22 78q0-34 38-34t38 34q-12 12-38 12T22 78z" fill="' + L + '"/>'
      + '<path d="M60 44q38 0 38 34-12 12-38 12z" fill="' + M + '" stroke="none"/>'
      + '<path d="M22 78q0-34 38-34t38 34q-12 12-38 12T22 78z"/>'
      + '<polygon points="60,48 76,58 72,74 48,74 44,58" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<path d="M44 58L28 64l4 16 16-6M76 58l16 6-4 16-16-6M48 74l-6 12 18 4 18-4-6-12" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M92 56q14-8 22 0 4 6-2 10-10 4-18-2z" fill="' + L + '"/>'
      + '<path d="M92 56q14-8 22 0 4 6-2 10-10 4-18-2z"/>'
      + E(108, 58, 2.2),

    lizard: G(60, 108, 48, 5)
      + '<path d="M12 76q28 4 44-6" stroke="' + K + '" stroke-width="6"/>'
      + '<path d="M12 76q28 4 44-6" stroke="' + L + '" stroke-width="2.4"/>'
      + '<path d="M44 68q12-16 30-12 18 4 22 16-4 10-20 12-20 2-30-8z" fill="' + L + '"/>'
      + '<path d="M60 56q18 4 22 16-4 10-20 12z" fill="' + M + '" stroke="none"/>'
      + '<path d="M44 68q12-16 30-12 18 4 22 16-4 10-20 12-20 2-30-8z"/>'
      + '<path d="M46 78l-12 18 6 2 12-14M70 82l-6 18 6 2 8-16M88 78l10 18 6-2-8-18M98 74l12 14 6-4-10-14" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M48 62l4-5 4 5 4-6 4 6 4-5 4 5 4-5 4 5" fill="' + L + '" stroke="' + K + '" stroke-width="1"/>'
      + E(98, 66, 2.6) + '<path d="M104 74l8 2" stroke="' + M + '" stroke-width="1"/>',

    butterfly: G(60, 110, 36, 5)
      + '<path d="M58 52C42 22 14 22 14 48c0 16 18 22 44 16z" fill="' + W + '"/>'
      + '<path d="M62 52C78 22 106 22 106 48c0 16-18 22-44 16z" fill="' + W + '"/>'
      + '<path d="M58 70C40 68 24 82 32 98c8 12 22-4 26-22z" fill="' + L + '"/>'
      + '<path d="M62 70C80 68 96 82 88 98c-8 12-22-4-26-22z" fill="' + L + '"/>'
      + '<path d="M58 52C42 22 14 22 14 48c0 16 18 22 44 16z"/>'
      + '<path d="M62 52C78 22 106 22 106 48c0 16-18 22-44 16z"/>'
      + '<path d="M58 70C40 68 24 82 32 98c8 12 22-4 26-22z"/>'
      + '<path d="M62 70C80 68 96 82 88 98c-8 12-22-4-26-22z"/>'
      + '<path d="M20 42q18 4 34 10M100 42q-18 4-34 10M34 90q12-10 22-18M86 90q-12-10-22-18" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="34" cy="44" r="5" fill="' + D + '"/><circle cx="86" cy="44" r="5" fill="' + D + '"/>'
      + '<circle cx="42" cy="86" r="3" fill="' + M + '"/><circle cx="78" cy="86" r="3" fill="' + M + '"/>'
      + '<ellipse cx="60" cy="64" rx="5" ry="26" fill="' + D + '"/>'
      + '<path d="M57 38q-8-14-16-16M63 38q8-14 16-16" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="41" cy="22" r="2" fill="' + K + '"/><circle cx="79" cy="22" r="2" fill="' + K + '"/>',

    bee: '<ellipse cx="60" cy="102" rx="36" ry="4" fill="' + P1 + '" stroke="none"/>'
      + '<ellipse cx="54" cy="42" rx="16" ry="10" transform="rotate(-24 54 42)" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<ellipse cx="78" cy="42" rx="16" ry="10" transform="rotate(24 78 42)" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M46 42q8 4 12 0M74 42q-8 4-12 0" stroke="' + M + '" stroke-width="1"/>'
      + '<ellipse cx="60" cy="76" rx="26" ry="22" fill="' + W + '"/>'
      + '<path d="M42 60q4 16 0 32M54 55q4 21 0 42M68 55q4 21 0 42M80 62q4 14 0 28" stroke="' + K + '" stroke-width="5"/>'
      + '<ellipse cx="60" cy="76" rx="26" ry="22"/>'
      + '<circle cx="60" cy="48" r="15" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M60 33v30" stroke="' + K + '" stroke-width="1"/>'
      + E(54, 46, 2.4) + '<path d="M68 52q4 4 6 2" stroke="' + W + '" stroke-width="1.2"/>'
      + '<path d="M50 36q-6-8-12-8M70 36q6-8 12-8" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M44 72l-10 6M44 84l-10 8M76 72l10 6M76 84l10 8" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M86 76l12-4" stroke="' + K + '" stroke-width="1.8"/>',

    snail: G(60, 108, 44, 5)
      + '<path d="M12 96q6-18 28-18h34q10 0 12 8 2 10-10 10z" fill="' + L + '"/>'
      + '<path d="M12 96q6-18 28-18h34q10 0 12 8 2 10-10 10z"/>'
      + '<circle cx="64" cy="62" r="30" fill="' + W + '"/>'
      + '<path d="M64 62m-24 0a24 24 0 1 1 48 0 19 19 0 1 1-38 0 13 13 0 1 1 26 0 7 7 0 1 1-14 0" stroke="' + K + '" stroke-width="2.4"/>'
      + '<circle cx="64" cy="62" r="30"/>'
      + '<circle cx="64" cy="62" r="30" fill="none" stroke="' + M + '" stroke-width="1" stroke-dasharray="2 4"/>'
      + '<path d="M84 42q14-12 20-4M90 52q14-8 18 2" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="104" cy="38" r="4" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="108" cy="54" r="4" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="104" cy="38" r="1.6" fill="' + K + '"/><circle cx="108" cy="54" r="1.6" fill="' + K + '"/>',

    squirrel: G(60, 112, 38, 5)
      + '<path d="M76 96q30-4 28-34-2-26-20-26-14 0-16 18 10-8 18 0 8 10-2 24-8 10-16 8z" fill="' + L + '"/>'
      + '<path d="M84 36q20 0 20 26 0 30-28 34 16-10 20-28 4-20-12-32z" fill="' + M + '" stroke="none"/>'
      + '<path d="M76 96q30-4 28-34-2-26-20-26-14 0-16 18 10-8 18 0 8 10-2 24-8 10-16 8z"/>'
      + '<path d="M84 36l-4-12 8 6 6-8 2 12" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M32 104q0-26 22-30 20-4 24 18l-2 12z" fill="' + W + '"/>'
      + '<path d="M54 74q20-4 24 18l-2 12H54z" fill="' + L + '" stroke="none"/>'
      + '<path d="M32 104q0-26 22-30 20-4 24 18l-2 12z"/>'
      + '<circle cx="52" cy="50" r="15" fill="' + W + '"/>'
      + '<path d="M52 35a15 15 0 0 1 0 30z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="52" cy="50" r="15"/>'
      + '<path d="M40 40l-4-12 10 8M64 40l4-12-10 8" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(59, 48, 2.6) + '<path d="M66 55l5 3-4 3z" fill="' + D + '"/>'
      + '<ellipse cx="44" cy="96" rx="8" ry="5" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M40 92l-6 8" stroke="' + K + '" stroke-width="1.8"/>',

    horse: G(60, 112, 46, 5)
      + '<path d="M18 62q0-16 18-18h34q18 0 20 18l-4 22H22z" fill="' + L + '"/>'
      + '<path d="M60 44h10q18 0 20 18l-4 22H60z" fill="' + M + '" stroke="none"/>'
      + '<path d="M18 62q0-16 18-18h34q18 0 20 18l-4 22H22z"/>'
      + '<path d="M84 48q6-22 14-28 6-4 10 2l-4 8-8 2-2 20z" fill="' + L + '"/>'
      + '<path d="M84 48q6-22 14-28 6-4 10 2l-4 8-8 2-2 20z"/>'
      + '<path d="M94 20l-2-10 6 6M100 22l6-8-2 10" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M84 44q-10-14-22-14-8 0-12 8 12-2 18 6z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + E(100, 28, 2.4) + '<circle cx="108" cy="36" r="1.4" fill="' + K + '"/>'
      + '<path d="M28 82v28M44 82v28M74 82v28M88 82v28" stroke="' + K + '" stroke-width="4"/>'
      + '<path d="M24 110h9M40 110h9M70 110h9M84 110h9" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M18 58l-8 28" stroke="' + D + '" stroke-width="4"/>'
      + '<path d="M32 60q14 4 26 0" stroke="' + M + '" stroke-width="1"/>',

    cow: G(60, 112, 46, 5)
      + '<path d="M18 58q0-16 18-16h42q20 0 22 18l-2 24H20z" fill="' + W + '"/>'
      + '<path d="M60 42h18q20 0 22 18l-2 24H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M18 58q0-16 18-16h42q20 0 22 18l-2 24H20z"/>'
      + '<path d="M32 48q10 2 12 12-2 10-12 8-8-4-6-12zM68 60q12-4 18 4 2 10-8 12-10 0-10-10z" fill="' + D + '" stroke="none"/>'
      + '<path d="M88 46l14-6 4 10-6 12-12-2z" fill="' + L + '"/>'
      + '<path d="M88 46l14-6 4 10-6 12-12-2z"/>'
      + '<path d="M92 40q-4-12 2-14M104 38q6-10 10-8" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M94 64q8 8 14 0" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.2"/>'
      + E(100, 50, 2.4) + '<circle cx="106" cy="58" r="1.4" fill="' + M + '"/>'
      + '<path d="M28 82v26M44 82v26M72 82v26M88 82v26" stroke="' + K + '" stroke-width="3.6"/>'
      + '<path d="M24 108h9M40 108h9M68 108h9M84 108h9" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M46 84q8 12 16 0" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M18 60l-6 26" stroke="' + K + '" stroke-width="1.8"/>',

    sheep: G(60, 112, 42, 5)
      + '<path d="M24 68a12 12 0 0 1 4-22 14 14 0 0 1 22-10 14 14 0 0 1 24 4 14 14 0 0 1 18 16 12 12 0 0 1-2 24H28a12 12 0 0 1-4-12z" fill="' + W + '"/>'
      + '<path d="M60 36a14 14 0 0 1 24 4 14 14 0 0 1 18 16 12 12 0 0 1-2 24H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M24 68a12 12 0 0 1 4-22 14 14 0 0 1 22-10 14 14 0 0 1 24 4 14 14 0 0 1 18 16 12 12 0 0 1-2 24H28a12 12 0 0 1-4-12z"/>'
      + '<path d="M32 56q8-8 16 0M56 48q8-8 16 0M72 62q8-8 16 0M38 76q8-8 16 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M86 54q14-6 16 10 0 14-10 18l-12-4z" fill="' + D + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M90 52q-8-12 2-14 8 0 6 12M102 56q8-10 2-14" stroke="' + K + '" stroke-width="2.4"/>'
      + E(96, 62, 2.4)
      + '<path d="M36 86v22M52 86v22M74 86v22M86 86v22" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M32 108h9M48 108h9M70 108h9M82 108h9" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>',

    crab: G(60, 110, 48, 5)
      + '<path d="M28 70L12 58 6 68M28 82L10 86 6 98M34 90L20 102 14 104M92 70l16-12 6 10M92 82l18 4 4 12M86 90l14 12 6 2" stroke="' + K + '" stroke-width="2.6"/>'
      + '<path d="M32 58l-14-16-12 4 2 14 14 6zM88 58l14-16 12 4-2 14-14 6z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M20 46l-4 4M100 46l4 4" stroke="' + K + '" stroke-width="2"/>'
      + '<ellipse cx="60" cy="74" rx="34" ry="24" fill="' + W + '"/>'
      + '<path d="M60 50a34 24 0 0 1 0 48z" fill="' + L + '" stroke="none"/>'
      + '<ellipse cx="60" cy="74" rx="34" ry="24"/>'
      + '<path d="M42 64q18 8 36 0M44 84q16-6 32 0" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M46 52v-12M74 52v-12" stroke="' + K + '" stroke-width="2"/>'
      + E(46, 40, 3) + E(74, 40, 3)
      + '<path d="M54 78q6 4 12 0" stroke="' + K + '" stroke-width="1.6"/>',

    octopus: G(60, 112, 44, 5)
      + '<path d="M34 76q-12 18-24 14 8-10 8-20M44 82q-8 20-18 24 12-6 18-16M56 84q-2 20-8 26 10-6 12-22M68 84q2 20 8 26-10-6-12-22M80 82q8 20 18 24-12-6-18-16M90 76q12 18 24 14-8-10-8-20" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M36 52q0-30 24-30t24 30v22q0 12-24 12T36 74z" fill="' + W + '"/>'
      + '<path d="M60 22q24 0 24 30v22q0 12-24 12z" fill="' + L + '" stroke="none"/>'
      + '<path d="M36 52q0-30 24-30t24 30v22q0 12-24 12T36 74z"/>'
      + E(49, 54, 3.4) + E(71, 54, 3.4)
      + '<path d="M54 66q6 5 12 0" stroke-width="1.6"/>'
      + '<circle cx="28" cy="84" r="1.6" fill="' + M + '"/><circle cx="92" cy="84" r="1.6" fill="' + M + '"/>'
      + '<path d="M44 44q6-10 16-10" stroke="' + W + '" stroke-width="3"/>',

    bat: G(60, 110, 44, 5)
      + '<path d="M56 52L12 28q2 18 12 24-8 2-10 14 18-2 26-10 8 6 16 6z" fill="' + L + '"/>'
      + '<path d="M64 52l44-24q-2 18-12 24 8 2 10 14-18-2-26-10-8 6-16 6z" fill="' + L + '"/>'
      + '<path d="M56 52L12 28q2 18 12 24-8 2-10 14 18-2 26-10 8 6 16 6z"/>'
      + '<path d="M64 52l44-24q-2 18-12 24 8 2 10 14-18-2-26-10-8 6-16 6z"/>'
      + '<path d="M56 52L18 34M64 52l38-18M54 62L22 64M66 62l32 2" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M48 42l-4-14 10 8M72 42l4-14-10 8" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<ellipse cx="60" cy="58" rx="11" ry="18" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + E(55, 52, 2.2) + E(65, 52, 2.2)
      + '<path d="M56 62l4 4 4-4" stroke="' + W + '" stroke-width="1.2"/>'
      + '<path d="M56 76l-2 6M64 76l2 6" stroke="' + K + '" stroke-width="1.6"/>',

    kangaroo: G(60, 112, 42, 5)
      + '<path d="M24 102q-14-4-14-14 14-6 24 6" stroke="' + K + '" stroke-width="7"/>'
      + '<path d="M24 102q-14-4-14-14 14-6 24 6" stroke="' + L + '" stroke-width="3"/>'
      + '<path d="M44 52q0-22 20-22 18 0 20 20 4 18-6 34l-2 24H42l-2-26z" fill="' + L + '"/>'
      + '<path d="M64 30q18 0 20 20 4 18-6 34l-2 24H64z" fill="' + M + '" stroke="none"/>'
      + '<path d="M44 52q0-22 20-22 18 0 20 20 4 18-6 34l-2 24H42l-2-26z"/>'
      + '<path d="M62 30q-4-18 2-24 6-4 8 6-2 10-2 18z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M72 30q2-18 8-20 6 0 4 12-4 8-6 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + E(82, 36, 2.4) + '<path d="M88 44l6 2-5 3z" fill="' + D + '"/>'
      + '<path d="M46 78q12 10 22 0" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M42 92l-16 12 8 4 18-10" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M66 96l16 10 8-2-14-12" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M52 60l-8 12 6 2" stroke="' + K + '" stroke-width="2"/>',

    crocodile: G(60, 110, 50, 5)
      + '<path d="M10 78q28-4 46 0l-4 10q-22-2-42-2z" fill="' + L + '"/>'
      + '<path d="M10 78q28-4 46 0l-4 10q-22-2-42-2z"/>'
      + '<path d="M40 66q14-14 36-12 18 2 24 12-2 12-18 14-24 4-38-4z" fill="' + L + '"/>'
      + '<path d="M60 54q18 2 24 12-2 12-18 14-10 2-18 0z" fill="' + M + '" stroke="none"/>'
      + '<path d="M40 66q14-14 36-12 18 2 24 12-2 12-18 14-24 4-38-4z"/>'
      + '<path d="M92 64l22-4 2 8-20 6z" fill="' + W + '"/>'
      + '<path d="M92 64l22-4 2 8-20 6z"/>'
      + '<path d="M96 72l2 4 3-4M102 71l2 4 3-4M108 70l2 4 3-4M114 69l2 4 2-4" fill="' + W + '" stroke="' + K + '" stroke-width="1"/>'
      + E(96, 60, 2.4)
      + '<path d="M46 56l4-6 5 6 5-7 5 7 5-6 5 6 5-6 5 6" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M50 84l-6 16 6 2 8-14M70 84l-4 16 6 2 8-16M92 80l-2 18 6 2 8-18" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M14 76l4-8 4 8 4-8 4 8" stroke="' + M + '" stroke-width="1.2"/>',

    ant: G(60, 108, 42, 5)
      + '<path d="M46 42q-8-14-16-16M74 42q8-14 16-16" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="28" cy="24" r="2" fill="' + K + '"/><circle cx="92" cy="24" r="2" fill="' + K + '"/>'
      + '<ellipse cx="32" cy="50" rx="14" ry="12" fill="' + D + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<ellipse cx="60" cy="56" rx="10" ry="9" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<ellipse cx="88" cy="62" rx="18" ry="14" fill="' + D + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M88 48q12 14 0 28" stroke="' + M + '" stroke-width="1"/>'
      + E(26, 47, 2.4)
      + '<path d="M38 58l-14 20M42 62l-4 24M56 64l-10 22M64 64l10 22M80 66l8 22M92 72l14 14" stroke="' + K + '" stroke-width="2.2"/>'
  });
})(window);
