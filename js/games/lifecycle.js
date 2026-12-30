/* 生命成长记 · 30 关：动物与植物的成长顺序（科学·生命科学） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var CYCLES = [
    { name: '蝴蝶', steps: [
      { label: '卵', icon: 'seed' }, { label: '毛毛虫', icon: 'ant' },
      { label: '蛹', icon: 'cork' }, { label: '蝴蝶', icon: 'butterfly' }
    ] },
    { name: '青蛙', steps: [
      { label: '蛙卵', icon: 'seed' }, { label: '蝌蚪', icon: 'fish' },
      { label: '长出后腿', icon: 'frog' }, { label: '小青蛙', icon: 'frog' },
      { label: '大青蛙', icon: 'frog' }
    ] },
    { name: '小鸡', steps: [
      { label: '鸡蛋', icon: 'egg' }, { label: '孵出小鸡', icon: 'chick' },
      { label: '小鸡长大', icon: 'chick' }, { label: '母鸡生蛋', icon: 'egg' }
    ] },
    { name: '向日葵', steps: [
      { label: '种子', icon: 'seed' }, { label: '发芽', icon: 'sprout' },
      { label: '长叶子', icon: 'leaf' }, { label: '开花', icon: 'flower' },
      { label: '结出果子', icon: 'apple' }
    ] },
    { name: '蜜蜂', steps: [
      { label: '卵', icon: 'seed' }, { label: '幼虫', icon: 'ant' },
      { label: '蛹', icon: 'cork' }, { label: '蜜蜂', icon: 'bee' }
    ] },
    { name: '小鸭', steps: [
      { label: '鸭蛋', icon: 'egg' }, { label: '破壳而出', icon: 'duck' },
      { label: '学着游泳', icon: 'duck' }, { label: '成年鸭子', icon: 'duck' }
    ] },
    { name: '海龟', steps: [
      { label: '沙滩上的蛋', icon: 'egg' }, { label: '爬向大海', icon: 'turtle' },
      { label: '在海里长大', icon: 'turtle' }, { label: '回到沙滩生蛋', icon: 'turtle' }
    ] },
    { name: '小兔', steps: [
      { label: '兔宝宝', icon: 'rabbit' }, { label: '睁开眼睛', icon: 'rabbit' },
      { label: '蹦蹦跳跳学本领', icon: 'rabbit' }, { label: '长大成兔', icon: 'rabbit' }
    ] }
  ];
  var ALL_LABELS = [];
  CYCLES.forEach(function (c) { c.steps.forEach(function (s) { if (ALL_LABELS.indexOf(s.label) === -1) { ALL_LABELS.push(s.label); } }); });

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function stepHtml(steps) {
    return '<div class="seq-list">' + steps.map(function (s, i) {
      return '<div class="seq-item"><span class="small muted">' + (i + 1) + '</span>'
        + P.Art.get(s.icon) + '<span>' + U.esc(s.label) + '</span></div>';
    }).join('') + '</div>';
  }

  var ASK_FIRST_QS = ['「{v}」的一生，最先从哪里开始？', '「{v}」的故事，是从哪一步开始的？', '生命都有起点：「{v}」的第一步是什么？'];
  var ASK_NEXT_QS = ['「{v}」长到这里，接下来会变成什么？', '「{v}」一步一步长大，下一步是什么？', '看看「{v}」的成长图，接着会怎么变？'];

  function makeQ(tier) {
    var cyc = L.pick(CYCLES);
    var steps = cyc.steps;
    var maxShown = tier === 0 ? 1 : (tier === 1 ? 2 : 3);
    var k = 1 + L.rand(Math.min(maxShown, steps.length - 1));
    var nextStep = steps[k];
    var wrongs = L.sample(ALL_LABELS.filter(function (x) {
      return x !== nextStep.label && steps.slice(0, k).map(function (s) { return s.label; }).indexOf(x) === -1;
    }), 2);
    var askFirst = tier === 0 && L.rand(2) === 0;
    return {
      prompt: askFirst
        ? L.say(L.pick(ASK_FIRST_QS), { v: cyc.name })
        : L.say(L.pick(ASK_NEXT_QS), { v: cyc.name }),
      shown: askFirst ? [] : steps.slice(0, k),
      note: askFirst ? '每样生命都有自己的起点。' : '按顺序想一想：先……再……然后……',
      opts: L.shuffle([nextStep.label].concat(wrongs)).map(function (x) { return { label: x }; }),
      answer: nextStep.label
    };
  }

  P.Games.lifecycle = {
    stages: [
      { name: '生命有起点', band: '3—4 岁', goal: '知道蝴蝶、小鸡、种子都是从起点慢慢长大的' },
      { name: '一步一步长大', band: '4—5 岁', goal: '说出卵、毛毛虫、蝌蚪、发芽等中间阶段' },
      { name: '成长顺序', band: '5—6 岁', goal: '按先后次序推演完整成长过程，理解循环' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('生命成长记', '', '0 / ' + total + ' 题', level, 'lifecycle');

      function next() {
        if (q >= total) {
          api.finish('lifecycle', level, '本关答对 ' + right + ' 题，生命的变化真奇妙！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.shown.length) { html += stepHtml(cur.shown); }
        html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'
          + L.buttonGrid(cur.opts, 'pick', 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('排对啦！生命一步接着一步长大～');
          next();
        } else {
          api.say('再按顺序想一想，它会先变成什么？');
        }
      });
      next();
    }
  };
})(window);
