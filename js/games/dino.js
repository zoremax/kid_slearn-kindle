/* 恐龙探险队 · 30 关：认恐龙、食性、年代、特征推理（科学·恐龙主题） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var DINOS = [
    { key: 'dino-trex',   name: '霸王龙',   diet: '肉食', era: '白垩纪', size: '很大', gait: '两条腿', feat: '大脑袋、大牙齿、小前爪' },
    { key: 'dino-tri',    name: '三角龙',   diet: '草食', era: '白垩纪', size: '大',   gait: '四条腿', feat: '头盾和三只角' },
    { key: 'dino-brachio',name: '腕龙',     diet: '草食', era: '侏罗纪', size: '巨大', gait: '四条腿', feat: '脖子特别长，能吃到高处的树叶' },
    { key: 'dino-stego',  name: '剑龙',     diet: '草食', era: '侏罗纪', size: '大',   gait: '四条腿', feat: '背上有一排骨板，尾巴有尖刺' },
    { key: 'dino-velo',   name: '迅猛龙',   diet: '肉食', era: '白垩纪', size: '小',   gait: '两条腿', feat: '跑得很快，脚上有弯弯的爪' },
    { key: 'dino-ankylo', name: '甲龙',     diet: '草食', era: '白垩纪', size: '中',   gait: '四条腿', feat: '身上像穿盔甲，尾巴像锤子' },
    { key: 'dino-para',   name: '副栉龙',   diet: '草食', era: '白垩纪', size: '中',   gait: '两条腿', feat: '头顶有长长的冠，会吹响它' },
    { key: 'dino-ptero',  name: '翼龙',     diet: '吃鱼', era: '白垩纪', size: '中',   gait: '会飞',   feat: '有翅膀，会飞，其实不是恐龙', notDino: true },
    { key: 'dino-spino',  name: '棘龙',     diet: '肉食', era: '白垩纪', size: '很大', gait: '两条腿', feat: '背上有一片高高的「帆」' },
    { key: 'dino-pachy',  name: '肿头龙',   diet: '草食', era: '白垩纪', size: '小',   gait: '两条腿', feat: '头顶像戴了一顶圆圆的石头帽子' },
    { key: 'dino-diplo',  name: '梁龙',     diet: '草食', era: '侏罗纪', size: '巨大', gait: '四条腿', feat: '尾巴像长长的鞭子，脖子也很长' },
    { key: 'dino-thizi',  name: '镰刀龙',   diet: '草食', era: '白垩纪', size: '中',   gait: '两条腿', feat: '手臂特别长，爪子像大镰刀' }
  ];
  var TRUE_DINOS = DINOS.filter(function (d) { return !d.notDino; });

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  /* 问句变体：同一知识点换多种问法，降低重复感 */
  var NAME_QS = ['这是哪一种恐龙朋友？', '看看它长什么样子，猜猜它是谁？', '这位恐龙朋友叫什么名字？',
    '图上的恐龙是哪一位？', '观察它的身体，说出它的名字吧。', '博物馆里来了它，解说牌上写的名字是？',
    '这只恐龙在冲你打招呼，它叫什么？', '翻到图鉴这一页——它是谁？'];
  var DIET_QS = ['哪一位是「{v}」恐龙？', '找一找，谁最爱吃{v}的食物？', '下面谁是「{v}」的恐龙朋友？',
    '谁的食谱里全是{v}的食物？', '把「{v}」恐龙请出来吧。', '谁的肚子饿了？它想吃{v}的食物。',
    '开饭啦！哪位恐龙要吃{v}食物？', '按吃的东西分一分，谁是「{v}」恐龙？',
    '恐龙食堂开饭了，{v}恐龙的餐位是哪一位？', '猜猜谁的牙齿适合吃{v}的食物？'];
  var ERA_QS = ['哪一位生活在「{v}」？', '谁的家在「{v}」那时候？', '找出住在「{v}」的恐龙朋友。',
    '化石埋在「{v}」的地层里，会是谁？', '时光机回到「{v}」，你会遇到哪一位？',
    '考古队挖出一块「{v}」的恐龙化石，它是谁？'];
  var GAIT_QS = ['谁是用「{v}」走路的恐龙？', '哪位恐龙朋友用{v}走路？', '找出走路用{v}的那一位。',
    '谁出门全靠{v}？', '散步的时候，谁用{v}迈步子？', '脚印是{v}走路的恐龙留下的，它是谁？'];
  var NOTDINO_QS = ['这一位其实「不是恐龙」，找出来：', '谁混进了恐龙队伍，但它不是恐龙？', '找出这位「冒牌恐龙朋友」！',
    '会飞的不一定是恐龙哦，找出那位「飞行员」。', '下面谁是恐龙的亲戚，但不是恐龙？',
    '谁是会飞的爬行动物？它可不是恐龙哦。', '找出翅膀会飞、名字却带「龙」的那位非恐龙。',
    '恐龙考察队点名，谁不是恐龙队伍里的？'];
  var TWOCUE_QS = ['两条线索一起猜：它是谁？', '听好两条线索，猜猜这位恐龙朋友是谁？', '线索已给出，你能锁定它是谁吗？',
    '小侦探时间：两条线索，锁定一位恐龙。', '推理开始！两条线索指向哪位恐龙？', '线索卡在手，找出对应的恐龙朋友。'];
  var SIZE_QS = ['{n}的个头怎么样？', '你觉得{n}有多大？', '{n}在恐龙里算多大？'];

  function makeQ(tier) {
    var modes = tier === 0 ? ['name', 'diet', 'feat']
      : (tier === 1 ? ['name', 'diet', 'feat', 'era', 'notdino', 'gait']
        : ['feat', 'era', 'notdino', 'twoclue', 'gait', 'size', 'diet']);
    var mode = L.pick(modes);
    var d = L.pick(DINOS);

    if (mode === 'name') {
      var others = L.sample(TRUE_DINOS.filter(function (x) { return x !== d; }), 3);
      var opts = L.shuffle([d].concat(others));
      return { mode: mode, prompt: L.pick(NAME_QS), art: d.key,
        opts: opts.map(function (x) { return { label: x.name, icon: x.key }; }), answer: d.name };
    }
    if (mode === 'diet') {
      var want = L.pick(['肉食', '草食']);
      var right = L.shuffle(TRUE_DINOS.filter(function (x) { return x.diet === want; }));
      var wrong = L.shuffle(TRUE_DINOS.filter(function (x) { return x.diet !== want; }));
      var choices = L.shuffle([right[0], wrong[0], wrong[1]]);
      return { mode: mode, prompt: L.say(L.pick(DIET_QS), { v: want }),
        opts: choices.map(function (x) { return { label: x.name, icon: x.key }; }),
        byField: 'diet', fieldValue: want };
    }
    if (mode === 'feat') {
      var target = L.pick(TRUE_DINOS);
      var others2 = L.sample(TRUE_DINOS.filter(function (x) { return x !== target; }), 3);
      var list = L.shuffle([target].concat(others2));
      return { mode: mode,
        prompt: L.pick(['猜一猜：' + target.feat + '，说的是谁？',
          target.feat + '——这是哪位恐龙朋友？',
          '谁身上有这个特点：' + target.feat + '？']),
        hint: '小提示：它是' + target.era + '的' + target.diet + '恐龙。',
        opts: list.map(function (x) { return { label: x.name, icon: x.key }; }), answer: target.name };
    }
    if (mode === 'era') {
      var era = L.pick(['侏罗纪', '白垩纪']);
      var candidates = L.shuffle(TRUE_DINOS.filter(function (x) { return x.era === era; }));
      var wrongs = L.shuffle(TRUE_DINOS.filter(function (x) { return x.era !== era; }));
      var arr = L.shuffle([candidates[0], wrongs[0], wrongs[1]]);
      return { mode: mode, prompt: L.say(L.pick(ERA_QS), { v: era }),
        opts: arr.map(function (x) { return { label: x.name, icon: x.key }; }), byField: 'era', fieldValue: era };
    }
    if (mode === 'gait') {
      var gait = L.pick(['两条腿', '四条腿']);
      var a = L.shuffle(TRUE_DINOS.filter(function (x) { return x.gait === gait; }));
      var b = L.shuffle(TRUE_DINOS.filter(function (x) { return x.gait !== gait; }));
      var mix = L.shuffle([a[0], b[0], b[1]]);
      return { mode: mode, prompt: L.say(L.pick(GAIT_QS), { v: gait }),
        opts: mix.map(function (x) { return { label: x.name, icon: x.key }; }), byField: 'gait', fieldValue: gait };
    }
    if (mode === 'size') {
      var s = L.pick(TRUE_DINOS);
      var sizes = L.shuffle(['巨大', '很大', '大', '中', '小'].filter(function (x) { return x !== s.size; })).slice(0, 2);
      return { mode: mode, prompt: L.say(L.pick(SIZE_QS), { n: s.name }), art: s.key,
        opts: L.shuffle([{ label: s.size }].concat(sizes.map(function (x) { return { label: x }; }))),
        answer: s.size };
    }
    if (mode === 'notdino') {
      var not = DINOS.filter(function (x) { return x.notDino; })[0]; // 翼龙
      var sampleD = L.sample(TRUE_DINOS, tier >= 2 ? 4 : 2);
      var ndOpts = L.shuffle(sampleD.concat([not]));
      return { mode: mode, prompt: L.pick(NOTDINO_QS),
        note: '小知识：翼龙是会飞的爬行动物，和恐龙是亲戚，但不是恐龙。',
        opts: ndOpts.map(function (x) { return { label: x.name, icon: x.key }; }), answer: '翼龙' };
    }
    /* twoclue：两条线索锁定一只恐龙（线索字段随机组合） */
    var t = L.pick(TRUE_DINOS);
    var cueSets = [
      ['① ' + t.diet + '，' + t.era, '② ' + t.feat],
      ['① ' + t.diet + '，' + t.gait + '走路', '② ' + t.feat],
      ['① ' + t.era + '，' + t.gait + '走路', '② ' + t.diet],
      ['① ' + t.era + '的' + t.diet + '恐龙', '② ' + t.feat]
    ];
    var cues = L.pick(cueSets);
    var clues = L.shuffle(TRUE_DINOS.filter(function (x) { return x !== t; })).slice(0, 3);
    return { mode: 'twoclue', prompt: L.pick(TWOCUE_QS),
      hint: cues.join('　'),
      opts: L.shuffle([t].concat(clues)).map(function (x) { return { label: x.name, icon: x.key }; }),
      answer: t.name };
  }

  P.Games.dino = {
    stages: [
      { name: '认识恐龙朋友', band: '3—4 岁', goal: '看图认出常见恐龙，分一分吃肉还是吃草' },
      { name: '特征与年代', band: '4—5 岁', goal: '根据角、骨板、长脖子等特征推理，认识侏罗纪与白垩纪' },
      { name: '小小古生物学家', band: '5—6 岁', goal: '结合两条线索判断，知道翼龙不是恐龙' }
    ],
    _testMake: makeQ,
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); }, null, 'dino');
      root.innerHTML = api.shell('恐龙探险队', '', '0 / ' + total + ' 题', level, 'dino');

      function next() {
        if (q >= total) {
          api.finish('dino', level, '本关答对 ' + right + ' 题，恐龙知识又长进啦！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) { html += '<div class="art-box" style="width:96px;height:96px;">' + P.Art.get(cur.art) + '</div>'; }
        if (cur.hint) { html += '<div class="hint-box">' + U.esc(cur.hint) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        var ok = cur.byField
          ? (DINOS.filter(function (d) { return d.name === opt.label; })[0] || {})[cur.byField] === cur.fieldValue
          : opt.label === cur.answer;
        if (ok) {
          right += 1; q += 1;
          api.say('答对啦！' + (cur.note || ''));
          next();
        } else {
          api.say('再看看它的样子和线索，试一次～');
        }
      });
      next();
    }
  };
})(window);
