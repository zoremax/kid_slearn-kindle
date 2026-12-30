/* 五子棋 · 30 关：9×9 小棋盘，对手随关卡变聪明；下完一整盘即完成 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var N = 9;
  var DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];

  function idx(x, y) { return y * N + x; }
  function inB(x, y) { return x >= 0 && x < N && y >= 0 && y < N; }

  function winAt(bd, x, y, c) {
    for (var d = 0; d < 4; d++) {
      var n = 1, dx = DIRS[d][0], dy = DIRS[d][1], i;
      for (i = 1; i < 5; i++) { if (inB(x + dx * i, y + dy * i) && bd[idx(x + dx * i, y + dy * i)] === c) { n++; } else { break; } }
      for (i = 1; i < 5; i++) { if (inB(x - dx * i, y - dy * i) && bd[idx(x - dx * i, y - dy * i)] === c) { n++; } else { break; } }
      if (n >= 5) { return true; }
    }
    return false;
  }

  /* 空位对 color 的进攻价值：四方向连子潜力之和 */
  function dirScore(cnt, open) {
    if (cnt >= 5) { return 10000000; }
    if (cnt === 4) { return open >= 2 ? 300000 : (open === 1 ? 20000 : 0); }
    if (cnt === 3) { return open >= 2 ? 8000 : (open === 1 ? 600 : 0); }
    if (cnt === 2) { return open >= 2 ? 300 : (open === 1 ? 60 : 0); }
    return open >= 2 ? 12 : 4;
  }
  function cellScore(bd, x, y, c) {
    var total = 0;
    for (var d = 0; d < 4; d++) {
      var dx = DIRS[d][0], dy = DIRS[d][1], cnt = 1, open = 0, i;
      for (i = 1; i < 5; i++) {
        var px = x + dx * i, py = y + dy * i;
        if (!inB(px, py)) { break; }
        var v = bd[idx(px, py)];
        if (v === c) { cnt++; } else { if (v === null) { open++; } break; }
      }
      for (i = 1; i < 5; i++) {
        var qx = x - dx * i, qy = y - dy * i;
        if (!inB(qx, qy)) { break; }
        var w = bd[idx(qx, qy)];
        if (w === c) { cnt++; } else { if (w === null) { open++; } break; }
      }
      total += dirScore(cnt, open);
    }
    return total;
  }

  function aiMove(bd, tier) {
    var empty = [], i;
    for (i = 0; i < N * N; i++) { if (bd[i] === null) { empty.push(i); } }
    if (!empty.length) { return -1; }
    var e2e = g.PS_E2E === true;
    if (e2e || tier === 0) {
      /* E2E / 启蒙：随机落子，但顺手赢棋也可不取，保证能玩到终局 */
      return empty[Math.floor(Math.random() * empty.length)];
    }
    var best = -1, bestV = -1;
    var noise = tier === 1 ? 40000 : 3000;
    for (i = 0; i < empty.length; i++) {
      var s = empty[i], x = s % N, y = Math.floor(s / N);
      var v = cellScore(bd, x, y, 'W') * 1.15 + cellScore(bd, x, y, 'B') + Math.random() * noise;
      if (v > bestV) { bestV = v; best = s; }
    }
    return best;
  }

  P.Games.gomoku = {
    stages: [
      { name: '棋子小新星', band: '3—4 岁', goal: '认识棋盘和黑白棋子，轮流落子' },
      { name: '连线小高手', band: '4—5 岁', goal: '把五颗子连成一条线' },
      { name: '五子棋冠军', band: '5—6 岁', goal: '一边进攻一边防守，赢下对手' }
    ],
    render: function (root, api, level) {
      var U = P.UI, info = P.Lib.info(level), tier = info.tier;
      var bd = [], turn = 0, over = false, sel = null;
      for (var i = 0; i < N * N; i++) { bd.push(null); }
      root.innerHTML = api.shell('五子棋', '和棋盘爷爷对弈 · 五子连珠获胜', '第 1 手', level, 'gomoku');

      function finishMsg(msg) {
        api.finish('gomoku', level, msg);
      }
      function endWin() {
        over = true;
        api.say('太棒了，五子连珠，你赢啦！');
        api.stage().insertAdjacentHTML('beforeend',
          '<div class="gap-top center">' + P.UI.btn('下一关', 'board-done', null, 'pill-dark') + '</div>');
      }
      function endLose() {
        over = true;
        api.say('对手连成了五子，别灰心，再来一局！');
        api.stage().insertAdjacentHTML('beforeend',
          '<div class="gap-top center">' + P.UI.btn('再试一次', 'board-retry', null, 'pill-dark') + '</div>');
      }
      function endDraw() {
        over = true;
        api.say('棋盘下满啦，平局也是好棋手！');
        api.stage().insertAdjacentHTML('beforeend',
          '<div class="gap-top center">' + P.UI.btn('完成本关', 'board-done', null, 'pill-dark') + '</div>');
      }

      function stone(c) {
        return c === 'B'
          ? '<span style="display:block;width:78%;height:78%;margin:11%;border-radius:50%;background:#1c1c1c;box-shadow:0 2px 3px rgba(0,0,0,.35), inset -2px -3px 4px rgba(255,255,255,.18);"></span>'
          : '<span style="display:block;width:78%;height:78%;margin:11%;border-radius:50%;background:#fbfbfb;box-shadow:0 2px 3px rgba(0,0,0,.3), inset -2px -3px 4px rgba(0,0,0,.12);border:1px solid #999;"></span>';
      }

      function draw() {
        var cellNum = Math.floor(470 / N);
        var cell = cellNum + 'px';
        var html = '<div class="kb-grid" style="display:grid;grid-template-columns:repeat(' + N + ',' + cell + ');gap:0;background:#e9dfc8;border:2px solid #555;border-radius:8px;overflow:hidden;margin:0 auto;width:' + (N * cellNum) + 'px;max-width:100%;">';
        for (var i = 0; i < N * N; i++) {
          var x = i % N, y = Math.floor(i / N);
          var gridLine = (x === 0 ? '' : '') ;
          html += '<button type="button" data-act="go" data-arg="' + i + '" style="width:' + cell + ';height:' + cell
            + ';background:' + (sel === i ? 'rgba(220,60,40,.25)' : 'transparent') + ';border:none;border-top:' + (y === 0 ? '0' : '1px solid #6b6b6b') + ';border-left:' + (x === 0 ? '0' : '1px solid #6b6b6b') + ';padding:0;cursor:pointer;'
            + '">' + (bd[i] ? stone(bd[i]) : '') + '</button>';
        }
        html += '</div><div class="muted small center gap-top">你执黑●，先走。五颗子连成一条线就赢！</div>';
        var stage = api.stage();
        stage.innerHTML = html;
        api.score('第 ' + (turn + 1) + ' 手');
        if (over) {
          if (over === 'lose') { endLose(); } else if (over === 'draw') { endDraw(); } else { endWin(); }
        }
      }

      function tryEnd(x, y, c) {
        if (winAt(bd, x, y, c)) {
          over = c === 'B' ? 'win' : 'lose';
          return true;
        }
        var full = true;
        for (var k = 0; k < N * N; k++) { if (bd[k] === null) { full = false; break; } }
        if (full) { over = 'draw'; return true; }
        return false;
      }

      function playerGo(s) {
        if (bd[s] !== null || over) { return; }
        var x = s % N, y = Math.floor(s / N);
        bd[s] = 'B';
        if (tryEnd(x, y, 'B')) { draw(); return; }
        var m = aiMove(bd, tier);
        if (m >= 0) {
          bd[m] = 'W';
          if (tryEnd(m % N, Math.floor(m / N), 'W')) { draw(); return; }
        } else {
          over = 'draw';
        }
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'board-done') { finishMsg('下完了一整盘五子棋，你是小小棋手！'); return; }
        if (act === 'board-retry') {
          for (var k = 0; k < N * N; k++) { bd[k] = null; }
          turn = 0; over = false; sel = null;
          draw();
          return;
        }
        if (act !== 'go' || over) { return; }
        playerGo(Number(arg));
      });

      draw();
    }
  };
})(window);
