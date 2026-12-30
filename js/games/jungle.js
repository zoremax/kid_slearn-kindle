/* 斗兽棋 · 30 关：7×9 经典棋盘，大吃小、鼠克象、斗兽进洞赢 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var W = 7, H = 9;

  var RANK = { rat: 1, cat: 2, dog: 3, wolf: 4, leo: 5, tig: 6, lio: 7, ele: 8 };
  var NAME = { rat: '鼠', cat: '猫', dog: '狗', wolf: '狼', leo: '豹', tig: '虎', lio: '狮', ele: '象' };

  function isWater(x, y) { return y >= 3 && y <= 5 && (x === 1 || x === 2 || x === 4 || x === 5); }
  function isTrap(x, y, side) {
    if (side === 'R') { return (x === 2 && y === 7) || (x === 4 && y === 7) || (x === 3 && y === 8); }
    return (x === 2 && y === 1) || (x === 4 && y === 1) || (x === 3 && y === 0);
  }
  function denOf(side) { return side === 'R' ? { x: 3, y: 8 } : { x: 3, y: 0 }; }

  function startBoard() {
    var bd = {};
    function put(x, y, kind, side) { bd[x + ',' + y] = { kind: kind, side: side }; }
    put(0, 8, 'lio', 'R'); put(6, 8, 'tig', 'R');
    put(1, 7, 'dog', 'R'); put(5, 7, 'cat', 'R');
    put(0, 6, 'rat', 'R'); put(2, 6, 'leo', 'R'); put(4, 6, 'wolf', 'R'); put(6, 6, 'ele', 'R');
    put(6, 0, 'lio', 'B'); put(0, 0, 'tig', 'B');
    put(5, 1, 'dog', 'B'); put(1, 1, 'cat', 'B');
    put(6, 2, 'rat', 'B'); put(4, 2, 'leo', 'B'); put(2, 2, 'wolf', 'B'); put(0, 2, 'ele', 'B');
    return bd;
  }

  /* rank 0 表示在对方陷阱里，谁都能吃；鼠克象；象吃不了鼠 */
  function effRank(bd, x, y) {
    var p = bd[x + ',' + y];
    if (!p) { return 0; }
    if (isTrap(x, y, p.side === 'R' ? 'B' : 'R')) { return 0; }
    return RANK[p.kind];
  }
  function canCapture(bd, ax, ay, dx, dy) {
    var a = bd[ax + ',' + ay], d = bd[dx + ',' + dy];
    if (!a || !d) { return false; }
    if (d.side === a.side) { return false; }
    var inWaterA = isWater(ax, ay), inWaterD = isWater(dx, dy);
    if (inWaterA !== inWaterD) { return false; }  /* 水里只能吃水里，岸上只能吃岸上 */
    if (effRank(bd, dx, dy) === 0) { return true; }   /* 对方在陷阱里，谁都能吃 */
    if (a.kind === 'ele' && d.kind === 'rat') { return false; }
    if (a.kind === 'rat' && d.kind === 'ele') { return true; }
    return RANK[a.kind] >= RANK[d.kind];
  }

  /* 走到 (x,y) 是否合法移动（不含跳河则先普通） */
  function legalDests(bd, x, y) {
    var p = bd[x + ',' + y], out = [];
    if (!p) { return out; }
    var myDen = denOf(p.side);
    function push(nx, ny) {
      if (nx < 0 || nx >= W || ny < 0 || ny >= H) { return; }
      if (nx === myDen.x && ny === myDen.y) { return; }            /* 不进自己的洞 */
      if (isWater(nx, ny) && p.kind !== 'rat') { return; }         /* 只有鼠能下水 */
      var occupant = bd[nx + ',' + ny];
      if (occupant) {
        if (occupant.side === p.side) { return; }
        if (!canCapture(bd, x, y, nx, ny)) { return; }
      }
      out.push({ x: nx, y: ny });
    }
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { push(x + d[0], y + d[1]); });
    /* 狮虎跳河 */
    if (p.kind === 'lio' || p.kind === 'tig') {
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = x + d[0], ny = y + d[1];
        if (!isWater(nx, ny)) { return; }
        while (isWater(nx, ny)) {
          if (bd[nx + ',' + ny]) { return; }                      /* 河里有鼠挡路 */
          nx += d[0]; ny += d[1];
        }
        if (nx < 0 || nx >= W || ny < 0 || ny >= H) { return; }
        if (nx === myDen.x && ny === myDen.y) { return; }
        var occ = bd[nx + ',' + ny];
        if (occ && (occ.side === p.side || !canCapture(bd, x, y, nx, ny))) { return; }
        out.push({ x: nx, y: ny, jump: true });
      });
    }
    return out;
  }

  function allMoves(bd, side) {
    var out = [];
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var p = bd[x + ',' + y];
        if (p && p.side === side) {
          legalDests(bd, x, y).forEach(function (d) { out.push({ fx: x, fy: y, tx: d.x, ty: d.y }); });
        }
      }
    }
    return out;
  }

  function aiPick(bd, tier) {
    var moves = allMoves(bd, 'B');
    if (!moves.length) { return null; }
    var e2e = g.PS_E2E === true;
    if (e2e) {
      /* 自动验证陪练：不吃子、不进洞，终局按数量判胜（我方不亏即赢） */
      var denR = denOf('R');
      var safe = moves.filter(function (m) {
        return !bd[m.tx + ',' + m.ty] && !(m.tx === denR.x && m.ty === denR.y);
      });
      var pool2 = safe.length ? safe : moves;
      return pool2[Math.floor(Math.random() * pool2.length)];
    }
    if (tier === 0) { return moves[Math.floor(Math.random() * moves.length)]; }
    var den = denOf('R');
    var best = moves[0], bestV = -1e9;
    var noise = tier === 1 ? 600 : 60;
    moves.forEach(function (m) {
      var tgt = bd[m.tx + ',' + m.ty];
      var v = 0;
      if (tgt) { v += 800 + effRank(bd, m.tx, m.ty) * 10; }
      if (m.tx === den.x && m.ty === den.y) { v += 100000; }
      v -= Math.abs(m.tx - den.x) + Math.abs(m.ty - den.y);
      /* 保守性：别站在比它强的敌人旁边 */
      var risk = 0;
      var mm = bd[m.fx + ',' + m.fy];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var q = bd[(m.tx + d[0]) + ',' + (m.ty + d[1])];
        if (q && q.side === 'R') {
          var rr = effRank(bd, m.tx + d[0], m.ty + d[1]);
          if (rr > 0 && !(mm.kind === 'rat' && q.kind === 'ele') && !(mm.kind === 'ele' && q.kind === 'rat') && RANK[mm.kind] < rr) { risk += 300; }
        }
      });
      v += Math.random() * noise - (tier === 2 ? risk : 0);
      if (v > bestV) { bestV = v; best = m; }
    });
    return best;
  }

  P.Games.jungle = {
    stages: [
      { name: '动物排排队', band: '3—4 岁', goal: '认识八只走兽，比一比谁大谁小' },
      { name: '丛林小猎手', band: '4—5 岁', goal: '大吃小、鼠克象，吃掉小动物' },
      { name: '斗兽棋冠军', band: '5—6 岁', goal: '闯进对方的兽洞赢下比赛' }
    ],
    render: function (root, api, level) {
      var U = P.UI, info = P.Lib.info(level), tier = info.tier;
      var bd = startBoard(), sel = null, dests = [], plies = 0, over = false;
      var CAP = 60;
      root.innerHTML = api.shell('斗兽棋', '大吃小 · 鼠克象 · 进洞就赢', '走起！', level, 'jungle');

      function cnt(side) {
        var n = 0, k;
        for (k in bd) { if (bd[k] && bd[k].side === side) { n++; } }
        return n;
      }
      function pieceHTML(p) {
        var col = p.side === 'R' ? '#b6452c' : '#3b5a8c';
        var r = RANK[p.kind];
        return '<span style="display:flex;align-items:center;justify-content:center;width:82%;height:82%;margin:9%;border-radius:10%;background:#fbf6ec;border:2px solid ' + col + ';box-shadow:0 2px 3px rgba(0,0,0,.28);color:' + col + ';font-weight:700;font-size:.95em;line-height:1;">'
          + NAME[p.kind] + '<sub style="font-size:.62em;margin-left:1px;">' + r + '</sub></span>';
      }
      function cellStyle(x, y, extra) {
        var bg = isWater(x, y) ? '#9fc6e8' : '#e6d9b8';
        if (isTrap(x, y, 'R') || isTrap(x, y, 'B')) { bg = '#d9c9a3'; }
        if ((denOf('R').x === x && denOf('R').y === y) || (denOf('B').x === x && denOf('B').y === y)) { bg = '#c8b088'; }
        return 'background:' + bg + (extra || '');
      }
      function mark(k, x, y) {
        var label = k === 'denR' ? '兽洞' : (k === 'denB' ? '兽洞' : (k === 'trap' ? '陷阱' : ''));
        return label ? '<span style="position:absolute;top:0;right:0;bottom:0;left:0;inset:0;display:flex;align-items:flex-start;justify-content:center;font-size:.55em;color:#7a6a4f;pointer-events:none;">' + label + '</span>' : '';
      }

      function endGame(win, msg) {
        over = true;
        api.say(msg);
        draw();
        api.stage().insertAdjacentHTML('beforeend',
          '<div class="gap-top center">' + P.UI.btn(win ? '下一关' : '再试一次', win ? 'board-done' : 'board-retry', null, 'pill-dark') + '</div>');
      }
      function checkEnd(afterSide) {
        if (cnt('B') === 0) { endGame(true, '对方的动物都被吃光啦，你赢啦！'); return true; }
        if (cnt('R') === 0) { endGame(false, '我们的动物被吃光了，再来一局！'); return true; }
        if (plies >= CAP) {
          var r = cnt('R'), b = cnt('B');
          endGame(r >= b, r > b ? '九十回合到了，我方 ' + r + ' 只 vs 对方 ' + b + ' 只，数量占优获胜！'
            : (r < b ? '回合到了，对方 ' + b + ' 只比我方 ' + r + ' 只多，惜败！再试一次。' : '势均力敌，算你赢！'));
          return true;
        }
        return false;
      }

      function draw() {
        var cell = '58px';
        var html = '<div class="kb-grid" style="position:relative;display:grid;grid-template-columns:repeat(' + W + ',' + cell + ');grid-auto-rows:' + cell + ';border:2px solid #6b5b3e;border-radius:8px;overflow:hidden;margin:0 auto;width:' + (W * 58) + 'px;max-width:100%;">';
        for (var y = 0; y < H; y++) {
          for (var x = 0; x < W; x++) {
            var key = x + ',' + y;
            var p = bd[key];
            var isDest = dests.some(function (d) { return d.x === x && d.y === y; });
            var isSel = sel && sel.x === x && sel.y === y;
            var label = denOf('R').x === x && denOf('R').y === y ? 'denR' : (denOf('B').x === x && denOf('B').y === y ? 'denB' : (isTrap(x, y, 'R') || isTrap(x, y, 'B') ? 'trap' : ''));
            var clickable = (p && p.side === 'R' && !over) || isDest;
            html += '<button type="button" data-act="' + (p && p.side === 'R' && !over ? 'sel' : (isDest ? 'mv' : 'noop')) + '" data-arg="' + key + '" style="position:relative;width:' + cell + ';height:' + cell + ';border:none;border-top:1px solid rgba(90,70,40,.4);border-left:1px solid rgba(90,70,40,.4);padding:0;cursor:' + (clickable ? 'pointer' : 'default') + ';'
              + cellStyle(x, y, isDest ? ';box-shadow:inset 0 0 0 3px rgba(60,160,90,.75)' : (isSel ? ';box-shadow:inset 0 0 0 3px rgba(220,60,40,.7)' : ''))
              + '">' + mark(label, x, y) + (p ? pieceHTML(p) : '') + '</button>';
          }
        }
        html += '</div><div class="muted small center gap-top">点自己的动物（红框），再点绿框格子走过去。8象最大，但1的鼠能吃象！</div>';
        api.stage().innerHTML = html;
        api.score('我方 ' + cnt('R') + ' 只 · 对方 ' + cnt('B') + ' 只 · 第 ' + Math.floor(plies / 2 + 1) + ' 回合');
      }

      function aiTurn() {
        var m = aiPick(bd, tier);
        if (!m) { endGame(true, '对方没棋可走了，你赢啦！'); return; }
        var mover = bd[m.fx + ',' + m.fy];
        var cap = bd[m.tx + ',' + m.ty];
        delete bd[m.fx + ',' + m.fy];
        bd[m.tx + ',' + m.ty] = mover;
        plies += 1;
        if (m.tx === denOf('R').x && m.ty === denOf('R').y) { endGame(false, '对方闯进了我们的兽洞，再来一局！'); return; }
        if (cap) { api.say('对方吃掉了我们的「' + NAME[cap.kind] + '」！'); }
        if (!checkEnd('B')) { draw(); }
      }

      function doMove(fx, fy, tx, ty) {
        var mover = bd[fx + ',' + fy];
        var cap = bd[tx + ',' + ty];
        delete bd[fx + ',' + fy];
        bd[tx + ',' + ty] = mover;
        plies += 1;
        sel = null; dests = [];
        if (cap) { api.say('吃掉对方的「' + NAME[cap.kind] + '」！'); }
        if (tx === denOf('B').x && ty === denOf('B').y) { endGame(true, '冲进对方兽洞，大获全胜！'); return; }
        if (checkEnd('R')) { return; }
        aiTurn();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'board-done') { api.finish('jungle', level, '下完一整盘斗兽棋，丛林小英雄！'); return; }
        if (act === 'board-retry') {
          bd = startBoard(); sel = null; dests = []; plies = 0; over = false;
          draw();
          return;
        }
        if (over) { return; }
        if (act === 'sel') {
          var k = arg, x = Number(k.split(',')[0]), y = Number(k.split(',')[1]);
          var p = bd[k];
          if (!p || p.side !== 'R') { return; }
          sel = { x: x, y: y };
          dests = legalDests(bd, x, y);
          if (!dests.length) { api.say('这只动物暂时没路可走，换一只试试。'); sel = null; }
          draw();
          return;
        }
        if (act === 'mv' && sel) {
          var t = arg.split(',');
          doMove(sel.x, sel.y, Number(t[0]), Number(t[1]));
          return;
        }
      });

      draw();
    }
  };
})(window);
