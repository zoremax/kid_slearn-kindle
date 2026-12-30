/* 动物本领大 · 30 关：运动本领、食性、夜行与双条件推理（科学·动物主题） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var ANIMALS = [
    { icon: 'owl', name: '猫头鹰', fly: 1, swim: 0, run: 0, crawl: 0, herb: 0, meat: 1, night: 1 },
    { icon: 'butterfly', name: '蝴蝶', fly: 1, swim: 0, run: 0, crawl: 0, herb: 0, meat: 0, night: 0 },
    { icon: 'bee', name: '蜜蜂', fly: 1, swim: 0, run: 0, crawl: 0, herb: 0, meat: 0, night: 0 },
    { icon: 'bat', name: '蝙蝠', fly: 1, swim: 0, run: 0, crawl: 0, herb: 0, meat: 0, night: 1 },
    { icon: 'fish', name: '小鱼', fly: 0, swim: 1, run: 0, crawl: 0, herb: 0, meat: 0, night: 0 },
    { icon: 'whale', name: '鲸鱼', fly: 0, swim: 1, run: 0, crawl: 0, herb: 0, meat: 1, night: 0 },
    { icon: 'dolphin', name: '海豚', fly: 0, swim: 1, run: 0, crawl: 0, herb: 0, meat: 1, night: 0 },
    { icon: 'seal', name: '海豹', fly: 0, swim: 1, run: 0, crawl: 0, herb: 0, meat: 1, night: 0 },
    { icon: 'duck', name: '鸭子', fly: 0, swim: 1, run: 0, crawl: 0, herb: 0, meat: 0, night: 0 },
    { icon: 'horse', name: '马', fly: 0, swim: 0, run: 1, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'giraffe', name: '长颈鹿', fly: 0, swim: 0, run: 1, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'kangaroo', name: '袋鼠', fly: 0, swim: 0, run: 1, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'tiger', name: '老虎', fly: 0, swim: 0, run: 1, crawl: 0, herb: 0, meat: 1, night: 0 },
    { icon: 'fox', name: '狐狸', fly: 0, swim: 0, run: 1, crawl: 0, herb: 0, meat: 1, night: 1 },
    { icon: 'elephant', name: '大象', fly: 0, swim: 0, run: 1, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'snail', name: '蜗牛', fly: 0, swim: 0, run: 0, crawl: 1, herb: 0, meat: 0, night: 0 },
    { icon: 'lizard', name: '蜥蜴', fly: 0, swim: 0, run: 0, crawl: 1, herb: 0, meat: 0, night: 0 },
    { icon: 'ant', name: '蚂蚁', fly: 0, swim: 0, run: 0, crawl: 1, herb: 0, meat: 0, night: 0 },
    { icon: 'turtle', name: '乌龟', fly: 0, swim: 1, run: 0, crawl: 1, herb: 0, meat: 0, night: 0 },
    { icon: 'crocodile', name: '鳄鱼', fly: 0, swim: 1, run: 0, crawl: 1, herb: 0, meat: 1, night: 0 },
    { icon: 'cow', name: '奶牛', fly: 0, swim: 0, run: 0, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'sheep', name: '绵羊', fly: 0, swim: 0, run: 0, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'rabbit', name: '兔子', fly: 0, swim: 0, run: 1, crawl: 0, herb: 1, meat: 0, night: 0 },
    { icon: 'panda', name: '熊猫', fly: 0, swim: 0, run: 0, crawl: 0, herb: 1, meat: 0, night: 0 }
  ];
  var ABILITIES = [
    { key: 'fly', label: '会飞', verb: '在空中飞' },
    { key: 'swim', label: '会游', verb: '在水里游' },
    { key: 'run', label: '跑得快', verb: '跑得很快' },
    { key: 'crawl', label: '会爬', verb: '慢慢爬' }
  ];
  function optsOf(list) { return L.shuffle(list).map(function (a) { return { label: a.name, icon: a.icon }; }); }
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  function makeQ(tier) {
    var modes = tier === 0 ? ['ability']
      : (tier === 1 ? ['ability', 'diet', 'night']
        : ['ability', 'diet', 'double', 'night']);
    var mode = L.pick(modes);

    if (mode === 'ability') {
      var ab = L.pick(ABILITIES);
      var yes = L.sample(ANIMALS.filter(function (a) { return a[ab.key]; }), 1)[0];
      var no = L.sample(ANIMALS.filter(function (a) { return !a[ab.key]; }), 2);
      return { mode: mode, prompt: '下面谁' + ab.verb + '？',
        opts: optsOf([yes].concat(no)), answer: yes.name };
    }
    if (mode === 'diet') {
      var herb = L.rand(2) === 0;
      var field = herb ? 'herb' : 'meat';
      var y = L.sample(ANIMALS.filter(function (a) { return a[field]; }), 1)[0];
      var n = L.sample(ANIMALS.filter(function (a) { return !a[field]; }), 2);
      return { mode: mode, prompt: '哪一位是「' + (herb ? '吃草和植物' : '吃肉') + '」的动物？',
        note: '吃草的动物叫草食动物，吃肉的动物叫肉食动物。',
        opts: optsOf([y].concat(n)), answer: y.name };
    }
    if (mode === 'night') {
      var ny = L.sample(ANIMALS.filter(function (a) { return a.night; }), 1)[0];
      var nn = L.sample(ANIMALS.filter(function (a) { return !a.night; }), 2);
      return { mode: mode, prompt: '谁常常白天睡觉、晚上出来活动？', art: 'moon',
        opts: optsOf([ny].concat(nn)), answer: ny.name };
    }
    /* double：同时具备两种本领 */
    var pairs = [
      { a: 'swim', b: 'crawl', text: '会游又会爬' },
      { a: 'fly', b: 'night', text: '会飞又爱在夜里活动' },
      { a: 'run', b: 'meat', text: '跑得快又是肉食动物' }
    ];
    var pr = L.pick(pairs);
    var both = ANIMALS.filter(function (x) { return x[pr.a] && x[pr.b]; });
    var one = L.sample(both, 1)[0];
    var dis = L.sample(ANIMALS.filter(function (x) { return !(x[pr.a] && x[pr.b]); }), 2);
    return { mode: mode, prompt: '两条本领一起找：谁「' + pr.text + '」？',
      opts: optsOf([one].concat(dis)), answer: one.name };
  }

  P.Games.animaltrait = {
    stages: [
      { name: '比一比本领', band: '3—4 岁', goal: '说出谁会飞、谁会游、谁跑得快' },
      { name: '吃草还是吃肉', band: '4—5 岁', goal: '按食性分类，认识白天与夜行的动物' },
      { name: '双本领推理', band: '5—6 岁', goal: '同时满足两个条件的动物，学会细致观察' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('动物本领大', '', '0 / ' + total + ' 题', level, 'animaltrait');

      function next() {
        if (q >= total) {
          api.finish('animaltrait', level, '本关答对 ' + right + ' 题，你真懂动物朋友！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) { html += '<div class="art-box" style="width:70px;height:70px;">' + P.Art.get(cur.art) + '</div>'; }
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('找对啦！每种动物都有独特的本领～');
          next();
        } else {
          api.say('再想想它的本领，换一位试试。');
        }
      });
      next();
    }
  };
})(window);
