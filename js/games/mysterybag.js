/* 神秘袋摸一摸 · 30 关：蒙氏感官教育·触觉描述与配对（不靠眼睛，用线索判断） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var ITEMS = [
    { name: '皮球', icon: 'ball',   tags: ['圆圆的', '滑滑的', '会弹'] },
    { name: '苹果', icon: 'apple',  tags: ['圆圆的', '光滑的', '有果柄'] },
    { name: '石头', icon: 'rock',   tags: ['硬硬的', '粗糙的', '有点重'] },
    { name: '木块', icon: 'wood',   tags: ['硬硬的', '平平的', '有纹路'] },
    { name: '软木塞', icon: 'cork', tags: ['轻轻的', '软软的', '有小孔'] },
    { name: '铁勺', icon: 'spoon',  tags: ['长长的', '滑滑的', '一头凹凹的'] },
    { name: '杯子', icon: 'cup',    tags: ['圆圆的', '空心的', '能装水'] },
    { name: '树叶', icon: 'leaf',   tags: ['薄薄的', '软软的', '有叶脉'] },
    { name: '毛巾', icon: 'towel',  tags: ['软软的', '毛茸茸的', '能折起来'] },
    { name: '纽扣', icon: 'button', tags: ['小小的', '圆圆的', '有小孔'] },
    { name: '冰块', icon: 'ice',    tags: ['冷冷的', '滑滑的', '硬硬的'] },
    { name: '种子', icon: 'seed',   tags: ['小小的', '硬硬的', '椭圆的'] },
    { name: '帽子', icon: 'hat',    tags: ['软软的', '能戴在头上', '有帽檐'] },
    { name: '花朵', icon: 'flower', tags: ['软软的', '有花瓣', '有花茎'] },
    { name: '小鼓', icon: 'drum', tags: ['圆圆的', '硬硬的', '能敲响'] },
    { name: '书本', icon: 'book', tags: ['平平的', '薄薄的', '能翻开'] },
    { name: '香蕉', icon: 'banana', tags: ['弯弯的', '软软的', '要剥皮'] },
    { name: '叉子', icon: 'fork', tags: ['长长的', '硬硬的', '尖尖的齿'] },
    { name: '盘子', icon: 'plate', tags: ['圆圆的', '平平的', '薄薄的'] },
    { name: '鞋', icon: 'shoe', tags: ['软软的', '能穿在脚上', '有鞋底'] },
    { name: '葡萄', icon: 'grape', tags: ['圆圆的', '小小的', '一串一串'] }
  ];
  function optOf(it) { return { label: it.name, icon: it.icon }; }
  function hasTag(it, t) { return it.tags.indexOf(t) >= 0; }
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  function makeQ(tier) {
    var modes = tier === 0 ? ['clue1']
      : (tier === 1 ? ['clue1', 'clue2', 'extreme']
        : ['clue2', 'pair', 'extreme']);
    var mode = L.pick(modes);

    if (mode === 'pair') {
      var tag = L.pick(['软软的', '硬硬的', '圆圆的', '滑滑的']);
      var yes = L.sample(ITEMS.filter(function (x) { return hasTag(x, tag); }), 2);
      var no = L.sample(ITEMS.filter(function (x) { return !hasTag(x, tag); }), 3);
      var pairYes = yes[0].name + ' 和 ' + yes[1].name;
      var pair1 = no[0].name + ' 和 ' + no[1].name;
      var pair2 = yes[0].name + ' 和 ' + no[2].name;
      return { mode: mode, prompt: '摸一摸想一想：哪两样「都是' + tag + '」？', art: 'mysterybag',
        opts: L.shuffle([pairYes, pair1, pair2]).map(function (x) { return { label: x }; }), answer: pairYes };
    }
    if (mode === 'extreme') {
      var ex = L.pick([
        { tag: '粗糙的', label: '摸起来最粗糙', pool: ['rock', 'wood', 'cork'] },
        { tag: '轻轻的', label: '拿起来最轻', pool: ['cork', 'rock', 'spoon'] },
        { tag: '冷冷的', label: '摸起来冷冷的', pool: ['ice', 'wood', 'towel'] },
        { tag: '毛茸茸的', label: '摸起来毛茸茸', pool: ['towel', 'ball', 'cup'] }
      ]);
      var right = ITEMS.filter(function (x) { return x.icon === ex.pool[0]; })[0];
      var wrong = ex.pool.slice(1).map(function (k) { return ITEMS.filter(function (x) { return x.icon === k; })[0]; });
      return { mode: mode, prompt: '不用看，' + ex.label + '的是哪一样？', art: 'mysterybag',
        opts: L.shuffle([right].concat(wrong)).map(optOf), answer: right.name };
    }
    /* clue1 / clue2：给出 1~2 条触觉线索，选项中只有目标符合 */
    var k = mode === 'clue1' ? 1 : 2;
    var target = L.pick(ITEMS);
    var clues = L.sample(target.tags, k);
    var count = tier >= 2 ? 4 : 3;
    var distract = L.shuffle(ITEMS.filter(function (x) {
      return x !== target && !clues.every(function (t) { return hasTag(x, t); });
    }));
    /* 保证干扰项各自至少不匹配其中一条线索，避免多解 */
    var chosen = [];
    for (var i = 0; i < distract.length && chosen.length < count - 1; i++) {
      var ok = chosen.every(function (c) { return c !== distract[i]; });
      if (ok) { chosen.push(distract[i]); }
    }
    return { mode: mode, prompt: '神秘袋里摸到一样东西：' + clues.join('、') + '。它是？',
      art: 'mysterybag',
      note: '蒙氏小方法：先摸一摸、说一说感觉，再猜是什么。',
      opts: L.shuffle([target].concat(chosen)).map(optOf), answer: target.name };
  }

  P.Games.mysterybag = {
    stages: [
      { name: '摸到的感觉', band: '3—4 岁', goal: '用「圆圆的、硬硬的、软软的」描述一样物品' },
      { name: '两条线索猜物品', band: '4—5 岁', goal: '结合形状与触感两条线索，缩小范围找答案' },
      { name: '感官小侦探', band: '5—6 岁', goal: '按共同特征配对两样物品，练习分类与表达' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('神秘袋摸一摸', '', '0 / ' + total + ' 题', level, 'mysterybag');

      function next() {
        if (q >= total) {
          api.finish('mysterybag', level, '本关答对 ' + right + ' 题，小手的触觉真灵敏！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>'
          + '<div class="art-box" style="width:76px;height:76px;">' + P.Art.get(cur.art) + '</div>';
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', cur.mode === 'pair' ? 2 : 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('猜中啦！说说你是怎么摸出来的～');
          next();
        } else {
          api.say('再摸摸看，它还有什么感觉？');
        }
      });
      next();
    }
  };
})(window);
