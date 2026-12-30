/* 棋类游戏图标 · 五子棋 / 黑白棋 / 斗兽棋 / 成语故事 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var H = P.Art.H, C = H.C, K = C.K, D = C.D, M = C.M, L = C.L, W = C.W;
  var G = H.G;

  P.Art.add({
    gomoku: G(60, 108, 52, 5)
      + '<rect x="14" y="20" width="92" height="88" rx="6" fill="' + L + '"/>'
      + '<rect x="14" y="20" width="92" height="88" rx="6"/>'
      + '<path d="M37 20v88M60 20v88M83 20v88M14 43h92M14 65h92M14 86h92" stroke="' + K + '" stroke-width="1"/>'
      + '<circle cx="37" cy="43" r="8" fill="' + D + '"/>'
      + '<circle cx="60" cy="43" r="8" fill="' + W + '"/>'
      + '<circle cx="60" cy="43" r="8"/>'
      + '<circle cx="83" cy="65" r="8" fill="' + D + '"/>'
      + '<circle cx="37" cy="65" r="8" fill="' + W + '"/>'
      + '<circle cx="37" cy="65" r="8"/>'
      + '<circle cx="37" cy="43" r="3" fill="' + M + '" stroke="none"/>'
      + '<circle cx="83" cy="65" r="3" fill="' + M + '" stroke="none"/>'
      + '<path d="M22 28l6 4" stroke="' + W + '" stroke-width="2.6"/>',

    reversi: G(60, 110, 46, 5)
      + '<circle cx="42" cy="56" r="30" fill="' + D + '"/>'
      + '<path d="M42 26a30 30 0 0 0 0 60 15 15 0 0 1 0-60z" fill="' + M + '" stroke="none"/>'
      + '<circle cx="42" cy="56" r="30"/>'
      + '<circle cx="78" cy="66" r="26" fill="' + W + '"/>'
      + '<circle cx="78" cy="66" r="26"/>'
      + '<path d="M60 60a26 26 0 0 0 18 6 13 13 0 0 1-18-6z" fill="' + L + '" stroke="none"/>'
      + '<path d="M30 44a16 16 0 0 1 14-4" stroke="' + M + '" stroke-width="2.4"/>'
      + '<path d="M70 56a12 12 0 0 1 10 2" stroke="' + K + '" stroke-width="2"/>',

    jungle: G(60, 108, 50, 5)
      + '<rect x="12" y="26" width="96" height="76" rx="6" fill="' + L + '"/>'
      + '<rect x="12" y="26" width="96" height="76" rx="6"/>'
      + '<path d="M12 50h96M12 76h96M36 26v76M60 26v76M84 26v76" stroke="' + K + '" stroke-width="1"/>'
      + '<ellipse cx="48" cy="62" rx="9" ry="10" fill="' + D + '"/>'
      + '<circle cx="36" cy="48" r="4.6" fill="' + D + '"/>'
      + '<circle cx="45" cy="44" r="4.6" fill="' + D + '"/>'
      + '<circle cx="54" cy="46" r="4.6" fill="' + D + '"/>'
      + '<circle cx="61" cy="52" r="4.2" fill="' + D + '"/>'
      + '<circle cx="74" cy="88" r="7" fill="' + W + '"/>'
      + '<circle cx="74" cy="88" r="7"/>',

    idiom: G(60, 110, 48, 5)
      + '<path d="M24 26q18-8 36 0 18-8 36 0v70q-18-8-36 0-18 8-36 0z" fill="' + W + '"/>'
      + '<path d="M24 26q18-8 36 0 18-8 36 0v70q-18-8-36 0-18 8-36 0z"/>'
      + '<path d="M60 26v70" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M32 44h18M32 56h18M32 68h18M70 44h18M70 56h18M70 68h18" stroke="' + M + '" stroke-width="2"/>'
      + '<circle cx="41" cy="36" r="2.4" fill="' + D + '" stroke="none"/>'
      + '<circle cx="79" cy="36" r="2.4" fill="' + D + '" stroke="none"/>'
      + '<path d="M30 92q14-5 30-2" stroke="' + L + '" stroke-width="1.6"/>'
  });
})(window);
