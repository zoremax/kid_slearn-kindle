/* 粉红塔与棕色梯 · 30 关：蒙氏感官教具·按大小、高矮、粗细分级与排序 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  function block(k, kind, maxK) {
    var m = maxK || 10;
    var px = 18 + Math.round(k / m * 42);
    var w = kind === 'stair' ? 60 : px;
    var h = kind === 'stair' ? (12 + Math.round(k / m * 42)) : px;
    return '<div class="tower-block" style="width:' + w + 'px;height:' + h + 'px;"></div>';
  }
  function blockBtn(k, kind, maxK, idx) {
    var m = maxK || 10;
    var px = 18 + Math.round(k / m * 42);
    var w = kind === 'stair' ? 60 : px;
    var h = kind === 'stair' ? (12 + Math.round(k / m * 42)) : px;
    return '<button type="button" class="choice" data-act="pick" data-arg="' + idx + '" style="display:flex;justify-content:center;align-items:center;min-height:76px;">'
      + '<div class="tower-block" style="width:' + w + 'px;height:' + h + 'px;"></div></button>';
  }
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }

  function makeQ(tier) {
    var maxK = tier === 0 ? 4 : (tier === 1 ? 6 : 10);
    var kind = tier >= 1 && L.rand(3) === 0 ? 'stair' : 'tower';
    var name = kind === 'stair' ? '棕色梯' : '粉红塔';
    var modes = tier === 0 ? ['extreme', 'next']
      : (tier === 1 ? ['extreme', 'next', 'rank']
        : ['between', 'rank', 'next', 'extreme']);
    var mode = L.pick(modes);
    var sizes = L.sample(L.range(1, maxK), Math.min(maxK, tier === 0 ? 3 : 4));
    var sorted = sizes.slice().sort(function (a, b) { return a - b; });

    if (mode === 'extreme') {
      var big = L.rand(2) === 0;
      var ans = big ? sorted[sorted.length - 1] : sorted[0];
      return { mode: mode, kind: kind, maxK: maxK, prompt: name + '里，哪一块' + (big ? '最大' : '最小') + '？',
        note: '蒙氏小方法：用眼睛比一比，也可以用手比划一下。',
        sizes: sizes, answer: ans };
    }
    if (mode === 'rank') {
      var rank = 2 + L.rand(2); // 第 2 大 / 第 2 小
      var fromBig = L.rand(2) === 0;
      var desc = sorted.slice().reverse();
      var ans2 = fromBig ? desc[rank - 1] : sorted[rank - 1];
      return { mode: mode, kind: kind, maxK: maxK, prompt: name + '里，找出「第 ' + rank + (fromBig ? '大' : '小') + '」的一块：',
        sizes: sizes, answer: ans2 };
    }
    if (mode === 'between') {
      var a = 1 + L.rand(maxK - 2);
      var c = a + 2 + L.rand(Math.max(1, maxK - a - 2));
      var b = a + 1 + L.rand(c - a - 1);
      var opts = L.shuffle([b, a, c]);
      return { mode: mode, kind: kind, maxK: maxK,
        prompt: '按从小到大排：' + a + ' 号 → ？ → ' + c + ' 号，中间该放哪一块？',
        note: '中间那块要比左边大、比右边小。',
        sizes: opts, answer: b };
    }
    /* next：从大到小搭塔（粉红塔经典搭法），已搭部分 + 候选下一块 */
    var builtCount = 1 + L.rand(Math.min(3, maxK - 2));
    var built = L.range(maxK, maxK - builtCount + 1);
    var expected = maxK - builtCount;
    var nextOpts = L.shuffle([expected, expected - 1, expected + 1].filter(function (v) { return v >= 1 && v <= maxK; }));
    while (nextOpts.length < 3) {
      var extra = 1 + L.rand(maxK);
      if (nextOpts.indexOf(extra) === -1) { nextOpts.push(extra); }
    }
    return { mode: mode, kind: kind, maxK: maxK, prompt: name + '从大到小往下搭，下一块该放哪一个？',
      built: built, note: '每一层都比下面小一点，塔才搭得稳。',
      sizes: nextOpts, answer: expected };
  }

  P.Games.pinktower = {
    stages: [
      { name: '比一比大小', band: '3—4 岁', goal: '直观分辨最大与最小，试着按大小搭塔' },
      { name: '粉红塔与棕色梯', band: '4—5 岁', goal: '同时比较立方体大小与长条高矮，找第 2 大 / 第 2 小' },
      { name: '十级排序', band: '5—6 岁', goal: '在 10 级序列中找出中间一级，理解顺序与等差' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      root.innerHTML = api.shell('粉红塔与棕色梯', '', '0 / ' + total + ' 题', level, 'pinktower');

      function next() {
        if (q >= total) {
          api.finish('pinktower', level, '本关答对 ' + right + ' 题，分级排序真准确！');
          return;
        }
        cur = makeQ(info.tier);
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.built) {
          html += '<div class="tower-stack">' + cur.built.map(function (k) {
            return block(k, cur.kind, cur.maxK);
          }).join('') + '</div>';
        }
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += '<div class="choice-grid choice-grid-3">';
        cur.sizes.forEach(function (k, i) { html += blockBtn(k, cur.kind, cur.maxK, i); });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var k = cur.sizes[Number(arg)];
        if (k === undefined) { return; }
        if (k === cur.answer) {
          right += 1; q += 1;
          api.say('选对啦！大小顺序排得真整齐～');
          next();
        } else {
          api.say('把这个方块和旁边的比一比，再试一次。');
        }
      });
      next();
    }
  };
})(window);
