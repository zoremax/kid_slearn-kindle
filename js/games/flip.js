/* 翻牌记忆 · 30 关：2 对到 8 对，锻炼专注力与工作记忆（健康·动作与专注） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var SYMBOLS = ['apple', 'star', 'leaf', 'cup', 'ball', 'fish', 'flower', 'hat', 'book', 'moon', 'tree', 'car', 'chick', 'rabbit', 'panda', 'fox'];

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
    var pairs = tier === 0 ? 2 + Math.floor(step / 4) : (tier === 1 ? 4 + Math.floor(step / 4) : 6 + Math.floor(step / 4));
    return { pairs: Math.min(8, pairs), cols: pairs <= 3 ? 3 : 4 };
  }

  P.Games.flip = {
    stages: [
      { name: '翻开看看', band: '3—4 岁', goal: '2—3 对卡片，记住位置并配对' },
      { name: '记忆小能手', band: '4—5 岁', goal: '4—6 对卡片，减少翻牌次数' },
      { name: '专注达人', band: '5—6 岁', goal: '6—8 对卡片，保持专注完成挑战' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var picks = shuffle(SYMBOLS).slice(0, cfg.pairs);
      var deck = shuffle(picks.concat(picks)).map(function (k) { return { key: k, open: false, matched: false }; });
      var first = -1, steps = 0, matched = 0;
      var stage = api.stage();
      root.innerHTML = api.shell('翻牌记忆', '', '配对 0/' + cfg.pairs, level, 'flip');
      stage = api.stage();

      function draw() {
        var html = '<div class="grid grid-' + cfg.cols + '">';
        deck.forEach(function (c, i) {
          var show = c.open || c.matched;
          var cls = 'tile tile-big' + (c.matched ? ' tile-done' : '');
          html += '<button type="button" class="' + cls + '" data-act="flip" data-arg="' + i + '">'
            + (show ? P.Art.get(c.key) : '<span class="tile-text" style="color:var(--ink-soft);">?</span>')
            + '</button>';
        });
        html += '</div>';
        stage.innerHTML = html;
        api.score('配对 ' + matched + '/' + cfg.pairs + ' · ' + steps + ' 步');
      }

      U.bind(stage, function (act, arg) {
        if (act !== 'flip') { return; }
        var i = Number(arg);
        var c = deck[i];
        if (!c || c.open || c.matched) { return; }
        c.open = true;
        steps += 1;
        if (first < 0) {
          first = i;
          api.say('翻开一张，记住它是什么。');
          draw();
          return;
        }
        var a = deck[first];
        if (a.key === c.key) {
          a.matched = true;
          c.matched = true;
          first = -1;
          matched += 1;
          api.say('配对成功！已经找到 ' + matched + ' 对。');
          draw();
          if (matched >= cfg.pairs) {
            api.finish('flip', level, '用 ' + steps + ' 步找齐 ' + cfg.pairs + ' 对卡片，记性真棒！');
          }
          return;
        }
        var prev = first;
        first = -1;
        api.say('两张不一样，记住它们的位置再试一次。');
        draw();
        setTimeout(function () {
          if (api.stage() !== stage) { return; }
          if (deck[prev].open && !deck[prev].matched) { deck[prev].open = false; }
          if (deck[i].open && !deck[i].matched) { deck[i].open = false; }
          draw();
        }, 750);
      });

      draw();
    }
  };
})(window);
