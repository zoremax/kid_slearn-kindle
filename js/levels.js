/* 统一关卡系统：28 款游戏 × 30 关，全部开放、自由选关、本地记录 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};

  var DEFAULT_STAGES = [
    { name: '启蒙', band: '3—4 岁', goal: '直观感知，从简单开始' },
    { name: '进阶', band: '4—5 岁', goal: '观察比较，逐步增加步骤' },
    { name: '挑战', band: '5—6 岁', goal: '综合运用，尝试独立解决' }
  ];

  function stages(id) {
    var mod = P.Games && P.Games[id];
    return (mod && mod.stages) || DEFAULT_STAGES;
  }

  function stageOf(id, n) {
    var list = stages(id);
    var idx = Math.min(list.length - 1, Math.floor((n - 1) / (P.CONFIG.LEVELS_PER_GAME / list.length)));
    return { index: idx, data: list[idx] };
  }

  function meta(id, n) {
    var s = stageOf(id, n);
    var total = P.CONFIG.LEVELS_PER_GAME;
    return {
      no: n,
      total: total,
      title: s.data.name + ' · 第 ' + n + ' 关',
      band: s.data.band,
      goal: s.data.goal
    };
  }

  function findGame(id) {
    return P.CONFIG.GAMES.filter(function (x) { return x.id === id; })[0];
  }

  function renderSelect(root, id) {
    var S = P.Store, U = P.UI, C = P.CONFIG;
    var game = findGame(id);
    var total = C.LEVELS_PER_GAME;
    var st = stages(id);
    var per = Math.ceil(total / st.length);
    var cleared = S.clearedCount(id);
    var next = Math.min(total, cleared + 1);

    var html = U.header(game.title, '已通关 ' + cleared + '/' + total + ' 关', 'back-home', '首页')
      + '<div class="notice"><b>' + U.esc(game.about) + '</b><br>'
      + '领域：' + U.esc(C.DOMAINS[game.domain] || '综合')
      + ' · 全部 ' + total + ' 关免费开放，可自由选关。<br>'
      + '<span class="muted small">建议从「第 ' + next + ' 关」开始，也可以按孩子兴趣任选。</span></div>';

    st.forEach(function (stage, si) {
      var from = si * per + 1;
      var to = Math.min(total, (si + 1) * per);
      html += '<div class="section"><h2>' + U.esc(stage.name) + ' · ' + U.esc(stage.band) + '</h2>'
        + '<p class="muted small">' + U.esc(stage.goal) + '</p>'
        + '<div class="level-grid">';
      for (var n = from; n <= to; n++) {
        var done = S.isCleared(id, n);
        var cls = 'level-tile' + (done ? ' level-done' : '') + (n === next ? ' level-next' : '');
        html += '<button type="button" class="' + cls + '" data-act="play-level" data-arg="' + id + ':' + n + '">'
          + (done ? '★ ' : '') + n + '</button>';
      }
      html += '</div></div>';
    });

    html += '<div class="row center gap-top">' + U.btn('从第 ' + next + ' 关继续', 'play-level', id + ':' + next, 'pill-dark')
      + U.btn('返回首页', 'back-home', null, '') + '</div>';
    root.innerHTML = html;
  }

  /* 通关面板：记录进度，并提供下一关 / 重玩 / 选关 */
  function finish(api, id, n, message) {
    var U = P.UI, S = P.Store, C = P.CONFIG;
    var total = C.LEVELS_PER_GAME;
    S.clearLevel(id, n);
    S.win(id);
    var m = meta(id, n);
    var next = n < total ? n + 1 : 0;
    var html = '<div class="notice center"><div style="font-size:1.3em;font-weight:700;">★ 第 ' + n + ' 关完成</div>'
      + '<p>' + U.esc(message || ('太棒了！' + m.goal)) + '</p>'
      + '<div class="row center">'
      + (next ? U.btn('下一关 →', 'play-level', id + ':' + next, 'pill-dark') : '')
      + U.btn('再玩一次', 'replay', id + ':' + n, '')
      + U.btn('关卡列表', 'back-levels', id, '')
      + '</div></div>';
    var stage = api.stage();
    stage.innerHTML = html;
    api.say('已通关 ' + S.clearedCount(id) + '/' + total + ' 关');
    api.score(S.clearedCount(id) + '/' + total + ' 关');
  }

  P.Levels = {
    stages: stages,
    meta: meta,
    renderSelect: renderSelect,
    finish: finish
  };
})(window);
