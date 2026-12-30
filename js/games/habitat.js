/* 动物住哪里 · 30 关：栖息地配对、环境线索推理（科学·动物主题） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var HOMES = [
    { key: 'forest',    name: '森林',   desc: '大树多、树叶密' },
    { key: 'grassland', name: '草原',   desc: '一望无际的青草' },
    { key: 'desert',    name: '沙漠',   desc: '又干又热，满是沙子' },
    { key: 'ocean',     name: '海洋',   desc: '又咸又深的水里' },
    { key: 'polar',     name: '极地',   desc: '很冷，到处是冰雪' },
    { key: 'wetland',   name: '湿地',   desc: '浅浅的水和芦苇' },
    { key: 'farm',      name: '农场',   desc: '有人照料，有围栏和草料' },
    { key: 'cave',      name: '山洞',   desc: '阴暗安静的岩洞' }
  ];
  var ANIMALS = [
    { icon: 'panda', name: '熊猫', home: 'forest' },
    { icon: 'squirrel', name: '松鼠', home: 'forest' },
    { icon: 'fox', name: '狐狸', home: 'forest' },
    { icon: 'bear', name: '黑熊', home: 'forest' },
    { icon: 'elephant', name: '大象', home: 'grassland' },
    { icon: 'giraffe', name: '长颈鹿', home: 'grassland' },
    { icon: 'horse', name: '马', home: 'grassland' },
    { icon: 'kangaroo', name: '袋鼠', home: 'grassland' },
    { icon: 'camel', name: '骆驼', home: 'desert' },
    { icon: 'lizard', name: '蜥蜴', home: 'desert' },
    { icon: 'ant', name: '蚂蚁', home: 'desert' },
    { icon: 'whale', name: '鲸鱼', home: 'ocean' },
    { icon: 'dolphin', name: '海豚', home: 'ocean' },
    { icon: 'octopus', name: '章鱼', home: 'ocean' },
    { icon: 'crab', name: '螃蟹', home: 'ocean' },
    { icon: 'fish', name: '小鱼', home: 'ocean' },
    { icon: 'penguin', name: '企鹅', home: 'polar' },
    { icon: 'seal', name: '海豹', home: 'polar' },
    { icon: 'frog', name: '青蛙', home: 'wetland' },
    { icon: 'duck', name: '鸭子', home: 'wetland' },
    { icon: 'crocodile', name: '鳄鱼', home: 'wetland' },
    { icon: 'snail', name: '蜗牛', home: 'wetland' },
    { icon: 'cow', name: '奶牛', home: 'farm' },
    { icon: 'sheep', name: '绵羊', home: 'farm' },
    { icon: 'chick', name: '小鸡', home: 'farm' },
    { icon: 'bat', name: '蝙蝠', home: 'cave' }
  ];
  function homeName(k) { return HOMES.filter(function (h) { return h.key === k; })[0].name; }
  function homeDesc(k) { return HOMES.filter(function (h) { return h.key === k; })[0].desc; }
  function animalOpts(list) { return L.shuffle(list).map(function (a) { return { label: a.name, icon: a.icon }; }); }
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  function makeQ(tier) {
    var modes = tier === 0 ? ['animal']
      : (tier === 1 ? ['animal', 'home', 'climate']
        : ['animal', 'home', 'climate', 'wrong', 'samehome']);
    var mode = L.pick(modes);

    if (mode === 'animal') {
      var h = L.pick(HOMES);
      var right = L.sample(ANIMALS.filter(function (a) { return a.home === h.key; }), 1)[0];
      var wrong = L.sample(ANIMALS.filter(function (a) { return a.home !== h.key; }), 2);
      return { mode: mode, prompt: '谁住在「' + h.name + '」？', note: h.desc,
        opts: animalOpts([right].concat(wrong)), answer: right.name };
    }
    if (mode === 'home') {
      var a = L.pick(ANIMALS);
      var hs = L.sample(HOMES.filter(function (x) { return x.key !== a.home; }), 2).map(function (x) { return x.name; });
      return { mode: mode, prompt: '「' + a.name + '」的家在哪里？', art: a.icon,
        opts: L.shuffle([homeName(a.home)].concat(hs)).map(function (x) { return { label: x }; }),
        answer: homeName(a.home) };
    }
    if (mode === 'climate') {
      var h2 = L.pick(HOMES);
      var r2 = L.sample(ANIMALS.filter(function (a) { return a.home === h2.key; }), 1)[0];
      var w2 = L.sample(ANIMALS.filter(function (a) { return a.home !== h2.key; }), 2);
      return { mode: mode, prompt: '猜一猜：这里' + homeDesc(h2.key) + '，谁最可能住在这里？',
        opts: animalOpts([r2].concat(w2)), answer: r2.name };
    }
    if (mode === 'wrong') {
      var hk = L.pick(HOMES.filter(function (h) {
        return ANIMALS.filter(function (a) { return a.home === h.key; }).length >= 2;
      })).key;
      var good = L.sample(ANIMALS.filter(function (a) { return a.home === hk; }), 2);
      var bad = L.pick(ANIMALS.filter(function (a) { return a.home !== hk; }));
      var others = HOMES.filter(function (x) { return x.key !== hk && x.key !== bad.home; });
      var items = good.map(function (a) { return a.name + ' → ' + homeName(a.home); });
      items.push(bad.name + ' → ' + homeName(L.pick(others).key));
      return { mode: mode, prompt: '下面两位住对了，有一位「住错了」，找出来：',
        opts: L.shuffle(items).map(function (x) { return { label: x }; }), answer: items[2] };
    }
    /* samehome：找出与范例住在同一个家的动物 */
    var multiHome = HOMES.filter(function (h) {
      return ANIMALS.filter(function (a) { return a.home === h.key; }).length >= 2;
    });
    var exHome = L.pick(multiHome).key;
    var ex = L.pick(ANIMALS.filter(function (a) { return a.home === exHome; }));
    var same = L.sample(ANIMALS.filter(function (a) { return a.home === ex.home && a !== ex; }), 1)[0];
    var diff = L.sample(ANIMALS.filter(function (a) { return a.home !== ex.home; }), 2);
    return { mode: mode, prompt: ex.name + '和谁住在同一个家园？', note: '它们的家都在「' + homeName(ex.home) + '」。',
      opts: animalOpts([same].concat(diff)), answer: same.name };
  }

  P.Games.habitat = {
    stages: [
      { name: '送动物回家', band: '3—4 岁', goal: '认识森林、海洋、农场等常见家园，送对动物' },
      { name: '看环境猜住处', band: '4—5 岁', goal: '根据「又冷又有冰」「沙子和太阳」等线索推理' },
      { name: '栖息地小侦探', band: '5—6 岁', goal: '找出住错的动物，理解同一家园里住着不同动物' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('动物住哪里', '', '0 / ' + total + ' 题', level, 'habitat');

      function next() {
        if (q >= total) {
          api.finish('habitat', level, '本关答对 ' + right + ' 题，动物都回到自己的家啦！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) { html += '<div class="art-box" style="width:88px;height:88px;">' + P.Art.get(cur.art) + '</div>'; }
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', cur.mode === 'wrong' ? 2 : 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('送对啦！每种动物都有自己的家～');
          next();
        } else {
          api.say('想想它的本领和生活环境，再试一次。');
        }
      });
      next();
    }
  };
})(window);
