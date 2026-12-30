/* 规律排排队 · 30 关：AB / AABB / ABC 规律补全（科学·逻辑与模式） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var TOKENS = [
    { key: 'apple', name: '苹果' }, { key: 'star', name: '星星' },
    { key: 'leaf', name: '树叶' }, { key: 'flower', name: '小花' },
    { key: 'ball', name: '皮球' }, { key: 'fish', name: '小鱼' },
    { key: 's-circle', name: '圆形' }, { key: 's-triangle', name: '三角' },
    { key: 's-square', name: '方形' }, { key: 's-heart', name: '心形' }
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
      rules: tier === 0 ? ['AB'] : (tier === 1 ? ['AB', 'AABB', 'ABC'] : ['AABB', 'ABC', 'ABCC', 'ABCD']),
      questions: 3 + tier + Math.floor(step / 4),   // 3 ~ 8 题
      missing: tier === 2 ? 2 : 1
    };
  }

  P.Games.pattern = {
    stages: [
      { name: 'AB 排排队', band: '3—4 岁', goal: '发现两个一组的重复规律，补出下一个' },
      { name: '三种花样', band: '4—5 岁', goal: '识别 AABB、ABC 规律并补全' },
      { name: '小小设计师', band: '5—6 岁', goal: '连续补出两个图案，创编自己的规律' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var q = 0, right = 0, cur = null;
      root.innerHTML = api.shell('规律排排队', '', '0 / ' + cfg.questions + ' 题', level, 'pattern');

      function makeQuestion() {
        var rule = cfg.rules[Math.floor(Math.random() * cfg.rules.length)];
        var uniq = shuffle(TOKENS).slice(0, rule.length);
        var unit = rule.split('').map(function (ch, idx) { return uniq['ABCDEF'.indexOf(ch)]; });
        var seen = unit.slice();
        var total = unit.length * 2 + cfg.missing;
        var seq = [];
        for (var i = 0; i < total; i++) { seq.push(unit[i % unit.length]); }
        var answer = seq.slice(-cfg.missing);
        var shown = seq.slice(0, -cfg.missing);
        var opts = shuffle(uniq.concat(shuffle(TOKENS.filter(function (t) {
          return uniq.indexOf(t) === -1;
        })).slice(0, Math.max(0, 4 - uniq.length)))).slice(0, 4);
        if (opts.indexOf(answer[0]) === -1) { opts[0] = answer[0]; opts = shuffle(opts); }
        return { rule: rule, shown: shown, answer: answer, options: opts, filled: [] };
      }

      function draw() {
        var html = '<div class="prompt">接下来应该排什么？</div>'
          + '<div class="slot-row">';
        cur.shown.forEach(function (t) {
          html += '<div class="slot slot-filled">' + P.Art.get(t.key) + '</div>';
        });
        for (var k = 0; k < cfg.missing; k++) {
          html += '<div class="slot">' + (cur.filled[k] ? P.Art.get(cur.filled[k].key) : '?') + '</div>';
        }
        html += '</div><div class="choice-grid choice-grid-4">';
        cur.options.forEach(function (t, i) {
          html += '<button type="button" class="choice" data-act="choose" data-arg="' + i + '">'
            + P.Art.get(t.key) + '<span class="small">' + t.name + '</span></button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('pattern', level, '本关答对 ' + right + ' 题，还会自己设计规律啦！');
          return;
        }
        cur = makeQuestion();
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'choose') { return; }
        var t = cur.options[Number(arg)];
        var pos = cur.filled.length;
        if (t.key !== cur.answer[pos].key) {
          api.say('再看看前面是怎么重复的，试着找找规律。');
          return;
        }
        cur.filled.push(t);
        if (cur.filled.length < cfg.missing) {
          api.say('第一个填对啦，还差一个！');
          draw();
          return;
        }
        right += 1; q += 1;
        api.say('排对啦！这是「' + cur.rule + '」的规律。');
        next();
      });

      next();
    }
  };
})(window);
