/* 本地存档：只保存在当前浏览器，无账号、无服务器、无授权校验 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};

  function fmt(d) {
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function today() { return fmt(new Date()); }
  function dayIndex(offset) {
    var d = new Date();
    d.setDate(d.getDate() + offset);
    return fmt(d);
  }

  function blank() {
    return {
      plays: {},
      wins: {},
      cleared: {},          // { gameId: [1, 2, 3, ...] }
      collected: [],
      stars: [],
      days: {},
      taskDone: {},
      settings: {
        eink: P.CONFIG.EINK_DEFAULT,
        bigText: P.CONFIG.BIG_TEXT_DEFAULT
      }
    };
  }

  var data = blank();

  /* 不依赖 Object.assign（Kindle 老浏览器无 ES6） */
  function merge(target, src) {
    if (!src || typeof src !== 'object') { return target; }
    for (var k in src) {
      if (Object.prototype.hasOwnProperty.call(src, k)) { target[k] = src[k]; }
    }
    return target;
  }

  function load() {
    try {
      var raw = localStorage.getItem(P.CONFIG.STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          data = merge(blank(), parsed);
          data.settings = merge(blank().settings, parsed.settings || {});
          data.cleared = data.cleared || {};
        }
      }
    } catch (e) { /* 无痕或禁用存储时退回内存存档 */ }
    return data;
  }

  function save() {
    try { localStorage.setItem(P.CONFIG.STORAGE_KEY, JSON.stringify(data)); }
    catch (e) { /* 忽略写入失败 */ }
  }

  function bump(obj, key) {
    obj[key] = (obj[key] || 0) + 1;
    data.days[today()] = (data.days[today()] || 0) + 1;
    save();
  }

  function uniqueAdd(arr, key) {
    if (arr.indexOf(key) === -1) { arr.push(key); save(); return true; }
    return false;
  }

  P.Store = {
    today: today,
    load: load,
    save: save,
    all: function () { return data; },
    play: function (id) { bump(data.plays, id); },
    win: function (id) { bump(data.wins, id); },
    collect: function (key) { return uniqueAdd(data.collected, key); },
    star: function (id) { return uniqueAdd(data.stars, id); },
    unstar: function (id) {
      var i = data.stars.indexOf(id);
      if (i >= 0) { data.stars.splice(i, 1); save(); }
    },
    isStarred: function (id) { return data.stars.indexOf(id) >= 0; },
    setting: function (k, v) {
      if (v === undefined) { return data.settings[k]; }
      data.settings[k] = v;
      save();
      return v;
    },
    taskDone: function (id, date) {
      var d = date || today();
      if (!data.taskDone[d]) { data.taskDone[d] = []; }
      return uniqueAdd(data.taskDone[d], id);
    },
    isTaskDone: function (id) {
      return (data.taskDone[today()] || []).indexOf(id) >= 0;
    },
    /* 关卡通关记录 */
    clearLevel: function (id, level) {
      if (!data.cleared[id]) { data.cleared[id] = []; }
      if (data.cleared[id].indexOf(level) === -1) {
        data.cleared[id].push(level);
        data.cleared[id].sort(function (a, b) { return a - b; });
        save();
      }
    },
    isCleared: function (id, level) {
      return (data.cleared[id] || []).indexOf(level) >= 0;
    },
    clearedCount: function (id) {
      return (data.cleared[id] || []).length;
    },
    totalCleared: function () {
      var n = 0;
      Object.keys(data.cleared).forEach(function (k) { n += data.cleared[k].length; });
      return n;
    },
    totalPlays: function () {
      var n = 0;
      Object.keys(data.plays).forEach(function (k) { n += data.plays[k]; });
      return n;
    },
    totalWins: function () {
      var n = 0;
      Object.keys(data.wins).forEach(function (k) { n += data.wins[k]; });
      return n;
    },
    last7: function () {
      var out = [];
      for (var i = -6; i <= 0; i++) {
        var key = dayIndex(i);
        out.push({ date: key, count: data.days[key] || 0, label: key.slice(8) });
      }
      return out;
    },
    reset: function () {
      data = blank();
      save();
    }
  };
})(window);
