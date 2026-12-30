/* 蒙氏数棒 · 30 关：蒙台梭利数学教具·长度对应数量、比较与合数 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  /* 蒙氏数棒经典分段：1 起为深色，深/浅交替，长度与数量一一对应 */
  function rod(n, maxWidth) {
    var w = Math.round((n / 10) * (maxWidth || 320));
    var html = '<div class="rod" style="width:' + w + 'px;min-width:32px;">';
    for (var i = 1; i <= n; i++) {
      html += '<div class="rod-seg' + (i % 2 === 1 ? ' rod-seg-dark' : '') + '">' + (n <= 10 ? i : '') + '</div>';
    }
    return html + '</div>';
  }
  function numOpts(ans, min, max, count) {
    return L.numOptions(ans, min, max, count).map(function (v) { return { label: String(v) }; });
  }
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  function makeQ(tier, step) {
    var modes = tier === 0 ? ['read', 'find']
      : (tier === 1 ? ['read', 'find', 'sum', 'longer']
        : ['complement', 'sum', 'longer', 'read']);
    var mode = L.pick(modes);
    var maxN = tier === 0 ? 5 : (tier === 1 ? 8 : 10);

    if (mode === 'read') {
      var n = 1 + L.rand(maxN);
      return { mode: mode, prompt: '数一数，这根数棒代表几？',
        rods: [rod(n)], note: '每一小格代表 1，从左到右数一数。',
        opts: numOpts(n, 1, maxN + 2, tier === 0 ? 3 : 4), answer: String(n) };
    }
    if (mode === 'find') {
      var want = 1 + L.rand(maxN);
      var others = L.sample(L.range(1, Math.min(10, maxN + 2)).filter(function (x) { return x !== want; }), 2);
      var arr = L.shuffle([want].concat(others));
      return { mode: mode, prompt: '找出代表「' + want + '」的那根数棒：',
        rods: [rod(10)], note: '比一比长短：数字越大，数棒越长。',
        opts: arr.map(function (v) { return { label: '', rodVal: v }; }), answer: String(want), byRod: true };
    }
    if (mode === 'longer') {
      var vals = L.sample(L.range(1, 10), 3);
      var biggest = L.rand(2) === 0;
      var target = biggest ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
      return { mode: mode, prompt: '哪一根数棒' + (biggest ? '最长' : '最短') + '？',
        opts: vals.map(function (v) { return { label: '', rodVal: v }; }),
        answer: String(target), byRod: true };
    }
    if (mode === 'complement') {
      var a = 1 + L.rand(8);
      var need = 10 - a;
      return { mode: mode, prompt: '蒙氏数棒凑 10：这根是 ' + a + '，还差几就一样长？',
        rods: [rod(a)], note: '想象把两根数棒接起来，正好和 10 一样长。',
        opts: numOpts(need, 1, 10, 4), answer: String(need) };
    }
    /* sum：两根数棒合起来 */
    var x = 1 + L.rand(tier === 1 ? 4 : 6);
    var y = 1 + L.rand(tier === 1 ? 4 : 6);
    var totalV = x + y;
    return { mode: mode, prompt: '把 ' + x + ' 和 ' + y + ' 两根数棒接起来，一共是几？',
      rods: [rod(x), rod(y)], note: '先数第一根，再接着往后数。',
      opts: numOpts(totalV, 1, 12, 4), answer: String(totalV) };
  }

  P.Games.numberrod = {
    stages: [
      { name: '1—5 的数棒', band: '3—4 岁', goal: '手口一致点数分段，知道长短对应数量' },
      { name: '接起来数一数', band: '4—5 岁', goal: '比较数棒长短，把两根数棒合起来数总数' },
      { name: '凑十游戏', band: '5—6 岁', goal: '思考「还差几凑成 10」，为十进制打基础' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      root.innerHTML = api.shell('蒙氏数棒', '', '0 / ' + total + ' 题', level, 'numberrod');

      function next() {
        if (q >= total) {
          api.finish('numberrod', level, '本关答对 ' + right + ' 题，数感越来越清楚啦！');
          return;
        }
        cur = makeQ(info.tier, info.step);
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div><div class="rod-wrap">';
        (cur.rods || []).forEach(function (r) { html += r; });
        html += '</div>';
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += '<div class="choice-grid' + (cur.byRod ? ' choice-grid-3' : ' choice-grid-4') + '">';
        cur.opts.forEach(function (o, i) {
          html += '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">'
            + (cur.byRod ? rod(o.rodVal, 110) : U.esc(o.label)) + '</button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        var val = cur.byRod ? String(opt.rodVal) : opt.label;
        if (val === cur.answer) {
          right += 1; q += 1;
          api.say('数对啦！蒙氏数棒让数字看得见～');
          next();
        } else {
          api.say('再数一数每一小格，慢慢比一比。');
        }
      });
      next();
    }
  };
})(window);
