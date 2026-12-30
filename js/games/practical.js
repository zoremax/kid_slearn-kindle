/* 蒙氏生活小能手 · 30 关：蒙台梭利日常生活教育·自理动作顺序 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var TASKS = [
    { name: '洗手', icon: 'water', steps: ['卷起袖子', '打开水龙头淋湿手', '打肥皂搓一搓', '用清水冲干净', '用毛巾擦干手'] },
    { name: '穿外套', icon: 'zip', steps: ['把外套铺平', '先伸进一只袖子', '再伸进另一只袖子', '拉上拉链或扣好扣子'] },
    { name: '叠衣服', icon: 'towel', steps: ['把衣服平铺在桌上', '左右两边向中间折', '再上下对折', '放到固定位置摆整齐'] },
    { name: '摆餐桌', icon: 'plate', steps: ['铺好桌布', '摆上盘子', '摆好勺子和杯子', '请家人入座'] },
    { name: '刷牙', icon: 'brush', steps: ['挤一点牙膏', '刷牙齿外面', '刷里面和咬合面', '漱口', '冲洗牙刷放好'] },
    { name: '整理书包', icon: 'book', steps: ['把书本按大小理好', '装进书包', '放好文具盒和水杯', '拉上拉链'] },
    { name: '倒水', icon: 'cup', steps: ['双手拿稳水壶', '壶嘴对准杯口', '慢慢倒到八分满', '放回水壶、擦干桌面'] },
    { name: '收玩具', icon: 'tray', steps: ['按类别分好玩具', '放进对应的箱子', '把箱子推回原位'] },
    { name: '系鞋带', icon: 'shoe', steps: ['两根鞋带交叉', '打一个结', '各做一个小圈', '两个圈交叉穿紧'] },
    { name: '铺床', icon: 'tidy', steps: ['拉平床单', '铺好被子', '摆好枕头'] }
  ];
  var ALL_STEPS = [];
  TASKS.forEach(function (t) { t.steps.forEach(function (s) { if (ALL_STEPS.indexOf(s) === -1) { ALL_STEPS.push(s); } }); });

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function makeQ(tier) {
    var modes = tier === 0 ? ['first']
      : (tier === 1 ? ['first', 'next']
        : ['next', 'last', 'wrong']);
    var mode = L.pick(modes);
    var t = L.pick(TASKS);
    var steps = t.steps;

    if (mode === 'first') {
      var w1 = L.sample(ALL_STEPS.filter(function (s) { return s !== steps[0] && steps.indexOf(s) === -1; }), 2);
      return { mode: mode, prompt: '「' + t.name + '」要一步一步来，第一步先做什么？', art: t.icon,
        note: '蒙氏日常生活：动作有顺序，慢慢做、自己做。',
        opts: L.shuffle([steps[0]].concat(w1)).map(function (x) { return { label: x }; }), answer: steps[0] };
    }
    if (mode === 'last') {
      var last = steps[steps.length - 1];
      var w2 = L.sample(ALL_STEPS.filter(function (s) { return s !== last && steps.indexOf(s) === -1; }), 2);
      return { mode: mode, prompt: '「' + t.name + '」做完前面几步，最后一步是什么？', art: t.icon,
        opts: L.shuffle([last].concat(w2)).map(function (x) { return { label: x }; }), answer: last };
    }
    if (mode === 'wrong') {
      var s1 = steps[0] + ' → ' + steps[1];
      var s2 = steps[1] + ' → ' + steps[2];
      var badPair = steps[2] + ' → ' + steps[1];
      return { mode: mode, prompt: '「' + t.name + '」中，哪一段顺序「排错了」？', art: t.icon,
        opts: L.shuffle([s1, s2, badPair]).map(function (x) { return { label: x }; }), answer: badPair };
    }
    /* next：给出前 k 步，选下一步 */
    var k = tier >= 2 ? 1 + L.rand(Math.min(3, steps.length - 1)) : 1;
    var nextStep = steps[k];
    var w3 = L.sample(ALL_STEPS.filter(function (s) { return s !== nextStep && steps.indexOf(s) === -1; }), 2);
    return { mode: mode, prompt: '「' + t.name + '」已经做了：' + steps.slice(0, k).join(' → ') + '。接下来做什么？',
      art: t.icon,
      opts: L.shuffle([nextStep].concat(w3)).map(function (x) { return { label: x }; }), answer: nextStep };
  }

  P.Games.practical = {
    stages: [
      { name: '自己的事自己做', band: '3—4 岁', goal: '知道洗手、穿外套、收玩具的第一步' },
      { name: '动作排排队', band: '4—5 岁', goal: '按顺序完成叠衣、摆餐具、刷牙等自理动作' },
      { name: '小小生活家', band: '5—6 岁', goal: '检查动作顺序是否合理，养成独立与条理性' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('蒙氏生活小能手', '', '0 / ' + total + ' 题', level, 'practical');

      function next() {
        if (q >= total) {
          api.finish('practical', level, '本关答对 ' + right + ' 题，自己动手真能干！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>'
          + '<div class="art-box" style="width:76px;height:76px;">' + P.Art.get(cur.art) + '</div>';
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', 2);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('顺序对啦！回家可以自己试一试～');
          next();
        } else {
          api.say('先做什么、再做什么？慢慢想一想。');
        }
      });
      next();
    }
  };
})(window);
