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
    var S = P.Store, cl = document.body.classList;
    if (S.setting('eink')) { cl.add('eink'); } else { cl.remove('eink'); }
    if (S.setting('bigText')) { cl.add('big-text'); } else { cl.remove('big-text'); }
  }

  /* 不依赖 Element.closest：Kindle 等老浏览器逐层向上找 data-act */
  function findAct(el, root) {
    while (el && el.nodeType === 1) {
      if (el.getAttribute && el.getAttribute('data-act') !== null) { return el; }
      if (el === root) { break; }
      el = el.parentNode;
    }
    return null;
  }

  function bind(root, handler) {
    root.addEventListener('click', function (e) {
      var el = findAct(e.target, root);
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
