/* 找找看 · 30 关：网格由 2×2 递增到 4×4，目标由单个到多个 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var ITEMS = [
    { key: 'apple', name: '苹果' }, { key: 'star', name: '星星' },
    { key: 'leaf', name: '树叶' }, { key: 'cup', name: '杯子' },
    { key: 'ball', name: '皮球' }, { key: 'fish', name: '小鱼' },
    { key: 'flower', name: '小花' }, { key: 'hat', name: '帽子' },
    { key: 'book', name: '书本' }, { key: 'moon', name: '月亮' },
    { key: 'tree', name: '大树' }, { key: 'car', name: '小车' },
    { key: 'chick', name: '小鸡' }, { key: 'rabbit', name: '小兔' },
    { key: 'panda', name: '熊猫' }, { key: 'fox', name: '小狐狸' },
    { key: 'bear', name: '小熊' }, { key: 'duck', name: '小鸭' },
    { key: 'frog', name: '青蛙' }, { key: 'owl', name: '猫头鹰' },
    { key: 'tiger', name: '老虎' }, { key: 'penguin', name: '企鹅' }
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
      size: tier === 0 ? (step < 4 ? 2 : 3) : (tier === 1 ? 3 : 4),
      targetCount: tier === 2 ? (step >= 5 ? 3 : 2) : (tier === 1 && step >= 6 ? 2 : 1),
      rounds: 3 + tier + Math.floor(step / 4)   // 3 ~ 7 轮
    };
  }

  P.Games.findit = {
    stages: [
      { name: '小小观察员', band: '3—4 岁', goal: '在 2×2、3×3 格子里找指定物品' },
      { name: '火眼金睛', band: '4—5 岁', goal: '扩大搜索范围，一次找 1—2 个目标' },
      { name: '寻宝高手', band: '5—6 岁', goal: '4×4 网格中同时找出多个目标，保持专注' }
    ],
    render: function (root, api, level) {
      var S = P.Store, U = P.UI;
      var cfg = config(level);
      var round = 0, found = 0, cells = [], targets = [], hit = {};
      root.innerHTML = api.shell('找找看', '', '0 / ' + cfg.rounds + ' 轮', level, 'findit');

      function nextRound() {
        cells = shuffle(ITEMS).slice(0, cfg.size * cfg.size);
        targets = shuffle(cells).slice(0, Math.min(cfg.targetCount, cells.length));
        hit = {};
        draw();
      }

      function draw() {
        var html = '<div class="row center" style="gap:12px;">'
          + '<span class="muted small">找出：</span>'
          + targets.map(function (t) {
            return '<span class="badge">' + t.name + '</span>';
          }).join('') + '</div>'
          + '<div class="grid grid-' + cfg.size + '">';
        cells.forEach(function (item, i) {
          var cls = 'tile' + (hit[item.key] ? ' tile-done' : '');
          html += '<button type="button" class="' + cls + '" data-act="pick" data-arg="' + i + '">'
            + P.Art.get(item.key) + '</button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(round + ' / ' + cfg.rounds + ' 轮');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick') { return; }
        var item = cells[Number(arg)];
        if (!item) { return; }
        var isTarget = targets.some(function (t) { return t.key === item.key; });
        if (isTarget && !hit[item.key]) {
          hit[item.key] = true;
          found += 1;
          api.say('找到' + item.name + '啦！');
          var remain = targets.filter(function (t) { return !hit[t.key]; });
          if (remain.length === 0) {
            round += 1;
            api.win('findit');
            if (round >= cfg.rounds) {
              draw();
              api.finish('findit', level, '完成 ' + cfg.rounds + ' 轮寻找，找到 ' + found + ' 个目标！');
              return;
            }
            api.say('这一轮全找到啦，进入第 ' + (round + 1) + ' 轮。');
            nextRound();
            return;
          }
          draw();
        } else {
          api.say('这是' + item.name + '，再找找上面列出的图案。');
        }
      });

      nextRound();
    }
  };
})(window);
