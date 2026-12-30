/* 听指令找宝 · 30 关：听懂方位词（上下左右、中间、旁边）找到宝物（语言·倾听与空间） */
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
    { key: 'chick', name: '小鸡' }, { key: 'rabbit', name: '小兔' },
    { key: 'car', name: '小车' }, { key: 'tree', name: '大树' },
    { key: 'cake', name: '蛋糕' }, { key: 'badge', name: '徽章' }
  ];

  var POS3 = ['左上角', '最上面中间', '右上角', '最左边中间', '正中间', '最右边中间', '左下角', '最下面中间', '右下角'];
  var DIRS = [
    { name: '左边', dr: 0, dc: -1 }, { name: '右边', dr: 0, dc: 1 },
    { name: '上面', dr: -1, dc: 0 }, { name: '下面', dr: 1, dc: 0 }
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
      size: tier === 0 ? 3 : (tier === 1 ? 3 : 4),
      mode: tier === 0 ? 'absolute' : 'relative',
      rounds: 3 + tier + Math.floor(step / 4)   // 3 ~ 7 轮
    };
  }

  P.Games.treasure = {
    stages: [
      { name: '方位小耳朵', band: '3—4 岁', goal: '听懂左上、中间、右下等方位词' },
      { name: '参照物找宝', band: '4—5 岁', goal: '根据「某物的左边/上面」找到宝物' },
      { name: '藏宝地图', band: '5—6 岁', goal: '在 4×4 地图中按两步方位指令寻宝' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var round = 0, cells = [], target = -1, instruction = '';
      root.innerHTML = api.shell('听指令找宝', '', '0 / ' + cfg.rounds + ' 轮', level, 'treasure');

      function nextRound() {
        var N = cfg.size;
        cells = shuffle(ITEMS).slice(0, N * N);
        if (cfg.mode === 'absolute') {
          target = Math.floor(Math.random() * cells.length);
          instruction = '请找到「' + POS3[target] + '」的宝物';
        } else {
          var dir = DIRS[Math.floor(Math.random() * DIRS.length)];
          var options = [];
          for (var r = 0; r < N; r++) {
            for (var c = 0; c < N; c++) {
              var rr = r - dir.dr, cc = c - dir.dc;
              if (rr >= 0 && rr < N && cc >= 0 && cc < N) { options.push({ r: r, c: c, ref: rr * N + cc }); }
            }
          }
          var pick = options[Math.floor(Math.random() * options.length)];
          target = pick.r * N + pick.c;
          var refName = cells[pick.ref].name;
          instruction = '请找到「' + refName + '」' + dir.name + '的宝物';
        }
        draw();
      }

      function draw() {
        var html = '<div class="prompt">' + instruction + '</div>'
          + '<div class="board board-size-' + cfg.size + '" style="grid-template-columns:repeat(' + cfg.size + ',1fr);">';
        cells.forEach(function (item, i) {
          html += '<button type="button" class="board-cell" data-act="dig" data-arg="' + i + '">'
            + P.Art.get(item.key) + '</button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(round + ' / ' + cfg.rounds + ' 轮');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'dig') { return; }
        var i = Number(arg);
        if (i === target) {
          round += 1;
          api.say('找到啦！是' + cells[i].name + '。');
          if (round >= cfg.rounds) {
            draw();
            api.finish('treasure', level, '听懂方位，找齐 ' + cfg.rounds + ' 件宝物！');
            return;
          }
          nextRound();
        } else {
          api.say('这是' + cells[i].name + '，再听一遍：' + instruction);
        }
      });

      nextRound();
    }
  };
})(window);
