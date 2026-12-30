/* 黑白棋 · 30 关：8×8，夹住翻转变色；下完一整盘即完成 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var N = 8;
  var DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  /* 位置权重：角最贵，角旁的 X 位最危险 */
  var WEIGHT = [
    99, -8, 8, 6, 6, 8, -8, 99,
    -8, -24, -4, -2, -2, -4, -24, -8,
    8, -4, 7, 0, 0, 7, -4, 8,
    6, -2, 0, 3, 3, 0, -2, 6,
    6, -2, 0, 3, 3, 0, -2, 6,
    8, -4, 7, 0, 0, 7, -4, 8,
    -8, -24, -4, -2, -2, -4, -24, -8,
    99, -8, 8, 6, 6, 8, -8, 99
  ];

  function idx(x, y) { return y * N + x; }
  function inB(x, y) { return x >= 0 && x < N && y >= 0 && y < N; }

  /* 落子会翻转的所有棋子位置 */
  function flipsFor(bd, x, y, me) {
    if (bd[idx(x, y)] !== null) { return []; }
    var opp = me === 'B' ? 'W' : 'B', out = [];
    for (var d = 0; d < 8; d++) {
      var line = [], px = x + DIRS[d][0], py = y + DIRS[d][1];
      while (inB(px, py) && bd[idx(px, py)] === opp) {
        line.push(idx(px, py));
        px += DIRS[d][0]; py += DIRS[d][1];
      }
      if (line.length && inB(px, py) && bd[idx(px, py)] === me) { out = out.concat(line); }
    }
    return out;
  }
  function legalMoves(bd, me) {
    var out = [];
    for (var i = 0; i < N * N; i++) {
      if (flipsFor(bd, i % N, Math.floor(i / N), me).length) { out.push(i); }
    }
    return out;
  }
  function apply(bd, s, me) {
    var fs = flipsFor(bd, s % N, Math.floor(s / N), me);
    bd[s] = me;
    fs.forEach(function (k) { bd[k] = me; });
    return fs.length;
  }
  function count(bd, c) {
    var n = 0;
    for (var i = 0; i < N * N; i++) { if (bd[i] === c) { n++; } }
    return n;
  }

  function aiPick(bd, tier) {
    var moves = legalMoves(bd, 'W');
    if (!moves.length) { return -1; }
    var e2e = g.PS_E2E === true;
    if (e2e || tier === 0) { return moves[Math.floor(Math.random() * moves.length)]; }
    if (tier === 1) {
      var best = moves[0], bestN = -1;
      moves.forEach(function (m) {
        var n = flipsFor(bd, m % N, Math.floor(m / N), 'W').length;
        if (n > bestN) { bestN = n; best = m; }
      });
      return best;
    }
    var b2 = moves[0], b2v = -1e9;
    moves.forEach(function (m) {
      var v = WEIGHT[m] + flipsFor(bd, m % N, Math.floor(m / N), 'W').length + Math.random() * 6;
      if (v > b2v) { b2v = v; b2 = m; }
    });
    return b2;
  }

  P.Games.reversi = {
    stages: [
      { name: '翻翻棋入门', band: '3—4 岁', goal: '认识黑白棋，试着夹住白子' },
      { name: '夹夹小能手', band: '4—5 岁', goal: '夹住更多棋子，翻成自己的颜色' },
      { name: '黑白棋大师', band: '5—6 岁', goal: '抢占棋盘四角，下完一整盘' }
    ],
    render: function (root, api, level) {
      var U = P.UI, info = P.Lib.info(level), tier = info.tier;
      var bd = [], over = false, playerPass = false;
      for (var i = 0; i < N * N; i++) { bd.push(null); }
      bd[idx(3, 3)] = 'W'; bd[idx(4, 4)] = 'W';
      bd[idx(3, 4)] = 'B'; bd[idx(4, 3)] = 'B';
      root.innerHTML = api.shell('黑白棋', '夹住对手的子就会翻成你的颜色', '黑 2 · 白 2', level, 'reversi');

      function stone(c) {
        return c === 'B'
          ? '<span style="display:block;width:74%;height:74%;margin:13%;border-radius:50%;background:#1c1c1c;box-shadow:0 2px 3px rgba(0,0,0,.35);"></span>'
          : '<span style="display:block;width:74%;height:74%;margin:13%;border-radius:50%;background:#fbfbfb;border:1px solid #999;box-shadow:0 2px 3px rgba(0,0,0,.3);"></span>';
      }
      function endGame() {
        var b = count(bd, 'B'), w = count(bd, 'W');
        over = true;
        var msg = b > w ? '黑 ' + b + ' : 白 ' + w + '，你赢啦！'
          : (b < w ? '黑 ' + b + ' : 白 ' + w + '，差一点点，下完就是进步！' : '黑 ' + b + ' : 白 ' + w + '，平局！') ;
        api.say(msg);
        draw();
        api.stage().insertAdjacentHTML('beforeend',
          '<div class="gap-top center">' + P.UI.btn(b > w ? '下一关' : '完成本关', 'board-done', null, 'pill-dark') + '</div>');
      }

      function draw() {
        var cellNum = Math.floor(500 / N);
        var cell = cellNum + 'px';
        var moves = over ? [] : legalMoves(bd, 'B');
        var html = '<div class="kb-grid" style="display:grid;grid-template-columns:repeat(' + N + ',' + cell + ');background:#2e7d4f;border:2px solid #1b5e3a;border-radius:8px;overflow:hidden;margin:0 auto;width:' + (N * cellNum) + 'px;max-width:100%;">';
        for (var i = 0; i < N * N; i++) {
          var can = moves.indexOf(i) >= 0;
          html += '<button type="button" data-act="go" data-arg="' + i + '" style="width:' + cell + ';height:' + cell
            + ';background:transparent;border:none;border-top:1px solid rgba(255,255,255,.35);border-left:1px solid rgba(255,255,255,.35);padding:0;cursor:' + (can ? 'pointer' : 'default') + ';'
            + (can ? 'box-shadow:inset 0 0 0 2px rgba(255,230,120,.55);' : '') + '">'
            + (bd[i] ? stone(bd[i]) : (can ? '<span style="display:block;width:30%;height:30%;margin:35%;border-radius:50%;background:rgba(255,230,120,.8);"></span>' : ''))
            + '</button>';
        }
        html += '</div><div class="muted small center gap-top">你执黑●。亮格子可以落子，夹住的对方棋子会翻面。</div>';
        api.stage().innerHTML = html;
        api.score('黑 ' + count(bd, 'B') + ' · 白 ' + count(bd, 'W'));
      }

      function step() {
        /* 处理双方无棋可下 / 轮转，返回是否终局 */
        var pm = legalMoves(bd, 'B'), am = legalMoves(bd, 'W');
        if (!pm.length && !am.length) { endGame(); return true; }
        if (!pm.length) {
          /* 玩家无棋：AI 连走 */
          var guard = 0;
          while (!legalMoves(bd, 'B').length && guard++ < 80) {
            var m = aiPick(bd, tier);
            if (m < 0) { break; }
            apply(bd, m, 'W');
          }
        }
        if (!legalMoves(bd, 'B').length && !legalMoves(bd, 'W').length) { endGame(); return true; }
        if (!legalMoves(bd, 'B').length) { endGame(); return true; }
        return false;
      }

      function playerGo(s) {
        if (over) { return; }
        /* 玩家无棋可走：AI 连走，直到玩家重新有棋或终局 */
        if (!legalMoves(bd, 'B').length) {
          if (!step()) { draw(); }
          return;
        }
        var fs = flipsFor(bd, s % N, Math.floor(s / N), 'B');
        if (!fs.length) { api.say('这个格子夹不住对方的棋子，选亮格子试试。'); return; }
        apply(bd, s, 'B');
        api.say('翻过来 ' + (fs.length + 1) + ' 颗！');
        /* AI 回合：若无棋则轮到玩家 */
        if (legalMoves(bd, 'W').length) {
          var m = aiPick(bd, tier);
          if (m >= 0) { apply(bd, m, 'W'); }
        }
        if (!step()) { draw(); }
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'board-done') {
          var b = count(bd, 'B'), w = count(bd, 'W');
          api.finish('reversi', level, '下完一整盘黑白棋（黑 ' + b + ' : 白 ' + w + '），棋感越来越好！');
          return;
        }
        if (act !== 'go' || over) { return; }
        playerGo(Number(arg));
      });

      draw();
    }
  };
})(window);
