/* 孵动物蛋 · 30 关：按关卡目标孵出指定动物，图鉴收集贯穿全程 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var ANIMALS = [
    { key: 'chick', name: '小鸡' }, { key: 'rabbit', name: '小兔' },
    { key: 'panda', name: '熊猫' }, { key: 'fox', name: '小狐狸' },
    { key: 'bear', name: '小熊' }, { key: 'duck', name: '小鸭' },
    { key: 'tiger', name: '小老虎' }, { key: 'frog', name: '小青蛙' },
    { key: 'penguin', name: '企鹅' }, { key: 'owl', name: '猫头鹰' }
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
      tier: tier,
      targetCount: 2 + tier + Math.floor(step / 4),   // 2 ~ 6
      decoys: tier,                                    // 0 ~ 2
      taps: tier === 0 ? (step >= 5 ? 2 : 1) : (tier === 1 ? 2 : 3)
    };
  }

  function crackSvg(n) {
    var lines = '';
    if (n >= 1) { lines += '<path d="M20 24l5 6-4 5 6 6"/>'; }
    if (n >= 2) { lines += '<path d="M44 22l-6 7 5 5-7 6"/>'; }
    if (n >= 3) { lines += '<path d="M28 16l4 5-3 4"/>'; }
    var base = P.Art.get('egg');
    if (base.indexOf('<img') === 0) {
      return '<span class="egg-wrap" style="position:relative;display:inline-block">'
        + base + '<svg viewBox="0 0 120 120" fill="none" stroke="#141414" stroke-width="2.4" '
        + 'stroke-linecap="round" stroke-linejoin="round" '
        + 'style="position:absolute;inset:0;width:100%;height:100%">' + lines + '</svg></span>';
    }
    return base.replace('</svg>', lines + '</svg>');
  }

  P.Games.egg = {
    stages: [
      { name: '农场蛋篮', band: '3—4 岁', goal: '认识常见小动物，敲一敲、数一数' },
      { name: '森林与海洋', band: '4—5 岁', goal: '记住动物名字，从干扰蛋中挑出目标' },
      { name: '奇妙生物', band: '5—6 岁', goal: '多步敲击、按目标筛选，完成观察任务' }
    ],
    render: function (root, api, level) {
      var S = P.Store, U = P.UI;
      var cfg = config(level);
      var pool = shuffle(ANIMALS);
      var targets = pool.slice(0, cfg.targetCount);
      var targetKeys = targets.map(function (a) { return a.key; });
      var extra = pool.slice(cfg.targetCount, cfg.targetCount + cfg.decoys);
      var eggs = shuffle(targets.concat(extra)).map(function (a) {
        return { animal: a, taps: 0 };
      });
      var done = 0;

      root.innerHTML = api.shell('孵动物蛋', '', '目标 0/' + cfg.targetCount, level, 'egg');

      function draw() {
        var stage = api.stage();
        var html = '<div class="row center"><span class="muted small">本关要孵出：</span>'
          + targets.map(function (a) {
            var got = eggs.some(function (e) { return e.animal.key === a.key && e.taps >= cfg.taps; });
            return '<span class="badge"' + (got ? ' style="background:var(--fill)"' : '') + '>'
              + (got ? '✓ ' : '') + a.name + '</span>';
          }).join('') + '</div>'
          + '<div class="grid grid-3">';
        eggs.forEach(function (e, i) {
          if (e.taps >= cfg.taps) {
            html += '<div class="tile tile-done">'
              + P.Art.get(e.animal.key) + '<span class="small">' + e.animal.name + '</span></div>';
          } else {
            html += '<button type="button" class="tile" data-act="tap" data-arg="' + i + '">'
              + crackSvg(e.taps) + '<span class="small">敲 ' + (cfg.taps - e.taps) + ' 下</span></button>';
          }
        });
        html += '</div>';
        stage.innerHTML = html;
        api.score('目标 ' + done + '/' + cfg.targetCount);
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'tap') { return; }
        var e = eggs[Number(arg)];
        if (!e || e.taps >= cfg.taps) { return; }
        e.taps += 1;
        if (e.taps >= cfg.taps) {
          var fresh = S.collect('animal-' + e.animal.key);
          if (targetKeys.indexOf(e.animal.key) >= 0) {
            done += 1;
            api.say('孵出' + e.animal.name + '！' + (fresh ? '新朋友加入图鉴。' : '又见面啦。'));
            if (done >= cfg.targetCount) {
              draw();
              api.finish('egg', level, '本关 ' + cfg.targetCount + ' 位目标朋友全部孵出，图鉴共 ' + S.all().collected.length + ' 位。');
              return;
            }
          } else {
            api.say('孵出了' + e.animal.name + '，也收进图鉴；本关还要找上面的目标哦。');
          }
        } else {
          api.say('咔嚓！再敲 ' + (cfg.taps - e.taps) + ' 下。');
        }
        draw();
      });

      draw();
    }
  };
})(window);
