/* 页面路由与调度：无账号、无激活码、无试用计时，480 关全部开放 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  var C = P.CONFIG, S = P.Store, U = P.UI, A = P.Art, L = P.Levels;
  var root = document.getElementById('app');
  var state = { view: 'lobby', tab: 0, game: null, level: 1, theme: '' };

  function dayNumber() {
    return Math.floor((Date.now() + 8 * 3600000) / 86400000);
  }
  function pick(arr) {
    var n = dayNumber();
    return arr[((n % arr.length) + arr.length) % arr.length];
  }
  function findGame(id) {
    for (var i = 0; i < C.GAMES.length; i++) {
      if (C.GAMES[i].id === id) { return C.GAMES[i]; }
    }
    return null;
  }

  /* 游戏通用外壳：带关卡号与教育目标 */
  var gameApi = {
    shell: function (title, sub, score, level, gameId) {
      var meta = level ? L.meta(gameId, level) : null;
      return '<div class="game-head">'
        + U.btn('‹ 关卡', 'back-levels', gameId, 'pill-sm')
        + '<span class="game-title">' + U.esc(title) + (level ? ' · 第' + level + '关' : '') + '</span>'
        + '<span class="game-score" id="game-score">' + U.esc(score || '0') + '</span>'
        + '</div>'
        + '<p class="muted center">' + U.esc(meta ? (meta.title + ' · ' + meta.goal) : (sub || '')) + '</p>'
        + '<div id="stage" class="stage"></div>'
        + '<div id="game-msg" class="result-msg center gap-top"></div>';
    },
    say: function (text) {
      var el = document.getElementById('game-msg');
      if (el) { el.textContent = text || ''; }
    },
    score: function (text) {
      var el = document.getElementById('game-score');
      if (el) { el.textContent = String(text); }
    },
    win: function (id) { S.win(id); },
    stage: function () { return document.getElementById('stage'); },
    finish: function (id, n, msg) { L.finish(gameApi, id, n, msg); }
  };
  P.GameUI = gameApi;

  function dailyCard() {
    if (!C.SHOW_DAILY_CARD) { return ''; }
    var rec = findGame(pick(C.ROTATION));
    var nextLv = Math.min(C.LEVELS_PER_GAME, S.clearedCount(rec.id) + 1);
    return '<div class="daily">'
      + '<div class="daily-tag">今日一页 · Page of the Day</div>'
      + '<div class="daily-quote">' + U.esc(pick(C.DAILY_QUOTES)) + '</div>'
      + '<div class="daily-challenge">今日挑战：' + U.esc(pick(C.CHALLENGES)) + '</div>'
      + '<div class="row">' + U.btn('今日推荐 · ' + rec.title + ' 第' + nextLv + '关', 'play-level', rec.id + ':' + nextLv, 'pill-dark pill-sm')
      + U.btn('全部游戏', 'go-all', null, 'pill-sm') + '</div>'
      + '</div>';
  }

  function tabsHtml() {
    var out = '<div class="tabs tabs-' + C.TABS.length + '">';
    for (var i = 0; i < C.TABS.length; i++) {
      out += '<button type="button" class="tab' + (state.tab === i ? ' tab-on' : '') + '" data-act="tab" data-arg="' + i + '">'
        + U.esc(C.TABS[i]) + '</button>';
    }
    return out + '</div>';
  }

  function themeChips() {
    var out = '<div class="chips">'
      + '<button type="button" class="chip' + (state.theme === '' ? ' chip-on' : '') + '" data-act="theme" data-arg="">全部 ' + C.GAMES.length + '</button>';
    Object.keys(C.THEMES).forEach(function (k) {
      var list = C.GAMES.filter(function (x) { return x.theme === k; });
      out += '<button type="button" class="chip' + (state.theme === k ? ' chip-on' : '') + '" data-act="theme" data-arg="' + k + '">'
        + U.esc(C.THEMES[k]) + ' ' + list.length + '</button>';
    });
    return out + '</div>';
  }

  function gamesHtml(list) {
    var out = '<div class="lobby">';
    list.forEach(function (game) {
      var done = S.clearedCount(game.id);
      var total = C.LEVELS_PER_GAME;
      var pct = Math.round(done / total * 100);
      var themeTag = game.theme ? '<span class="badge badge-theme">' + U.esc(C.THEMES[game.theme] || '') + '</span>' : '';
      out += '<div class="card" data-act="levels" data-arg="' + game.id + '">'
        + '<div class="card-art">' + A.get(game.icon) + '</div>'
        + '<div class="card-title">' + U.esc(game.title) + '</div>'
        + '<div class="card-en">' + U.esc(game.en) + '</div>'
        + '<div class="card-about">' + U.esc(game.about) + '</div>'
        + '<div class="row center" style="gap:4px;">' + themeTag
        + '<span class="badge">' + U.esc(C.DOMAINS[game.domain]) + ' · ' + done + '/' + total + ' 关</span></div>'
        + '<div class="meter" style="margin-top:4px;"><div class="meter-fill" style="width:' + pct + '%"></div></div>'
        + '</div>';
    });
    return out + '</div>';
  }

  function lobby() {
    state.view = 'lobby';
    var list = C.GAMES.filter(function (game) { return game.tab === state.tab; });
    root.innerHTML = U.header(C.SITE_NAME, C.SLOGAN, C.SHOW_PARENT_PAGE ? 'go-parent' : null, '家长')
      + dailyCard()
      + tabsHtml()
      + gamesHtml(list)
      + '<div class="section row center gap-top">'
      + U.btn('全部游戏 · ' + C.GAMES.length + ' 款 / ' + (C.GAMES.length * C.LEVELS_PER_GAME) + ' 关', 'go-all', null, 'pill-dark')
      + U.btn('家长与设置', 'go-parent', null, '')
      + '</div>'
      + '<p class="muted small center gap-top">进度保存在本机浏览器 · 无需联网 · 无激活码 · 全部关卡开放</p>';
  }

  function allGames() {
    state.view = 'all';
    var list = state.theme ? C.GAMES.filter(function (x) { return x.theme === state.theme; }) : C.GAMES;
    root.innerHTML = U.header('全部游戏', C.GAMES.length + ' 款 · ' + (C.GAMES.length * C.LEVELS_PER_GAME) + ' 关', 'back-home', '首页')
      + '<div class="notice">参考《3—6岁儿童学习与发展指南》五大领域与蒙台梭利（Montessori）教具设计，覆盖恐龙、工程车、动物、科学、蒙氏等主题。没有试用倒计时、没有激活码、没有付费墙，每款游戏的 30 关全部开放。</div>'
      + themeChips()
      + gamesHtml(list);
  }

  function parent() {
    state.view = 'parent';
    var week = S.last7();
    var max = 1;
    week.forEach(function (d) { if (d.count > max) { max = d.count; } });
    var weekHtml = '<div class="week">';
    week.forEach(function (d) {
      weekHtml += '<div class="week-cell' + (d.count ? ' week-cell-on' : '') + '">'
        + d.label + '<br>' + d.count + '</div>';
    });
    weekHtml += '</div>';

    var domainHtml = '';
    Object.keys(C.DOMAINS).forEach(function (key) {
      var list = C.GAMES.filter(function (x) { return x.domain === key; });
      var done = 0;
      list.forEach(function (x) { done += S.clearedCount(x.id); });
      var total = list.length * C.LEVELS_PER_GAME;
      domainHtml += '<div class="row" style="justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line-soft);">'
        + '<span>' + C.DOMAINS[key] + '（' + list.length + ' 款）</span>'
        + '<b>' + done + ' / ' + total + ' 关</b></div>';
    });

    function themeHtml() {
      var out = '';
      Object.keys(C.THEMES).forEach(function (key) {
        var list = C.GAMES.filter(function (x) { return x.theme === key; });
        var done = 0;
        list.forEach(function (x) { done += S.clearedCount(x.id); });
        out += '<div class="row" style="justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line-soft);">'
          + '<span>' + C.THEMES[key] + '（' + list.length + ' 款）</span>'
          + '<b>' + done + ' / ' + (list.length * C.LEVELS_PER_GAME) + ' 关</b></div>';
      });
      return out;
    }

    var eink = S.setting('eink');
    var big = S.setting('bigText');

    root.innerHTML = U.header('爸爸妈妈看这里', 'For Parents', 'back-home', '返回')
      + '<div class="stats">'
      + '<div class="stat"><div class="stat-num">' + S.totalCleared() + '</div><div class="stat-label">通关总数</div></div>'
      + '<div class="stat"><div class="stat-num">' + S.totalPlays() + '</div><div class="stat-label">累计游玩</div></div>'
      + '<div class="stat"><div class="stat-num">' + S.all().collected.length + '</div><div class="stat-label">收集图鉴</div></div>'
      + '</div>'
      + '<div class="section"><h2>最近 7 天活跃</h2>' + weekHtml + '</div>'
      + '<div class="section"><h2>五大领域进度</h2>' + domainHtml + '</div>'
      + '<div class="section"><h2>主题游戏进度</h2>' + themeHtml() + '</div>'
      + '<div class="section"><h2>显示设置</h2>'
      + '<div class="row">'
      + U.btn('墨水屏模式：' + (eink ? '开' : '关'), 'set-eink', null, eink ? 'pill-dark' : '')
      + U.btn('清晰大字：' + (big ? '开' : '关'), 'set-big', null, big ? 'pill-dark' : '')
      + '</div>'
      + '<p class="muted small">墨水屏模式提高对比度并减少灰阶；清晰大字放大全局字号。</p></div>'
      + '<div class="section"><h2>关于本站</h2>'
      + '<p class="muted small">原创亲子游戏学习示例，依据《3—6岁儿童学习与发展指南》五大领域与蒙台梭利教具设计：'
      + C.GAMES.length + ' 款游戏、每款 ' + C.LEVELS_PER_GAME + ' 关、共 ' + (C.GAMES.length * C.LEVELS_PER_GAME)
      + ' 关。纯静态 HTML/CSS/JS，数据只存在浏览器 localStorage，不上传、不联网、无激活码或付费限制。</p>'
      + '<p class="muted small">关卡按 3—4 岁、4—5 岁、5—6 岁渐进，但不设年龄门槛，可自由跳关；不横向比较、不做超前训练。</p>'
      + U.btn('清空本机记录', 'ask-reset', null, '') + '</div>';
  }

  function openGame(id, level) {
    var mod = P.Games && P.Games[id];
    if (!mod) { return; }
    var lv = Math.max(1, Math.min(C.LEVELS_PER_GAME, Number(level) || 1));
    state.view = 'game';
    state.game = id;
    state.level = lv;
    S.play(id);
    root.innerHTML = '';
    mod.render(root, gameApi, lv);
  }

  function modal(text) {
    var wrap = document.createElement('div');
    wrap.className = 'modal-mask';
    wrap.innerHTML = '<div class="modal-box"><p>' + U.esc(text) + '</p>'
      + '<div class="row center">'
      + U.btn('取消', 'close-modal', null, '')
      + U.btn('确认清空', 'do-reset', null, 'pill-dark')
      + '</div></div>';
    wrap.setAttribute('data-act', 'modal-mask');
    root.appendChild(wrap);
  }
  function closeModal() {
    var m = document.querySelector('.modal-mask');
    if (m && m.parentNode) { m.parentNode.removeChild(m); }
  }

  U.bind(root, function (act, arg) {
    if (act === 'tab') { state.tab = Number(arg) || 0; lobby(); return; }
    if (act === 'levels') { state.view = 'levels'; L.renderSelect(root, arg); return; }
    if (act === 'play-level' || act === 'replay') {
      var parts = String(arg).split(':');
      openGame(parts[0], Number(parts[1]));
      return;
    }
    if (act === 'back-levels') { state.view = 'levels'; L.renderSelect(root, arg || state.game); return; }
    if (act === 'back' || act === 'back-home') { lobby(); return; }
    if (act === 'go-parent') { parent(); return; }
    if (act === 'go-all') { allGames(); return; }
    if (act === 'theme') { state.theme = arg || ''; allGames(); return; }
    if (act === 'set-eink') { S.setting('eink', !S.setting('eink')); U.applySettings(); parent(); return; }
    if (act === 'set-big') { S.setting('bigText', !S.setting('bigText')); U.applySettings(); parent(); return; }
    if (act === 'ask-reset') { modal('确定清空全部本机记录？此操作不可恢复。'); return; }
    if (act === 'close-modal') { closeModal(); return; }
    if (act === 'do-reset') { S.reset(); U.applySettings(); closeModal(); lobby(); return; }
    if (act === 'star') {
      if (S.isStarred(arg)) { S.unstar(arg); } else { S.star(arg); }
      lobby();
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('modal-mask')) { closeModal(); }
  });

  S.load();
  U.applySettings();
  lobby();
})(window);
