/* 写实工程车辆 · 工业制图风格，驾驶室玻璃、液压结构、履带齿与轮毂细节 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var H = P.Art.H, C = H.C, K = C.K, D = C.D, M = C.M, L = C.L, P1 = C.P, W = C.W;
  var G = H.G, WHEEL = H.WHEEL, TRACK = H.TRACK;

  P.Art.add({
    car: G(60, 104, 46, 5)
      + '<path d="M12 76l8-20q4-8 14-8h34q10 0 14 8l8 20v14H12z" fill="' + W + '"/>'
      + '<path d="M60 48h22q10 0 14 8l8 20H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M12 76l8-20q4-8 14-8h34q10 0 14 8l8 20v14H12z"/>'
      + '<path d="M32 54q2-6 10-6h18v18H26z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M62 48h10q8 0 10 6l6 12H62z" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M60 48v24M26 72h68M12 76h96" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M88 72h14l-2-6H88z" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M12 82h8M100 82h8" stroke="' + M + '" stroke-width="2"/>'
      + WHEEL(34, 90, 12) + WHEEL(86, 90, 12)
      + '<path d="M46 62h8" stroke="' + M + '" stroke-width="1.4"/>',

    bus: G(60, 106, 48, 5)
      + '<rect x="10" y="28" width="100" height="62" rx="7" fill="' + W + '"/>'
      + '<path d="M60 28h44a6 6 0 0 1 6 6v56H60z" fill="' + L + '" stroke="none"/>'
      + '<rect x="10" y="28" width="100" height="62" rx="7"/>'
      + '<path d="M10 66h100" stroke="' + K + '" stroke-width="1.6"/>'
      + '<rect x="18" y="38" width="18" height="20" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="40" y="38" width="18" height="20" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="62" y="38" width="18" height="20" rx="2" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="84" y="38" width="18" height="20" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="84" y="70" width="18" height="20" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M18 76h54M18 82h54" stroke="' + M + '" stroke-width="1.2"/>'
      + '<rect x="44" y="22" width="30" height="6" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + WHEEL(32, 92, 11) + WHEEL(88, 92, 11),

    excavator: G(60, 110, 48, 5)
      + TRACK(14, 88, 60, 18)
      + '<path d="M30 88V62a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v26z" fill="' + W + '"/>'
      + '<path d="M30 74h40v14H30z" fill="' + L + '" stroke="' + K + '" stroke-width="1.5"/>'
      + '<rect x="34" y="48" width="30" height="24" rx="4" fill="' + W + '"/>'
      + '<path d="M49 48v24H36a3 3 0 0 1-3-3V51a3 3 0 0 1 3-3z" fill="' + L + '" stroke="none"/>'
      + '<rect x="34" y="48" width="30" height="24" rx="4"/>'
      + '<rect x="37" y="53" width="14" height="12" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.3"/>'
      + '<path d="M64 62l20-38 22 8" stroke="' + K + '" stroke-width="7"/>'
      + '<path d="M64 62l20-38 22 8" stroke="' + L + '" stroke-width="3"/>'
      + '<path d="M68 60L84 30M85 32l18 6" stroke="' + M + '" stroke-width="1.6"/>'
      + '<path d="M84 30L98 62" stroke="' + K + '" stroke-width="6"/>'
      + '<path d="M84 30L98 62" stroke="' + W + '" stroke-width="2.4"/>'
      + '<path d="M84 36l-8 10" stroke="' + M + '" stroke-width="2"/>'
      + '<path d="M94 62l16 6 4 16-14 4-10-14z" fill="' + D + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M100 88l2 6M106 87l3 6M111 84l4 5" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M30 56v-6h6" stroke="' + M + '" stroke-width="1.4"/>',

    bulldozer: G(60, 110, 50, 5)
      + TRACK(16, 84, 70, 22)
      + '<path d="M28 84V56q0-8 8-8h24q8 0 8 8v28z" fill="' + W + '"/>'
      + '<path d="M60 48h8q8 0 8 8v28H60z" fill="' + L + '" stroke="none"/>'
      + '<path d="M28 84V56q0-8 8-8h24q8 0 8 8v28z"/>'
      + '<rect x="34" y="52" width="22" height="20" rx="3" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M34 58h22" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M54 48V30h5v18" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M34 72l-8 16M68 72l8 16" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M10 68l12-4v36l-12 4z" fill="' + W + '"/>'
      + '<path d="M10 68l12-4v36l-12 4z"/>'
      + '<path d="M14 70v32M18 68v34" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M6 104h18" stroke="' + K + '" stroke-width="3"/>'
      + '<path d="M14 66q-4-3-6-1" stroke="' + M + '" stroke-width="1.2"/>',

    crane: G(60, 112, 50, 5)
      + '<path d="M12 80h84v16H12z" fill="' + W + '"/>'
      + '<path d="M76 80h20v16H76z" fill="' + L + '" stroke="none"/>'
      + '<path d="M12 80h84v16H12z"/>'
      + '<path d="M12 66h30v14H12z" fill="' + W + '"/>'
      + '<rect x="18" y="54" width="18" height="12" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M42 78L96 16l6 4-50 58z" fill="' + L + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M46 74L96 18" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M52 70l8 6M60 62l8 6M68 54l8 6M76 46l8 6M84 38l8 6" stroke="' + K + '" stroke-width="1.1"/>'
      + '<path d="M102 20v52" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M98 72h8l-3 8z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M18 96v12M90 96v12" stroke="' + K + '" stroke-width="3"/>'
      + WHEEL(28, 96, 10) + WHEEL(80, 96, 10)
      + '<path d="M62 80v16M70 80v16" stroke="' + M + '" stroke-width="1.2"/>',

    mixer: G(60, 110, 48, 5)
      + '<path d="M10 80h86v16H10z" fill="' + W + '"/>'
      + '<path d="M10 80h86v16H10z"/>'
      + '<path d="M12 62h28v18H12z" fill="' + W + '"/>'
      + '<rect x="17" y="56" width="18" height="10" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M48 58q8-18 28-18 20 0 26 18l-10 26q-16 8-34 0z" fill="' + W + '"/>'
      + '<path d="M76 40q20 0 26 18l-10 26q-8 4-16 4z" fill="' + L + '" stroke="none"/>'
      + '<path d="M48 58q8-18 28-18 20 0 26 18l-10 26q-16 8-34 0z"/>'
      + '<path d="M54 48q24 6 40 28M64 42q20 10 28 32M46 62q26 6 42 22" stroke="' + M + '" stroke-width="1.6"/>'
      + '<circle cx="76" cy="58" r="24" stroke="' + M + '" stroke-width="0.9" stroke-dasharray="3 3"/>'
      + '<path d="M44 74l-8 14h16" fill="' + L + '" stroke="' + K + '" stroke-width="1.6"/>'
      + WHEEL(28, 96, 11) + WHEEL(80, 96, 11),

    firetruck: G(60, 110, 50, 5)
      + '<path d="M10 52h44l6 10v34H10z" fill="' + W + '"/>'
      + '<path d="M10 52h44l6 10v34H10z"/>'
      + '<rect x="58" y="38" width="48" height="58" rx="3" fill="' + W + '"/>'
      + '<path d="M82 38h20a4 4 0 0 1 4 4v54H82z" fill="' + L + '" stroke="none"/>'
      + '<rect x="58" y="38" width="48" height="58" rx="3"/>'
      + '<rect x="64" y="46" width="20" height="16" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M16 58h26v14H16z" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M64 70h36M64 76h36M64 82h36" stroke="' + K + '" stroke-width="1.6"/>'
      + '<path d="M88 28h14v10H88z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M92 28v10M98 28v10" stroke="' + W + '" stroke-width="1"/>'
      + '<circle cx="72" cy="86" r="6" fill="' + P1 + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<circle cx="72" cy="86" r="2" fill="' + D + '"/>'
      + WHEEL(28, 96, 11) + WHEEL(84, 96, 11)
      + '<path d="M10 88h6M102 88h6" stroke="' + M + '" stroke-width="1.6"/>',

    ambulance: G(60, 110, 50, 5)
      + '<path d="M10 50h52l10 12v34H10z" fill="' + W + '"/>'
      + '<path d="M62 50h40l12 14v32H62z" fill="' + W + '"/>'
      + '<path d="M62 50h40l12 14v32H62z"/>'
      + '<path d="M10 50h52l10 12v34H10z"/>'
      + '<path d="M62 50v46H10V62h52z" fill="' + L + '" stroke="none"/>'
      + '<rect x="62" y="60" width="18" height="16" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="18" y="60" width="20" height="16" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M82 68h22M82 76h22M82 84h22" stroke="' + M + '" stroke-width="1.4"/>'
      + '<path d="M42 64v22M31 75h22" stroke="' + K + '" stroke-width="5"/>'
      + '<rect x="84" y="42" width="14" height="8" rx="2" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M88 42v8M94 42v8" stroke="' + W + '" stroke-width="1"/>'
      + WHEEL(30, 96, 11) + WHEEL(86, 96, 11),

    roller: G(60, 110, 48, 5)
      + '<rect x="10" y="66" width="42" height="32" rx="16" fill="' + L + '" stroke="' + K + '" stroke-width="2.2"/>'
      + '<path d="M31 66v32" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M10 82h42" stroke="' + M + '" stroke-width="1"/>'
      + '<path d="M52 74l16-18h24l12 18v24H52z" fill="' + W + '"/>'
      + '<path d="M68 56h24l12 18H52z" fill="' + L + '" stroke="none"/>'
      + '<path d="M52 74l16-18h24l12 18v24H52z"/>'
      + '<rect x="72" y="42" width="22" height="20" rx="3" fill="' + W + '"/>'
      + '<rect x="76" y="46" width="14" height="10" rx="1" fill="' + L + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M62 62V44h5v18" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + WHEEL(86, 96, 11)
      + '<path d="M10 98h42" stroke="' + M + '" stroke-width="1"/>',

    dumptruck: G(60, 110, 50, 5)
      + '<path d="M10 40l46-8 6 38-46 8z" fill="' + W + '"/>'
      + '<path d="M10 40l46-8 6 38-46 8z"/>'
      + '<path d="M14 52l44-8M16 64l42-8" stroke="' + M + '" stroke-width="1.2"/>'
      + '<path d="M12 36l46-8 1 6-46 8z" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M58 62h18l16 18v16H58z" fill="' + W + '"/>'
      + '<path d="M76 62l16 18v16H76z" fill="' + L + '" stroke="none"/>'
      + '<path d="M58 62h18l16 18v16H58z"/>'
      + '<rect x="64" y="68" width="18" height="14" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M10 78h84v14H10z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + WHEEL(28, 96, 11) + WHEEL(80, 96, 11)
      + '<path d="M16 84v6M40 84v6" stroke="' + M + '" stroke-width="1.2"/>',

    /* 洒水车：圆柱水罐、驾驶室、喷水弧线 */
    sprinkler: G(60, 110, 50, 5)
      + '<path d="M20 44a16 16 0 0 1 32 0v36H20z" fill="' + W + '"/>'
      + '<path d="M36 44a16 16 0 0 1 16 0v36H36z" fill="' + L + '" stroke="none"/>'
      + '<path d="M20 44a16 16 0 0 1 32 0v36H20z"/>'
      + '<ellipse cx="36" cy="44" rx="16" ry="5" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M14 74h84v14H14z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M52 74h46v14H52z" fill="' + M + '" stroke="none"/>'
      + '<path d="M86 44h12l10 18v14H86z" fill="' + W + '"/>'
      + '<path d="M86 44h12l10 18v14H98z" fill="' + L + '" stroke="none"/>'
      + '<path d="M86 44h12l10 18v14H86z"/>'
      + '<rect x="90" y="50" width="12" height="10" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="52" y="36" width="34" height="6" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M16 34q-6 6-2 14M24 30q-8 8-4 18" stroke="' + M + '" stroke-width="1.6"/>'
      + '<circle cx="10" cy="52" r="2" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + '<circle cx="6" cy="62" r="2" fill="' + L + '" stroke="' + M + '" stroke-width="1"/>'
      + WHEEL(30, 96, 11) + WHEEL(88, 96, 11),

    /* 叉车：门架起重链条、货叉、配重车身 */
    forklift: G(60, 110, 42, 5)
      + '<rect x="24" y="26" width="14" height="58" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<path d="M29 26v58M33 26v58" stroke="' + M + '" stroke-width="1"/>'
      + '<rect x="36" y="40" width="40" height="34" rx="5" fill="' + W + '"/>'
      + '<path d="M56 40h20v34H56z" fill="' + L + '" stroke="none"/>'
      + '<rect x="36" y="40" width="40" height="34" rx="5"/>'
      + '<rect x="40" y="46" width="16" height="14" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="26" y="78" width="54" height="12" rx="4" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + '<rect x="16" y="88" width="8" height="4" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + '<path d="M28 84v8h-8v-8z" fill="' + D + '" stroke="' + K + '" stroke-width="1.2"/>'
      + WHEEL(20, 96, 9) + WHEEL(66, 96, 9)
      + '<path d="M38 34h8M38 54h8" stroke="' + M + '" stroke-width="1"/>',

    /* 拖拉机：大后轮、小前轮、烟囱与驾驶棚 */
    tractor: G(60, 110, 44, 5)
      + '<rect x="14" y="34" width="46" height="34" rx="6" fill="' + W + '"/>'
      + '<path d="M37 34h23v34H37z" fill="' + L + '" stroke="none"/>'
      + '<rect x="14" y="34" width="46" height="34" rx="6"/>'
      + '<rect x="22" y="42" width="14" height="12" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M56 28h26l12 24v20H56z" fill="' + W + '"/>'
      + '<path d="M68 28h14l12 24v20H68z" fill="' + L + '" stroke="none"/>'
      + '<path d="M56 28h26l12 24v20H56z"/>'
      + '<rect x="62" y="36" width="14" height="12" rx="2" fill="' + L + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<rect x="72" y="16" width="8" height="12" fill="' + D + '" stroke="' + K + '" stroke-width="1.4"/>'
      + '<path d="M70 16h12" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M14 68h84v10H14z" fill="' + L + '" stroke="' + K + '" stroke-width="1.8"/>'
      + WHEEL(30, 88, 18) + WHEEL(84, 94, 11)
      + '<circle cx="30" cy="88" r="6" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>'
      + '<path d="M46 74v6M66 74v6" stroke="' + M + '" stroke-width="1.2"/>'
  });
})(window);
