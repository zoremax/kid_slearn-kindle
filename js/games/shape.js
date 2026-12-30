/* 形状拼拼 · 30 关：认识图形、配对、找不同、按名称挑出（科学·空间与图形） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var SHAPES = [
    { key: 's-circle', name: '圆形' }, { key: 's-square', name: '正方形' },
    { key: 's-triangle', name: '三角形' }, { key: 's-rect', name: '长方形' },
    { key: 's-star', name: '星形' }, { key: 's-heart', name: '心形' },
    { key: 's-diamond', name: '菱形' },
    { key: 's-oval', name: '椭圆形' }, { key: 's-trapezoid', name: '梯形' },
    { key: 's-pentagon', name: '五边形' }, { key: 's-hexagon', name: '六边形' }
  ];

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
      pool: SHAPES.slice(0, tier === 0 ? 4 : (tier === 1 ? 6 : SHAPES.length)),
      modes: tier === 0 ? ['match'] : (tier === 1 ? ['match', 'odd'] : ['match', 'odd', 'pickAll']),
      questions: 3 + tier + Math.floor(step / 4)   // 3 ~ 8 题
    };
  }

  P.Games.shape = {
    stages: [
      { name: '图形好朋友', band: '3—4 岁', goal: '认出圆形、正方形、三角形并配对' },
      { name: '找找不一样', band: '4—5 岁', goal: '认识更多图形，找出混入的异类' },
      { name: '图形小建筑师', band: '5—6 岁', goal: '按名称从混合图形中挑出全部目标' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var q = 0, right = 0, cur = null, picked = {};
      root.innerHTML = api.shell('形状拼拼', '', '0 / ' + cfg.questions + ' 题', level, 'shape');

      function makeQuestion() {
        var mode = cfg.modes[Math.floor(Math.random() * cfg.modes.length)];
        var target = cfg.pool[Math.floor(Math.random() * cfg.pool.length)];
        if (mode === 'odd') {
          var other = shuffle(cfg.pool.filter(function (s) { return s.key !== target.key; }))[0];
          var list = shuffle([target, target, target, other]);
          return { mode: mode, prompt: '哪一个和其他三个不一样？', list: list, answer: other.key };
        }
        if (mode === 'pickAll') {
          var N = 8;
          var list = [];
          for (var i = 0; i < N; i++) {
            list.push(Math.random() < 0.45 ? target : cfg.pool[Math.floor(Math.random() * cfg.pool.length)]);
          }
          list = list.slice(0, N);
          var need = list.filter(function (s) { return s.key === target.key; }).length;
          if (need < 2) { list[0] = target; list[1] = target; need = 2; }
          return { mode: mode, prompt: '点出所有的' + target.name, list: list, target: target.key, need: need };
        }
        var opts = shuffle(cfg.pool).slice(0, Math.min(4, cfg.pool.length));
        if (opts.indexOf(target) === -1) { opts[0] = target; opts = shuffle(opts); }
        return {
          mode: mode,
          prompt: '找出和它一样的图形：' + target.name,
          show: target,
          list: opts,
          answer: target.key
        };
      }

      /* 本关不重复：按「玩法+目标图形」签名规避连出同一题 */
      var nextQuestion = P.Lib.bagger(makeQuestion, function (q) {
        return q.mode + '|' + (q.target || q.answer || '');
      });

      function draw() {
        var html = '<div class="prompt">' + cur.prompt + '</div>';
        if (cur.mode === 'match') {
          html += '<div style="width:76px;height:76px;">' + P.Art.get(cur.show.key) + '</div>';
        }
        var cols = cur.list.length <= 4 ? (cur.list.length === 3 ? 'choice-grid-3' : 'choice-grid-4') : 'grid-4';
        html += '<div class="' + (cur.mode === 'pickAll' ? 'grid ' + cols : 'choice-grid ' + cols) + '">';
        cur.list.forEach(function (s, i) {
          if (cur.mode === 'pickAll') {
            html += '<button type="button" class="tile' + (picked[i] ? ' tile-done' : '') + '" data-act="shape" data-arg="' + i + '">'
              + P.Art.get(s.key) + '</button>';
          } else {
            html += '<button type="button" class="choice' + (picked[i] ? ' chosen' : '') + '" data-act="shape" data-arg="' + i + '">'
              + P.Art.get(s.key) + '<span class="small">' + s.name + '</span></button>';
          }
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('shape', level, '本关答对 ' + right + ' 题，图形观察很准确！');
          return;
        }
        cur = nextQuestion();
        picked = {};
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'shape') { return; }
        var i = Number(arg);
        var s = cur.list[i];
        if (cur.mode === 'pickAll') {
          if (picked[i]) { return; }
          if (s.key === cur.target) {
            picked[i] = true;
            var got = Object.keys(picked).length;
            if (got >= cur.need) {
              right += 1; q += 1;
              api.say('全部' + cur.prompt.replace('点出所有的', '') + '都找到啦！');
              next();
            } else {
              api.say('找到 ' + got + ' 个，还有 ' + (cur.need - got) + ' 个哦。');
              draw();
            }
          } else {
            api.say('这是' + s.name + '，我们要找的是另一种图形。');
          }
          return;
        }
        var want = cur.answer;
        if (s.key === want) {
          right += 1; q += 1;
          api.say('答对啦！是' + s.name + '。');
          next();
        } else {
          api.say('再仔细看看图形的样子，不着急。');
        }
      });

      next();
    }
  };
})(window);
