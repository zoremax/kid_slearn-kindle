/* 老浏览器兼容垫片：Kindle 内置浏览器 / 旧版 WebKit（ES5 写法，须最先加载） */
(function (g) {
  'use strict';
  var EP = g.Element && g.Element.prototype;
  if (!EP) { return; }

  /* Element.matches */
  if (!EP.matches) {
    EP.matches = EP.webkitMatchesSelector || EP.mozMatchesSelector || EP.msMatchesSelector || function (sel) {
      var nodes = (this.parentNode || document).querySelectorAll(sel);
      for (var i = 0; i < nodes.length; i++) { if (nodes[i] === this) { return true; } }
      return false;
    };
  }

  /* Element.closest：Kindle 浏览器缺失，导致全部 data-act 点击失效 */
  if (!EP.closest) {
    EP.closest = function (sel) {
      var el = this;
      while (el && el.nodeType === 1) {
        if (el.matches(sel)) { return el; }
        el = el.parentNode;
      }
      return null;
    };
  }

  /* Element.remove */
  if (!EP.remove) {
    EP.remove = function () {
      if (this.parentNode) { this.parentNode.removeChild(this); }
    };
  }

  /* Object.assign */
  if (!g.Object.assign) {
    g.Object.assign = function (target) {
      for (var i = 1; i < arguments.length; i++) {
        var src = arguments[i];
        if (!src) { continue; }
        for (var k in src) {
          if (Object.prototype.hasOwnProperty.call(src, k)) { target[k] = src[k]; }
        }
      }
      return target;
    };
  }
})(window);
