/* ============================================================
 * 写实黑白灰阶矢量图形库 · 引擎与基础图标
 * 风格：博物图鉴铜版画 + 工业制图，120×120 高清画布
 * 调色：K 主轮廓 / D 深阴影 / M 中灰 / L 浅灰 / P 淡影 / W 纸白
 * 全部原创，无外部图片，兼容墨水屏高对比与剪影模式
 * ============================================================ */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var K = '#141414', D = '#343434', M = '#7b7b7b', L = '#c9c9c9', P1 = '#eaeaea', W = '#ffffff';
  var S = 'stroke="' + K + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';

  function wrap(inner) {
    return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" '
      + 'fill="none" ' + S + '>' + inner + '</svg>';
  }
  function G(x, y, rx, ry) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || 5) + '" fill="' + P1 + '" stroke="none"/>';
  }
  function E(x, y, r) {
    r = r || 3.2;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + W + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<circle cx="' + (x + r * 0.18) + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="' + K + '" stroke="none"/>'
      + '<circle cx="' + (x - r * 0.25) + '" cy="' + (y - r * 0.32) + '" r="' + (r * 0.18) + '" fill="' + W + '" stroke="none"/>';
  }
  function WHEEL(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.58) + '" fill="' + L + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.22) + '" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85) + '" fill="none" stroke="' + M + '" stroke-width="0.8" stroke-dasharray="2 3"/>';
  }
  function TRACK(x, y, w, h) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>';
    out += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="' + ((h - 8) / 2) + '" fill="' + L + '" stroke="' + K + '" stroke-width="1.3"/>';
    for (var i = 0; i < 5; i++) {
      var cx = x + 12 + i * ((w - 24) / 4);
      out += '<circle cx="' + cx + '" cy="' + (y + h / 2) + '" r="' + (h * 0.17) + '" fill="' + W + '" stroke="' + K + '" stroke-width="1.2"/>';
    }
    return out;
  }
  function HATCH(x, y, w, h, n) {
    var out = '<g stroke="' + M + '" stroke-width="0.8" opacity="0.7">';
    for (var i = 0; i < n; i++) {
      var xx = x + i * (w / (n - 1 || 1));
      out += '<path d="M' + xx.toFixed(1) + ' ' + (y + h) + 'l' + Math.min(h, 8) + ' -' + h + '"/>';
    }
    return out + '</g>';
  }

  var ART = {
    /* ---------------- 首页卡片与通用图标 ---------------- */
    egg: G(60, 104, 30, 6)
      + '<path d="M60 14C41 14 30 47 30 70a30 30 0 0 0 60 0C90 47 79 14 60 14z" fill="' + W + '"/>'
      + '<path d="M76 24c9 13 14 29 14 46a29 29 0 0 1-16 26c9-8 13-20 13-32 0-17-4-31-11-40z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 14C41 14 30 47 30 70a30 30 0 0 0 60 0C90 47 79 14 60 14z"/>'
      + '<path d="M42 34q-6 13-6 27" stroke="' + W + '" stroke-width="4"/>'
      + '<circle cx="48" cy="50" r="3" fill="' + M + '" stroke="none"/><circle cx="56" cy="66" r="2.2" fill="' + M + '" stroke="none"/>'
      + '<circle cx="70" cy="46" r="2.6" fill="' + M + '" stroke="none"/><circle cx="44" cy="76" r="2" fill="' + M + '" stroke="none"/>'
      + '<circle cx="62" cy="84" r="2.4" fill="' + M + '" stroke="none"/><circle cx="76" cy="70" r="1.8" fill="' + M + '" stroke="none"/>',

    findit: '<rect x="16" y="16" width="88" height="88" rx="8" fill="' + W + '"/>'
      + '<path d="M16 45h88M16 75h88M45 16v88M75 16v88" stroke="' + L + '" stroke-width="1.4"/>'
      + '<rect x="16" y="16" width="88" height="88" rx="8"/>'
      + '<circle cx="30" cy="30" r="7" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M60 23l8 8-8 8-8-8z" fill="' + M + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M22 96l9-14 9 14z" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<circle cx="90" cy="90" r="7" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="90" cy="90" r="3" fill="' + D + '" stroke="none"/>'
      + '<path d="M88 63q4-6 8 0" stroke="' + M + '" stroke-width="1.2"/>',

    hanzi: '<rect x="16" y="20" width="88" height="80" rx="6" fill="' + W + '"/>'
      + '<path d="M16 96h88v4a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<rect x="16" y="20" width="88" height="80" rx="6"/>'
      + '<path d="M32 38h56M60 30v54M34 60h52M34 80h52" stroke-width="3.2"/>'
      + '<path d="M32 38h56M60 30v54" stroke="' + M + '" stroke-width="1" opacity="0.6"/>'
      + '<path d="M95 14v14M88 21h14" stroke="' + K + '" stroke-width="1.8"/>',

    clock: G(60, 108, 34, 5)
      + '<circle cx="60" cy="58" r="40" fill="' + W + '"/>'
      + '<path d="M60 58A40 40 0 0 1 100 58a40 40 0 0 1-13 29A40 40 0 0 0 60 58z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="40"/>'
      + '<circle cx="60" cy="58" r="34" stroke="' + L + '" stroke-width="1.2"/>'
      + '<path d="M60 24v6M60 86v6M26 58h6M88 58h6M36 34l4 4M80 78l4 4M84 34l-4 4M40 78l-4 4" stroke="' + M + '" stroke-width="1.6"/>'
      + '<path d="M60 58V35" stroke-width="3.4"/><path d="M60 58l18 11" stroke-width="2.4"/>'
      + '<circle cx="60" cy="58" r="3.6" fill="' + K + '"/>',

    shop: G(60, 106, 44, 6)
      + '<rect x="22" y="48" width="76" height="56" fill="' + W + '"/>'
      + '<path d="M14 48l8-26h76l8 26z" fill="' + L + '"/>'
      + '<path d="M14 48q7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M14 48h92" stroke="' + K + '" stroke-width="2"/>'
      + '<rect x="22" y="48" width="76" height="56"/>'
      + '<rect x="46" y="70" width="28" height="34" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M46 70q14-10 28 0" fill="' + M + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="26" y="56" width="14" height="12" fill="' + L + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<rect x="80" y="56" width="14" height="12" fill="' + L + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<path d="M26 104v6M94 104v6" stroke="' + M + '" stroke-width="1.2"/>',

    taskcard: G(60, 108, 32, 5)
      + '<rect x="26" y="14" width="68" height="90" rx="6" fill="' + W + '"/>'
      + '<path d="M26 96h68v2a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z" fill="' + L + '" stroke="none"/>'
      + '<rect x="26" y="14" width="68" height="90" rx="6"/>'
      + '<path d="M38 36h44M38 48h44M38 60h30" stroke="' + M + '" stroke-width="2"/>'
      + '<circle cx="74" cy="80" r="12" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M68 80l4 4 9-10" stroke-width="2.6"/>'
      + '<circle cx="38" cy="80" r="3" fill="' + M + '" stroke="none"/>',

    shadow: G(60, 108, 38, 5)
      + '<rect x="16" y="16" width="88" height="88" rx="8" fill="' + W + '"/>'
      + '<path d="M16 92h88" stroke="' + M + '" stroke-width="1.4"/>'
      + '<path d="M60 30a13 13 0 1 1 0 26 13 13 0 0 1 0-26z" fill="' + D + '" stroke="none"/>'
      + '<path d="M42 92q0-24 18-24t18 24z" fill="' + D + '" stroke="none"/>'
      + '<path d="M40 92l-10 8M80 92l10 8" stroke="' + M + '" stroke-width="1.4"/>'
      + '<rect x="16" y="16" width="88" height="88" rx="8"/>'
      + '<path d="M24 74l8-4M96 74l-8-4" stroke="' + L + '" stroke-width="2"/>',

    flip: '<rect x="16" y="18" width="40" height="52" rx="5" fill="' + W + '"/>'
      + '<path d="M56 18v52a5 5 0 0 0 5-5V23a5 5 0 0 0-5-5z" fill="' + L + '" stroke="none"/>'
      + '<rect x="16" y="18" width="40" height="52" rx="5"/>'
      + '<path d="M36 34l4 5-4 5-4-5z" fill="' + D + '" stroke="none"/>'
      + '<rect x="64" y="50" width="40" height="52" rx="5" fill="' + W + '"/>'
      + '<path d="M64 50h40v47a5 5 0 0 1-5 5H64z" fill="' + L + '" stroke="none"/>'
      + '<rect x="64" y="50" width="40" height="52" rx="5"/>'
      + '<circle cx="84" cy="76" r="8" fill="' + M + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M28 84h16M76 96h16" stroke="' + M + '" stroke-width="1.2"/>',

    story: G(60, 108, 44, 5)
      + '<path d="M14 22h38a8 8 0 0 1 8 8v72a7 7 0 0 0-7-6H14z" fill="' + W + '"/>'
      + '<path d="M106 22H68a8 8 0 0 0-8 8v72a7 7 0 0 1 7-6h39z" fill="' + L + '"/>'
      + '<path d="M14 22h38a8 8 0 0 1 8 8v72a7 7 0 0 0-7-6H14z"/>'
      + '<path d="M106 22H68a8 8 0 0 0-8 8v72a7 7 0 0 1 7-6h39z"/>'
      + '<circle cx="36" cy="46" r="7" fill="' + M + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M22 78l12-16 10 12 6-6 8 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<path d="M74 42h22M74 54h22M74 66h16M74 78h20" stroke="' + M + '" stroke-width="1.8"/>',

    treasure: G(60, 104, 44, 6)
      + '<rect x="16" y="54" width="88" height="48" rx="5" fill="' + L + '"/>'
      + '<path d="M16 54q44-34 88 0z" fill="' + W + '"/>'
      + '<path d="M16 54h88v12H16z" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<rect x="16" y="54" width="88" height="48" rx="5"/>'
      + '<path d="M52 66v36M68 66v36" stroke="' + K + '" stroke-width="2"/>'
      + '<rect x="51" y="72" width="18" height="16" rx="2" fill="' + W + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<circle cx="60" cy="80" r="3" fill="' + D + '"/>'
      + '<path d="M30 74v18M90 74v18" stroke="' + M + '" stroke-width="1.2"/>',

    count: G(60, 106, 42, 5)
      + '<circle cx="30" cy="34" r="10" fill="' + W + '"/><circle cx="60" cy="34" r="10" fill="' + L + '"/>'
      + '<circle cx="90" cy="34" r="10" fill="' + W + '"/>'
      + '<circle cx="30" cy="86" r="10" fill="' + L + '"/><circle cx="90" cy="86" r="10" fill="' + W + '"/>'
      + '<circle cx="60" cy="60" r="11" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="30" cy="34" r="10"/><circle cx="60" cy="34" r="10"/><circle cx="90" cy="34" r="10"/>'
      + '<circle cx="30" cy="86" r="10"/><circle cx="90" cy="86" r="10"/>'
      + '<path d="M56 56l2 2 5-5" stroke="' + W + '" stroke-width="1.8"/>',

    shape: G(60, 106, 44, 5)
      + '<circle cx="36" cy="38" r="18" fill="' + W + '"/>'
      + '<path d="M36 20a18 18 0 0 0 0 36z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="36" cy="38" r="18"/>'
      + '<path d="M84 20l18 32H66z" fill="' + W + '"/><path d="M84 20v32H66z" fill="' + L + '" stroke="none"/>'
      + '<path d="M84 20l18 32H66z"/>'
      + '<rect x="54" y="66" width="44" height="32" rx="2" fill="' + W + '"/>'
      + '<path d="M76 66h22v32H76z" fill="' + L + '" stroke="none"/>'
      + '<rect x="54" y="66" width="44" height="32" rx="2"/>',

    pattern: G(60, 106, 44, 5)
      + '<circle cx="28" cy="34" r="10" fill="' + D + '"/>'
      + '<rect x="48" y="24" width="20" height="20" rx="2" fill="' + L + '"/>'
      + '<circle cx="88" cy="34" r="10" fill="' + D + '"/>'
      + '<rect x="18" y="72" width="20" height="20" rx="2" fill="' + L + '"/>'
      + '<circle cx="58" cy="82" r="10" fill="' + D + '"/>'
      + '<rect x="78" y="72" width="20" height="20" rx="2" fill="' + L + '"/>'
      + '<path d="M28 34h60M28 82h60" stroke="' + M + '" stroke-width="0.9" stroke-dasharray="3 4"/>',

    safety: G(60, 108, 34, 5)
      + '<path d="M60 12L98 26v32c0 24-16 40-38 48C38 98 22 82 22 58V26z" fill="' + W + '"/>'
      + '<path d="M60 12L98 26v32c0 24-16 40-38 48z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 12L98 26v32c0 24-16 40-38 48C38 98 22 82 22 58V26z"/>'
      + '<path d="M60 22l32 11v26c0 19-13 32-32 39-19-7-32-20-32-39V33z" stroke="' + M + '" stroke-width="1.1"/>'
      + '<path d="M42 58l12 12 25-27" stroke-width="5"/>'
      + '<path d="M42 58l12 12 25-27" stroke="' + W + '" stroke-width="1.4"/>',

    emotion: G(60, 106, 34, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + E(46, 48, 4) + E(74, 48, 4)
      + '<path d="M42 72q18 16 36 0" stroke-width="2.6"/>'
      + '<path d="M38 60q4 3 8 0M74 60q4 3 8 0" stroke="' + M + '" stroke-width="1.3"/>',

    rhythm: G(60, 108, 38, 5)
      + '<path d="M28 40l46-11v44L28 84z" fill="' + W + '"/>'
      + '<path d="M74 29l20 7v44l-20 7z" fill="' + L + '"/>'
      + '<path d="M28 40l46-11 20 7-46 11z" fill="' + P1 + '"/>'
      + '<path d="M28 40l46-11v44L28 84z"/><path d="M74 29l20 7v44l-20 7z"/>'
      + '<ellipse cx="28" cy="40" rx="12" ry="7" fill="' + W + '"/>'
      + '<ellipse cx="28" cy="40" rx="12" ry="7"/>'
      + '<path d="M36 84l-8 16M92 80l6 18" stroke-width="2.6"/>'
      + '<path d="M19 27l14-3M21 18l14-3" stroke="' + M + '" stroke-width="1.4"/>'
      + '<circle cx="22" cy="34" r="2" fill="' + K + '"/><circle cx="94" cy="34" r="2" fill="' + K + '"/>',

    badge: G(60, 108, 30, 5)
      + '<path d="M40 16h40v10H40z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="60" cy="62" r="34" fill="' + W + '"/>'
      + '<path d="M60 28a34 34 0 0 1 0 68z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="62" r="34"/>'
      + '<path d="M60 38l6 14 15 1-11 10 3 15-13-8-13 8 3-15-11-10 15-1z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M45 86l-6 18 21-10 21 10-6-18" fill="' + W + '"/>'
      + '<path d="M45 86l-6 18 21-10 21 10-6-18"/>',

    cake: G(60, 106, 42, 6)
      + '<rect x="20" y="64" width="80" height="38" rx="3" fill="' + W + '"/>'
      + '<path d="M60 64h40v38H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M20 64q10 10 20 0 10 10 20 0 10 10 20 0 10 10 20 0v8q-10 10-20 0-10 10-20 0-10 10-20 0-10 10-20 0z" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<rect x="20" y="64" width="80" height="38" rx="3"/>'
      + '<path d="M60 64V40" stroke-width="2.6"/>'
      + '<path d="M60 40q-4-10 0-16 4 6 0 16z" fill="' + D + '" stroke="none"/>'
      + '<path d="M60 32q-7-6-10-2M60 32q7-6 10-2" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M36 102v4M84 102v4" stroke="' + M + '" stroke-width="1.4"/>',

    /* ---------------- 几何形体（带体积明暗） ---------------- */
    's-circle': '<circle cx="60" cy="60" r="38" fill="' + W + '"/>'
      + '<path d="M60 22a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="60" r="38"/><path d="M38 36a30 30 0 0 0-8 22" stroke="' + W + '" stroke-width="4"/>',
    's-square': '<rect x="22" y="22" width="76" height="76" rx="3" fill="' + W + '"/>'
      + '<path d="M60 22h38v76H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="22" y="22" width="76" height="76" rx="3"/><path d="M22 90h76" stroke="' + M + '" stroke-width="1"/>',
    's-triangle': '<path d="M60 16L100 96H20z" fill="' + W + '"/>'
      + '<path d="M60 16v80h40z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 16L100 96H20z"/>',
    's-rect': '<rect x="14" y="36" width="92" height="48" rx="3" fill="' + W + '"/>'
      + '<path d="M60 36h46v48H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="14" y="36" width="92" height="48" rx="3"/>',
    's-star': '<path d="M60 12l13 28 31 4-22 22 5 31-27-14-27 14 5-31-22-22 31-4z" fill="' + W + '"/>'
      + '<path d="M60 12v82l27 14-5-31 22-22-31-4z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 12l13 28 31 4-22 22 5 31-27-14-27 14 5-31-22-22 31-4z"/>',
    's-heart': '<path d="M60 100C24 74 14 50 24 34c9-14 26-10 36 6 10-16 27-20 36-6 10 16 0 40-36 66z" fill="' + W + '"/>'
      + '<path d="M60 100c36-26 46-50 36-66-9-14-26-10-36 6z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 100C24 74 14 50 24 34c9-14 26-10 36 6 10-16 27-20 36-6 10 16 0 40-36 66z"/>',
    's-diamond': '<path d="M60 12L100 60 60 108 20 60z" fill="' + W + '"/>'
      + '<path d="M60 12v96l40-48z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 12L100 60 60 108 20 60z"/>',
    's-oval': '<ellipse cx="60" cy="60" rx="36" ry="24" fill="' + W + '"/>'
      + '<path d="M60 36a24 24 0 0 1 0 48z" fill="' + L + '" stroke="none"/>'
      + '<ellipse cx="60" cy="60" rx="36" ry="24"/>',
    's-trapezoid': '<path d="M34 38h52l18 44H16z" fill="' + W + '"/>'
      + '<path d="M60 38h26l18 44H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M34 38h52l18 44H16z"/>',
    's-pentagon': '<path d="M60 16l40 30-15 46H35L20 46z" fill="' + W + '"/>'
      + '<path d="M60 16l40 30H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 16l40 30-15 46H35L20 46z"/>',
    's-hexagon': '<path d="M42 20h36l20 36-20 36H42L22 92V56z" fill="' + W + '"/>'
      + '<path d="M78 20l20 36H60V56z" fill="' + L + '" stroke="none"/>'
      + '<path d="M42 20h36l20 36-20 36H42L22 92V56z"/>',

    /* ---------------- 情绪脸（写实浮雕感） ---------------- */
    'face-happy': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M38 46q7-7 14 0M68 46q7-7 14 0" stroke-width="2.6"/>'
      + '<path d="M40 68q20 20 40 0" stroke-width="2.8"/>'
      + '<path d="M44 70q16 14 32 0" fill="' + P1 + '" stroke="none"/>'
      + '<path d="M26 62q-4 4 0 8M94 62q4 4 0 8" stroke="' + M + '" stroke-width="1.3"/>',
    'face-sad': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M38 44q7 7 14 0M68 44q7 7 14 0" stroke-width="2.4"/>'
      + E(45, 52, 3) + E(75, 52, 3)
      + '<path d="M42 82q18-16 36 0" stroke-width="2.6"/>'
      + '<path d="M86 62q5 10 0 18" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>',
    'face-angry': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M34 40l18 8M86 40l-18 8" stroke-width="3"/>'
      + E(45, 54, 3) + E(75, 54, 3)
      + '<path d="M42 80q18-10 36 0" stroke-width="2.6"/>'
      + '<path d="M44 42q4 2 8 4M68 46q4-2 8-4" stroke="' + M + '" stroke-width="1"/>',
    'face-scared': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<circle cx="44" cy="48" r="6" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="76" cy="48" r="6" fill="' + W + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="45" cy="49" r="2.6" fill="' + K + '"/><circle cx="77" cy="49" r="2.6" fill="' + K + '"/>'
      + '<ellipse cx="60" cy="76" rx="7" ry="9" fill="' + D + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M32 36q6-6 12-4M88 36q-6-6-12-4" stroke="' + M + '" stroke-width="1.3"/>',
    'face-surprised': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M38 38q7-5 14 0M68 38q7-5 14 0" stroke-width="2.2"/>'
      + E(45, 50, 4) + E(75, 50, 4)
      + '<ellipse cx="60" cy="76" rx="8" ry="10" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>',
    'face-calm': G(60, 106, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M36 50h16M68 50h16" stroke-width="2.6"/>'
      + '<path d="M44 72q16 7 32 0" stroke-width="2.2"/>'
      + '<path d="M32 62q4 2 8 0M80 62q4 2 8 0" stroke="' + M + '" stroke-width="1.1"/>',

    /* ---------------- 物品与任务卡图标 ---------------- */
    star: '<path d="M60 12l13 28 31 4-22 22 5 31-27-14-27 14 5-31-22-22 31-4z" fill="' + W + '"/>'
      + '<path d="M60 12v82l27 14-5-31 22-22-31-4z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 12l13 28 31 4-22 22 5 31-27-14-27 14 5-31-22-22 31-4z"/>'
      + '<path d="M46 38l4-7" stroke="' + W + '" stroke-width="3"/>',
    leaf: '<path d="M18 98C18 48 40 22 102 16c0 62-26 86-84 82z" fill="' + W + '"/>'
      + '<path d="M18 98C18 48 40 22 102 16 70 34 40 62 18 98z" fill="' + L + '" stroke="none"/>'
      + '<path d="M18 98C18 48 40 22 102 16c0 62-26 86-84 82z"/>'
      + '<path d="M18 98L92 24" stroke-width="2.4"/>'
      + '<path d="M40 76l-4-22M56 60l-4-22M72 44l-2-16M40 76l22 2M56 60l24 2" stroke="' + M + '" stroke-width="1.2"/>',
    flower: G(60, 108, 32, 5)
      + '<path d="M60 62v44" stroke-width="2.4"/>'
      + '<path d="M60 88q-18-2-20-16 16 0 20 16zM60 78q18-2 20-16-16 0-20 16z" fill="' + L + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<circle cx="60" cy="28" r="14" fill="' + W + '"/><circle cx="86" cy="46" r="14" fill="' + W + '"/>'
      + '<circle cx="76" cy="76" r="14" fill="' + W + '"/><circle cx="44" cy="76" r="14" fill="' + W + '"/>'
      + '<circle cx="34" cy="46" r="14" fill="' + W + '"/>'
      + '<circle cx="60" cy="28" r="14"/><circle cx="86" cy="46" r="14"/><circle cx="76" cy="76" r="14"/>'
      + '<circle cx="44" cy="76" r="14"/><circle cx="34" cy="46" r="14"/>'
      + '<circle cx="60" cy="52" r="13" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<circle cx="56" cy="48" r="2" fill="' + W + '"/><circle cx="64" cy="55" r="1.6" fill="' + W + '"/>'
      + '<path d="M52 28q-3 6 0 10" stroke="' + M + '" stroke-width="1.2"/>',
    tree: G(60, 110, 38, 6)
      + '<path d="M54 102V66h12v36z" fill="' + L + '"/>'
      + '<path d="M54 102V66h12v36z"/>'
      + '<path d="M54 84l-14-10M66 78l14-12" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M60 12L28 56h14L18 88h84L78 56h14z" fill="' + W + '"/>'
      + '<path d="M60 12v76h42L78 56h14z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 12L28 56h14L18 88h84L78 56h14z"/>'
      + '<path d="M36 80h48M42 66h36" stroke="' + M + '" stroke-width="1.1"/>',
    apple: G(60, 108, 30, 5)
      + '<path d="M60 32c-12-10-32-4-36 16-4 22 10 52 28 54 4 1 6-1 8-1s4 2 8 1c18-2 32-32 28-54-4-20-24-26-36-16z" fill="' + W + '"/>'
      + '<path d="M60 32c12-10 32-4 36 16 4 22-10 52-28 54-4 1-6-1-8-1z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 32c-12-10-32-4-36 16-4 22 10 52 28 54 4 1 6-1 8-1s4 2 8 1c18-2 32-32 28-54-4-20-24-26-36-16z"/>'
      + '<path d="M60 34V16" stroke-width="2.6"/>'
      + '<path d="M60 22q12-12 24-6-4 16-24 10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<path d="M38 48q-4 12-2 22" stroke="' + W + '" stroke-width="3.5"/>'
      + '<circle cx="78" cy="68" r="2" fill="' + M + '"/>',
    cup: G(60, 106, 30, 5)
      + '<path d="M28 26h64l-7 74H35z" fill="' + W + '"/>'
      + '<path d="M60 26h32l-7 74H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M28 26h64l-7 74H35z"/>'
      + '<ellipse cx="60" cy="26" rx="32" ry="7" fill="' + P1 + '"/>'
      + '<ellipse cx="60" cy="26" rx="32" ry="7"/>'
      + '<ellipse cx="60" cy="26" rx="25" ry="4" fill="' + M + '" stroke="none"/>'
      + '<path d="M40 46h40M38 56h44" stroke="' + M + '" stroke-width="1.3"/>',
    ball: G(60, 108, 32, 5)
      + '<circle cx="60" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M60 20a38 38 0 0 1 0 76z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="60" cy="58" r="38"/>'
      + '<path d="M22 58h76M60 20v76M32 30q28 28 56 56M88 30Q60 58 32 86" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M34 40a30 30 0 0 1 14-12" stroke="' + W + '" stroke-width="3.4"/>',
    hat: G(60, 102, 44, 6)
      + '<path d="M34 72V52a26 26 0 0 1 52 0v20z" fill="' + W + '"/>'
      + '<path d="M60 26a26 26 0 0 1 26 26v20H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M34 72V52a26 26 0 0 1 52 0v20z"/>'
      + '<path d="M12 76q48 18 96 0-14-10-48-10T12 76z" fill="' + L + '"/>'
      + '<path d="M34 62h52" stroke="' + D + '" stroke-width="5"/>'
      + '<path d="M34 62h52" stroke="' + W + '" stroke-width="1"/>',
    book: G(60, 108, 42, 5)
      + '<path d="M16 22h40a8 8 0 0 1 4 6 8 8 0 0 1 4-6h40v72H64a8 8 0 0 0-4 6 8 8 0 0 0-4-6H16z" fill="' + W + '"/>'
      + '<path d="M60 28v72h40V22H64a8 8 0 0 0-4 6z" fill="' + L + '" stroke="none"/>'
      + '<path d="M16 22h40a8 8 0 0 1 4 6 8 8 0 0 1 4-6h40v72H64a8 8 0 0 0-4 6 8 8 0 0 0-4-6H16z"/>'
      + '<path d="M60 28v72" stroke-width="2.2"/>'
      + '<path d="M24 38h26M24 50h26M24 62h20M70 38h26M70 50h26M70 62h20" stroke="' + M + '" stroke-width="1.4"/>',
    moon: '<circle cx="66" cy="58" r="38" fill="' + W + '"/>'
      + '<path d="M66 20a38 38 0 1 0 28 63A31 31 0 0 1 66 20z" fill="' + L + '" stroke="none"/>'
      + '<path d="M66 20a38 38 0 1 0 28 63A31 31 0 0 1 66 20z"/>'
      + '<circle cx="42" cy="46" r="6" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="52" cy="72" r="4" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="36" cy="64" r="2.5" fill="' + M + '"/>'
      + '<circle cx="98" cy="26" r="3" fill="' + K + '"/><path d="M98 18v-6M98 34v6M90 26h-6M106 26h6" stroke="' + M + '" stroke-width="1.3"/>',
    drum: G(60, 108, 36, 5)
      + '<path d="M24 44v36q36 16 72 0V44z" fill="' + L + '"/>'
      + '<path d="M60 47v49q18 0 36-16V44z" fill="' + M + '" stroke="none"/>'
      + '<ellipse cx="60" cy="44" rx="36" ry="11" fill="' + W + '"/>'
      + '<path d="M24 44v36q36 16 72 0V44"/><ellipse cx="60" cy="44" rx="36" ry="11"/>'
      + '<path d="M24 56l72 12M24 68l72 12" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="30" cy="53" r="2" fill="' + K + '"/><circle cx="90" cy="65" r="2" fill="' + K + '"/>'
      + '<path d="M32 78l-8 22M88 78l8 22" stroke-width="2.6"/>',
    clap: '<path d="M32 94q-8-12-4-26l12-24 8 4-8 22 16-30 10 4-12 30 18-22 10 6-20 30z" fill="' + W + '"/>'
      + '<path d="M32 94q-8-12-4-26l12-24 8 4-8 22 16-30 10 4-12 30 18-22 10 6-20 30z"/>'
      + '<path d="M84 24l4-8M96 36l8-4M98 54l8 2" stroke="' + M + '" stroke-width="2"/>',
    jump: G(60, 108, 30, 5)
      + '<circle cx="60" cy="22" r="9" fill="' + W + '"/>'
      + '<path d="M60 32v34" stroke-width="3"/>'
      + '<path d="M60 42l-20 8M60 42l22-6" stroke-width="3"/>'
      + '<path d="M60 66l-16 28M60 66l18 28" stroke-width="3"/>'
      + '<path d="M24 104h72" stroke="' + M + '" stroke-width="1.6" stroke-dasharray="4 4"/>',
    read: G(60, 108, 44, 5)
      + '<path d="M16 24h38v70H16zM66 24h38v70H66z" fill="' + W + '"/>'
      + '<path d="M54 24v70a6 6 0 0 1-6 6H16v-6h32a6 6 0 0 0 6-6z" fill="' + L + '" stroke="none"/>'
      + '<path d="M16 24h38v70H16zM66 24h38v70H66z"/>'
      + '<path d="M24 40h22M24 52h22M24 64h16M74 40h22M74 52h22M74 64h16" stroke="' + M + '" stroke-width="1.6"/>',
    water: G(60, 108, 28, 5)
      + '<path d="M60 14c14 20 26 34 26 50a26 26 0 0 1-52 0c0-16 12-30 26-50z" fill="' + W + '"/>'
      + '<path d="M60 14c14 20 26 34 26 50a26 26 0 0 1-26 26z" fill="' + L + '" stroke="none"/>'
      + '<path d="M60 14c14 20 26 34 26 50a26 26 0 0 1-52 0c0-16 12-30 26-50z"/>'
      + '<path d="M42 68a18 18 0 0 0 18 18" stroke="' + W + '" stroke-width="3.5"/>'
      + '<circle cx="68" cy="72" r="3" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>',
    tidy: G(60, 108, 42, 5)
      + '<rect x="16" y="28" width="88" height="72" rx="4" fill="' + W + '"/>'
      + '<path d="M60 28h40v72H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="16" y="28" width="88" height="72" rx="4"/>'
      + '<path d="M16 52h88M60 52v48M26 40h16M78 40h16" stroke="' + K + '" stroke-width="1.8"/>'
      + '<circle cx="46" cy="72" r="2.5" fill="' + D + '"/><circle cx="74" cy="72" r="2.5" fill="' + D + '"/>',
    hug: G(60, 108, 40, 5)
      + '<circle cx="38" cy="32" r="10" fill="' + W + '"/><circle cx="82" cy="32" r="10" fill="' + L + '"/>'
      + '<path d="M20 96q0-34 18-34 10 0 20 12 10-12 20-12 18 0 18 34z" fill="' + W + '"/>'
      + '<path d="M60 74q10-12 20-12 18 0 18 34H60z" fill="' + L + '" stroke="none"/>'
      + '<circle cx="38" cy="32" r="10"/><circle cx="82" cy="32" r="10"/>'
      + '<path d="M20 96q0-34 18-34 10 0 20 12 10-12 20-12 18 0 18 34z"/>'
      + '<path d="M40 74q20 16 40 0" stroke="' + M + '" stroke-width="1.5"/>'
  };

  var PNG = g.PS && g.PS.ART_PNG ? g.PS.ART_PNG : {};

  P.Art = {
    H: { G: G, E: E, WHEEL: WHEEL, TRACK: TRACK, HATCH: HATCH, C: { K: K, D: D, M: M, L: L, P: P1, W: W } },
    wrap: wrap,
    has: function (name) { return Object.prototype.hasOwnProperty.call(ART, name); },
    get: function (name) {
      if (Object.prototype.hasOwnProperty.call(PNG, name)) {
        return '<img class="art-img" src="assets/art/' + name + '.png" alt="">';
      }
      return wrap(ART[name] || ART.star);
    },
    add: function (map) { Object.keys(map).forEach(function (k) { ART[k] = map[k]; }); },
    names: function () { return Object.keys(ART); }
  };
})(window);
