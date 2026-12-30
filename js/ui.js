/* 通用界面组件与事件委托 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function btn(label, act, arg, cls) {
    return '<button type="button" data-act="' + esc(act) + '"'
      + (arg !== undefined && arg !== null ? ' data-arg="' + esc(arg) + '"' : '')
      + (cls ? ' class="' + cls + '"' : '') + '>' + esc(label) + '</button>';
  }

  function header(title, sub, rightAct, rightLabel) {
    return '<div class="head"><div class="head-left">'
      + '<span class="head-title">' + esc(title) + '</span>'
      + (sub ? '<span class="head-sub">' + esc(sub) + '</span>' : '')
      + '</div>'
      + (rightAct ? btn(rightLabel || '返回', rightAct, null, 'pill-sm') : '')
      + '</div>';
  }

  function applySettings() {
    var S = P.Store;
    document.body.classList.toggle('eink', !!S.setting('eink'));
    document.body.classList.toggle('big-text', !!S.setting('bigText'));
  }

  function bind(root, handler) {
    root.addEventListener('click', function (e) {
      var el = e.target.closest('[data-act]');
      if (!el || !root.contains(el)) { return; }
      handler(el.getAttribute('data-act'), el.getAttribute('data-arg'), el, e);
    });
  }

  P.UI = {
    esc: esc,
    btn: btn,
    header: header,
    applySettings: applySettings,
    bind: bind
  };
})(window);
