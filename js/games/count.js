/* 数一数 · 30 关：手口一致点数、按数取物、比较多少（科学·数学认知） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var ICONS = ['apple', 'star', 'flower', 'ball', 'leaf', 'chick', 'fish', 'cup'];

  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    return {
      max: tier === 0 ? 5 : (tier === 1 ? 10 : 20),
      questions: 3 + tier + Math.floor(step / 4),   // 3 ~ 8 题
      modes: tier === 0 ? ['count'] : (tier === 1 ? ['count', 'compare'] : ['count', 'compare', 'take'])
    };
  }

  P.Games.count = {
    stages: [
      { name: '手口一致 1—5', band: '3—4 岁', goal: '一个一个点数 5 以内的物品' },
      { name: '数到 10 比一比', band: '4—5 岁', goal: '点数 10 以内，比较两组多少' },
      { name: '按数取物 1—20', band: '5—6 岁', goal: '按指定数量取物，理解数量不变' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var q = 0, right = 0, cur = null, picked = {};
      var seenQ = {};
      root.innerHTML = api.shell('数一数', '', '0 / ' + cfg.questions + ' 题', level, 'count');

      function makeQuestion() {
        var mode = cfg.modes[Math.floor(Math.random() * cfg.modes.length)];
        var icon = ICONS[Math.floor(Math.random() * ICONS.length)];
        if (mode === 'compare') {
          var a = 1 + Math.floor(Math.random() * Math.min(8, cfg.max));
          var b = 1 + Math.floor(Math.random() * Math.min(8, cfg.max));
          return {
            mode: mode,
            prompt: '哪边的' + icon + '更多？',
            left: a, right: b, icon: icon,
            options: ['左边多', '右边多', '一样多'],
            answer: a > b ? '左边多' : (b > a ? '右边多' : '一样多')
          };
        }
        if (mode === 'take') {
          var total = 6 + Math.floor(Math.random() * 5);
          var want = 1 + Math.floor(Math.random() * Math.min(8, cfg.max));
          return { mode: mode, prompt: '请点出 ' + want + ' 个' + icon, total: total, want: want, icon: icon };
        }
        var n = 1 + Math.floor(Math.random() * cfg.max);
        var opts = [n];
        while (opts.length < 4) {
          var v = Math.max(1, Math.min(cfg.max + 2, n + Math.floor(Math.random() * 7) - 3));
          if (opts.indexOf(v) === -1) { opts.push(v); }
        }
        return { mode: mode, prompt: '一共有几个' + icon + '？', count: n, icon: icon, options: shuffle(opts), answer: n };
      }

      function nextQuestion() {
        var tries = 0, cur2 = null;
        do { cur2 = makeQuestion(); tries += 1; }
        while (seenQ[cur2.mode + ':' + cur2.prompt + ':' + cur2.count] && tries < 24);
        seenQ[cur2.mode + ':' + cur2.prompt + ':' + cur2.count] = 1;
        return cur2;
      }

      function icons(count, icon) {
        var html = '<div class="slot-row">';
        for (var i = 0; i < count; i++) {
          html += '<div style="width:38px;height:38px;">' + P.Art.get(icon) + '</div>';
        }
        return html + '</div>';
      }

      function draw() {
        var html = '<div class="prompt">' + cur.prompt + '</div>';
        if (cur.mode === 'compare') {
          html += '<div class="choice-grid">'
            + '<div class="choice"><div class="muted small">左边</div>' + icons(cur.left, cur.icon) + '</div>'
            + '<div class="choice"><div class="muted small">右边</div>' + icons(cur.right, cur.icon) + '</div>'
            + '</div>'
            + '<div class="choice-grid choice-grid-3">'
            + cur.options.map(function (o, i) {
              return '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">' + o + '</button>';
            }).join('') + '</div>';
        } else if (cur.mode === 'take') {
          html += '<div class="slot-row" style="max-width:420px;">';
          for (var i = 0; i < cur.total; i++) {
            html += '<button type="button" class="tile' + (picked[i] ? ' tile-done' : '') + '" data-act="take" data-arg="' + i + '" style="width:52px;min-height:52px;">'
              + P.Art.get(cur.icon) + '</button>';
          }
          html += '</div><div class="muted small">已选 ' + Object.keys(picked).length + ' / ' + cur.want + ' 个</div>';
        } else {
          html += icons(cur.count, cur.icon)
            + '<div class="choice-grid choice-grid-4">'
            + cur.options.map(function (o, i) {
              return '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">' + o + ' 个</button>';
            }).join('') + '</div>';
        }
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('count', level, '本关答对 ' + right + ' 题，数数越来越稳啦！');
          return;
        }
        cur = nextQuestion();
        picked = {};
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'take') {
          var i = Number(arg);
          if (picked[i]) { return; }
          picked[i] = true;
          var n = Object.keys(picked).length;
          if (n < cur.want) { api.say('选了 ' + n + ' 个，还要 ' + (cur.want - n) + ' 个。'); draw(); return; }
          if (n === cur.want) {
            right += 1; q += 1;
            api.say('正好 ' + cur.want + ' 个，取对啦！');
            next();
          } else {
            api.say('多了一个哦，点一下已选的可以取消。');
            delete picked[i];
            draw();
          }
          return;
        }
        if (act !== 'pick') { return; }
        var v = cur.options[Number(arg)];
        if (v === cur.answer) {
          right += 1; q += 1;
          api.say('答对啦！');
          next();
        } else {
          api.say('再数一数、比一比，不着急。');
        }
      });

      next();
    }
  };
})(window);
