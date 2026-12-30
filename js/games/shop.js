/* 森林小铺 · 30 关：找零 → 总价 → 比价格，生活化数学 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var GOODS = [
    { key: 'apple', name: '苹果', price: 3 }, { key: 'cup', name: '杯子', price: 6 },
    { key: 'book', name: '书本', price: 8 }, { key: 'hat', name: '帽子', price: 5 },
    { key: 'ball', name: '皮球', price: 4 }, { key: 'flower', name: '小花', price: 7 },
    { key: 'fish', name: '小鱼干', price: 2 }, { key: 'star', name: '星星贴纸', price: 9 },
    { key: 'cake', name: '蛋糕', price: 12 }, { key: 'badge', name: '徽章', price: 15 },
    { key: 'banana', name: '香蕉', price: 3 }, { key: 'grape', name: '葡萄', price: 6 },
    { key: 'pear', name: '梨', price: 4 }, { key: 'orange', name: '橙子', price: 5 },
    { key: 'watermelon', name: '西瓜', price: 10 }, { key: 'bus', name: '玩具汽车', price: 14 },
    { key: 'drum', name: '小鼓', price: 13 }, { key: 'guitar', name: '小吉他', price: 16 },
    { key: 'plate', name: '盘子', price: 7 }, { key: 'brush', name: '牙刷', price: 3 }
  ];

  var TOTAL_QS = ['一共要付多少元？', '这些东西加起来是几元？', '收银员应收多少钱？'];
  var CHANGE_QS = ['付 {v} 元，应找回多少元？', '拿出 {v} 元付账，能找回几元？', '给售货员 {v} 元，找回来多少钱？'];
  var CHEAPER_QS = ['哪一个更便宜？', '哪样东西价格低一些？', '买哪一样花的钱更少？'];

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
      budget: tier === 0 ? 10 : (tier === 1 ? (step % 2 ? 20 : 10) : (step % 2 ? 50 : 20)),
      items: tier === 0 ? 1 : (tier === 1 ? (step >= 5 ? 2 : 1) : (step >= 5 ? 3 : 2)),
      questions: 3 + tier + Math.floor(step / 4),   // 3 ~ 8 题
      modes: tier === 0 ? ['change'] : (tier === 1 ? ['change', 'total'] : ['change', 'total', 'cheaper'])
    };
  }

  P.Games.shop = {
    stages: [
      { name: '第一次买东西', band: '3—4 岁', goal: '拿 10 元买一件商品，练习找零' },
      { name: '小小收银员', band: '4—5 岁', goal: '计算两件商品总价，再算找零' },
      { name: '精明小顾客', band: '5—6 岁', goal: '多件购买、比较价格，解决真实购物问题' }
    ],
    render: function (root, api, level) {
      var U = P.UI, S = P.Store, L = P.Lib;
      var cfg = config(level);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(makeQuestion);
      root.innerHTML = api.shell('森林小铺', '', '0 / ' + cfg.questions + ' 单', level, 'shop');

      function makeQuestion() {
        var mode = cfg.modes[Math.floor(Math.random() * cfg.modes.length)];
        if (mode === 'cheaper') {
          var pair = shuffle(GOODS).slice(0, 2);
          while (pair[0].price === pair[1].price) { pair = shuffle(GOODS).slice(0, 2); }
          var cheap = pair[0].price < pair[1].price ? pair[0] : pair[1];
          return {
            mode: mode,
            prompt: L.pick(CHEAPER_QS),
            detail: pair.map(function (x) { return x.name + ' ' + x.price + ' 元'; }).join('　'),
            icons: pair.map(function (x) { return x.key; }),
            options: shuffle([pair[0].name, pair[1].name]),
            answer: cheap.name
          };
        }
        var picks = shuffle(GOODS.filter(function (x) { return x.price < cfg.budget; })).slice(0, cfg.items);
        var sum = picks.reduce(function (a, b) { return a + b.price; }, 0);
        var answer = mode === 'total' ? sum : cfg.budget - sum;
        var opts = [answer];
        var max = mode === 'total' ? sum + 12 : cfg.budget;
        while (opts.length < 4) {
          var v = Math.max(0, Math.floor(Math.random() * (max + 1)));
          if (opts.indexOf(v) === -1) { opts.push(v); }
        }
        return {
          mode: mode,
          prompt: mode === 'total' ? L.pick(TOTAL_QS)
            : L.say(L.pick(CHANGE_QS), { v: cfg.budget }),
          detail: picks.map(function (x) { return x.name + ' ' + x.price + ' 元'; }).join('　'),
          icons: picks.map(function (x) { return x.key; }),
          options: shuffle(opts),
          answer: answer
        };
      }

      function draw() {
        var html = '<div class="prompt">' + cur.prompt + '</div>'
          + '<div class="row center" style="gap:8px;">'
          + cur.icons.map(function (k) {
            return '<div style="width:52px;height:52px;">' + P.Art.get(k) + '</div>';
          }).join('') + '</div>'
          + '<div class="muted">' + cur.detail + '</div>'
          + '<div class="choice-grid choice-grid-4">';
        cur.options.forEach(function (v, i) {
          html += '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">'
            + (typeof v === 'number' ? v + ' 元' : v) + '</button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 单');
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('shop', level, '本关完成 ' + right + ' 笔买卖，算钱越来越熟练啦！');
          return;
        }
        cur = nextQ();
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick') { return; }
        var v = cur.options[Number(arg)];
        if (v === cur.answer) {
          right += 1;
          q += 1;
          api.say('算对啦！答案是 ' + cur.answer + (cur.mode === 'cheaper' ? '' : ' 元') + '。');
          next();
        } else {
          api.say('再算一算哦：' + cur.detail);
        }
      });

      next();
    }
  };
})(window);
