/* 新游戏共享工具：随机、关卡参数、选项渲染（全部原创，无外部依赖） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var U = P.UI;

  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }
  function rand(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rand(a.length)]; }
  function sample(a, k) { return shuffle(a).slice(0, Math.min(k, a.length)); }
  function range(a, b) {
    var out = [];
    for (var i = a; i <= b; i++) { out.push(i); }
    return out;
  }
  /* 30 关统一节奏：tier 0=1-10 启蒙 / 1=11-20 进阶 / 2=21-30 挑战 */
  function info(n) {
    return {
      tier: n <= 10 ? 0 : (n <= 20 ? 1 : 2),
      step: (n - 1) % 10,
      level: n
    };
  }
  function numOptions(answer, min, max, count) {
    var opts = [answer];
    var guard = 0;
    while (opts.length < count && guard++ < 200) {
      var d = rand(5) - 2;
      var v = Math.max(min, Math.min(max, answer + (d || 1)));
      if (opts.indexOf(v) === -1) { opts.push(v); }
    }
    while (opts.length < count) {
      var f = min + rand(max - min + 1);
      if (opts.indexOf(f) === -1) { opts.push(f); }
    }
    return shuffle(opts);
  }
  /* 通用选项按钮：opts 为 [{label, icon, sub}]；点击返回索引 */
  function buttonGrid(opts, act, cols) {
    if (opts.length === 4 && cols === 3) { cols = 2; }
    if (opts.length === 3 && cols === 4) { cols = 3; }
    var cls = 'choice-grid' + (cols === 3 ? ' choice-grid-3' : (cols === 4 ? ' choice-grid-4' : ''));
    var html = '<div class="' + cls + '">';
    opts.forEach(function (o, i) {
      var label = typeof o === 'string' || typeof o === 'number' ? o : o.label;
      var icon = (o && o.icon) ? P.Art.get(o.icon) : '';
      var sub = (o && o.sub) ? '<div class="muted small">' + U.esc(o.sub) + '</div>' : '';
      html += '<button type="button" class="choice" data-act="' + act + '" data-arg="' + i + '">'
        + icon + '<span>' + U.esc(label) + '</span>' + sub + '</button>';
    });
    return html + '</div>';
  }
  function art(name, size) {
    var s = size || 44;
    return '<div class="art-box" style="width:' + s + 'px;height:' + s + 'px;">' + P.Art.get(name) + '</div>';
  }
  function bar(items, width) {
    var w = width || 32;
    var out = '<div class="slot-row">';
    items.forEach(function (it) {
      out += '<div class="art-box" style="width:' + w + 'px;height:' + w + 'px;">'
        + (typeof it === 'string' ? P.Art.get(it) : it) + '</div>';
    });
    return out + '</div>';
  }
  /* 统一的「下一题 / 过关」进度计数封装 */
  function runner(total, onDone, body) {
    var q = 0, right = 0, cur = null;
    return {
      get q() { return q; },
      get right() { return right; },
      get cur() { return cur; },
      setCur: function (c) { cur = c; },
      correct: function () { right += 1; q += 1; },
      done: function () { return q >= total; },
      finish: onDone,
      body: body
    };
  }

  /* 本关不重复抽题：对同一关内已出过的题签名做规避，尽量出新题。
     传 persistKey 时升级为「整次游玩跨关去重」，重复率更低；
     池子极小时自动放行兜底并释放名额，绝不卡死。 */
  var PERSIST = {};
  function bagger(make, sig, persistKey) {
    var seen = persistKey ? (PERSIST[persistKey] || (PERSIST[persistKey] = {})) : {};
    var sigOf = sig || function (q) {
      return (q.prompt || '') + '|' + (q.art || '') + '|' + (q.answer !== undefined ? q.answer : '');
    };
    return function () {
      var fallback = null, tries = 0;
      while (tries < 24) {
        var q = make();
        var s = sigOf(q);
        if (!seen[s]) { seen[s] = 1; return q; }
        if (!fallback) { fallback = { q: q, s: s }; }
        tries += 1;
      }
      /* 池子已抽干：放行兜底题并清空记录，下次还能再出 */
      if (fallback) { delete seen[fallback.s]; return fallback.q; }
      return make();
    };
  }

  /* 问句变体：同一知识点随机换一种问法，降低题干文本重复感 */
  function say(template, vars) {
    return template.replace(/\{(\w+)\}/g, function (_, k) { return vars[k]; });
  }

  P.Lib = {
    shuffle: shuffle, rand: rand, pick: pick, sample: sample, range: range,
    info: info, numOptions: numOptions, buttonGrid: buttonGrid, art: art, bar: bar,
    bagger: bagger, say: say
  };
})(window);
