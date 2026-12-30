/* 小小实验室 · 30 关：沉浮、磁铁、风、融化、吸水与实验方法预测（科学·探究能力） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var TESTS = [
    { id: 'float', title: '放进水里', yesLabel: '浮起来', noLabel: '沉下去',
      yes: ['wood', 'cork', 'apple', 'ice', 'leaf', 'feather'], no: ['rock', 'iron', 'spoon', 'cup', 'coin', 'key'] },
    { id: 'magnet', title: '用磁铁靠近', yesLabel: '会被吸住', noLabel: '吸不住',
      yes: ['iron', 'spoon', 'key'], no: ['rock', 'wood', 'cork', 'cup', 'leaf', 'paper', 'sponge'] },
    { id: 'wind', title: '用风吹一吹', yesLabel: '会被吹动', noLabel: '吹不动',
      yes: ['leaf', 'flower', 'seed', 'snow', 'cloud', 'feather', 'paper'], no: ['rock', 'iron', 'wood', 'coin', 'key'] },
    { id: 'heat', title: '放到太阳下晒热', yesLabel: '会融化', noLabel: '不会融化',
      yes: ['ice', 'snow', 'candle'], no: ['rock', 'wood', 'iron', 'cork', 'coin', 'key'] },
    { id: 'wet', title: '放进水里泡一泡', yesLabel: '会吸水变软', noLabel: '不会吸水',
      yes: ['paper', 'sponge'], no: ['iron', 'coin', 'key', 'feather', 'spoon'] }
  ];
  var NAME = {
    wood: '木块', cork: '软木塞', apple: '苹果', ice: '冰块', rock: '石头', iron: '铁块',
    spoon: '铁勺', cup: '陶瓷杯', leaf: '树叶', flower: '花朵', seed: '种子', snow: '雪', cloud: '云朵',
    feather: '羽毛', coin: '硬币', key: '钥匙', candle: '蜡烛', paper: '纸', sponge: '海绵'
  };
  var STEPS = [
    { q: '做沉浮实验时，最先做什么？', opts: ['先猜一猜，再放进水里', '直接把所有东西倒进去', '先喝一口水'], a: '先猜一猜，再放进水里' },
    { q: '预测错了怎么办？', opts: ['记下来，再试一次', '说「我早就知道」', '不再做实验'], a: '记下来，再试一次' },
    { q: '试磁铁时，一次拿几样东西比较好？', opts: ['一样一样试，看清楚', '一次抓一大把', '闭着眼睛试'], a: '一样一样试，看清楚' },
    { q: '实验做完后，应该怎么做？', opts: ['把东西收拾好，把结果讲给家人听', '拍拍手就去玩了', '把结果藏起来不说'], a: '把东西收拾好，把结果讲给家人听' },
    { q: '玩磁铁要注意什么？', opts: ['让磁铁离手机和手表远一点', '把磁铁扔来扔去', '用磁铁吸小朋友的衣服'], a: '让磁铁离手机和手表远一点' },
    { q: '做沉浮实验，水盆应该放在哪里？', opts: ['平稳的桌子上', '床边上', '沙发垫子上'], a: '平稳的桌子上' },
    { q: '看到别人预测对了，应该？', opts: ['为他鼓掌，问问他是怎么想的', '说他只是运气好', '下次不和他一起玩'], a: '为他鼓掌，问问他是怎么想的' },
    { q: '想看看冰块会不会融化，最好的办法是？', opts: ['放在太阳下，观察一小会儿', '把它藏进被子里不许看', '看都不看就说「不会」'], a: '放在太阳下，观察一小会儿' }
  ];

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function itemOpt(it) { return { label: NAME[it], icon: it }; }

  function makeQ(tier) {
    var modes = tier === 0 ? ['binary-float', 'look', 'pickgroup-float']
      : (tier === 1 ? ['binary', 'pickgroup']
        : ['binary', 'pickgroup', 'method', 'compare']);
    var mode = L.pick(modes);
    if (mode === 'look') {
      /* 看图认实验物品（启蒙段） */
      var keys = Object.keys(NAME);
      var it2 = L.pick(keys);
      var dis2 = L.sample(keys.filter(function (k) { return k !== it2; }), 3);
      return { mode: mode, art: it2,
        prompt: L.pick(['看看实验桌上的它，它叫什么？', '这件实验材料是谁？', '认一认：它是什么？']),
        opts: L.shuffle([{ label: NAME[it2], icon: it2 }].concat(dis2.map(itemOpt))),
        answer: NAME[it2] };
    }
    if (mode === 'method') {
      var st = L.pick(STEPS);
      return { mode: mode, prompt: '小小科学家守则：' + st.q,
        opts: L.shuffle(st.opts).map(function (x) { return { label: x }; }), answer: st.a };
    }
    if (mode === 'compare') {
      /* 两样东西比一比：谁更会/更不会 */
      var t0 = L.pick(TESTS);
      var flip = L.rand(2) === 0;
      var want = flip ? t0.yes : t0.no;
      var not = flip ? t0.no : t0.yes;
      var a = L.pick(want);
      var b = L.pick(not);
      var q = flip
        ? L.pick(['「' + NAME[a] + '」和「' + NAME[b] + '」' + t0.title + '，谁会' + t0.yesLabel + '？', '比一比：' + t0.title + '，谁会' + t0.yesLabel + '？'])
        : L.pick(['「' + NAME[a] + '」和「' + NAME[b] + '」' + t0.title + '，谁会' + t0.noLabel + '？', '比一比：' + t0.title + '，谁会' + t0.noLabel + '？']);
      return { mode: mode, prompt: q,
        opts: L.shuffle([{ label: NAME[a], icon: a }, { label: NAME[b], icon: b }]),
        answer: flip ? NAME[a] : NAME[b] };
    }
    if (mode === 'pickgroup' || mode === 'pickgroup-float') {
      var t1 = mode === 'pickgroup-float' ? TESTS[0] : L.pick(TESTS);
      var wantYes = mode === 'pickgroup-float' ? L.rand(2) === 0 : L.rand(2) === 0;
      var pool = wantYes ? t1.yes : t1.no;
      var opp = wantYes ? t1.no : t1.yes;
      var hit = L.pick(pool);
      var decoys = L.sample(opp, Math.min(3, opp.length));
      return { mode: 'pickgroup',
        prompt: L.pick(['下面几样东西' + t1.title + '，哪一样会' + (wantYes ? t1.yesLabel : t1.noLabel) + '？',
          '想一想，哪一个' + t1.title + '会' + (wantYes ? t1.yesLabel : t1.noLabel) + '？']),
        opts: L.shuffle([{ label: NAME[hit], icon: hit }].concat(decoys.map(itemOpt))),
        answer: NAME[hit] };
    }
    /* binary / binary-float：对单样东西做二选一预测 */
    var test = mode === 'binary-float' ? TESTS[0] : L.pick(TESTS);
    var yesNo = L.rand(2) === 0;
    var it = L.pick(yesNo ? test.yes : test.no);
    return { mode: mode,
      prompt: L.pick(['猜一猜：把「' + NAME[it] + '」' + test.title + '，会怎样？',
        '做个小实验：「' + NAME[it] + '」' + test.title + '，会怎么样？',
        '大胆预测：「' + NAME[it] + '」' + test.title + '，会发生什么？',
        '科学家先预测：「' + NAME[it] + '」' + test.title + '，结果是什么？']),
      art: it,
      opts: L.shuffle([{ label: test.yesLabel }, { label: test.noLabel }]),
      answer: yesNo ? test.yesLabel : test.noLabel };
  }

  P.Games.lab = {
    stages: [
      { name: '沉下去还是浮起来', band: '3—4 岁', goal: '先大胆预测，再观察物体在水里的沉浮' },
      { name: '磁铁与风的味道', band: '4—5 岁', goal: '发现磁铁只吸铁，轻的东西容易被风吹动' },
      { name: '动手又动脑', band: '5—6 岁', goal: '比较与归类实验现象，学会「先猜再做、记录结果」' }
    ],
    _testMake: makeQ,
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); }, null, 'lab');
      root.innerHTML = api.shell('小小实验室', '', '0 / ' + total + ' 题', level, 'lab');

      function next() {
        if (q >= total) {
          api.finish('lab', level, '本关答对 ' + right + ' 题，像个小科学家！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) { html += '<div class="art-box" style="width:96px;height:96px;">' + P.Art.get(cur.art) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', cur.mode === 'method' ? 2 : 2);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('预测对了！可以动手验证一下～');
          next();
        } else {
          api.say('没关系，猜错也是实验的一部分，再试一次！');
        }
      });
      next();
    }
  };
})(window);
