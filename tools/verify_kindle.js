/* 模拟 Kindle Paperwhite 3（WebKit 531/533 ≈ Safari 5）的 CSS 解析能力，
   验证竖向换行、无横向溢出，并核对现代浏览器布局无回归。 */
'use strict';
var fs = require('fs');
var path = require('path');
var playwright = require('C:/Users/zmt/AppData/Local/hermes/hermes-agent/node_modules/playwright');

var ROOT = path.resolve(__dirname, '..');
var CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
var KINDLE_UA = 'Mozilla/5.0 (X11; U; Linux armv7l like Android; en-us) AppleWebKit/531.2+ (KHTML, like Gecko) Version/5.0 Safari/533.2+ Kindle/3.0+';

/* 去掉 @supports 块（老内核不认识整条 at-rule） */
function stripSupports(css) {
  var out = '', i = 0, depth = 0, skip = false;
  while (i < css.length) {
    if (!skip && css.substr(i, 9) === '@supports') {
      skip = true; depth = 0;
    }
    if (skip) {
      if (css[i] === '{') depth++;
      if (css[i] === '}') { depth--; if (depth === 0) { skip = false; i++; continue; } }
      i++; continue;
    }
    out += css[i++];
  }
  return out;
}

/* 删除 WebKit 531 不认识的属性/值，等价于它的 CSS 忽略行为 */
function legacyCss(css) {
  css = stripSupports(css);
  var badProp = /^(flex|flex-wrap|flex-direction|align-items|align-content|justify-content|gap|grid-template-columns|grid-template-rows|grid-auto-rows|grid-column|grid-row|object-fit|filter|inset|transition|box-sizing|transform|transform-origin|minimum-scale)$/;
  return css.replace(/([^{}]+)\{([^{}]*)\}/g, function (m, sel, body) {
    var kept = [];
    body.split(';').forEach(function (decl) {
      var d = decl.trim();
      if (!d) return;
      var c = d.indexOf(':');
      if (c < 0) return;
      var prop = d.slice(0, c).trim().toLowerCase();
      var val = d.slice(c + 1).trim();
      if (badProp.test(prop)) return;
      if (val.indexOf('var(--') >= 0) return;
      if (/^(grid|flex|-webkit-flex)$/.test(val)) return;
      if (prop === 'min-height' && val.indexOf('vh') >= 0) return;
      if (prop === 'width' && val.indexOf('fit-content') >= 0) return;
      if (prop === 'position' && val === 'sticky') return;
      kept.push(d);
    });
    return sel + '{' + kept.join(';') + (kept.length ? ';' : '') + '}';
  });
}

function rowsOf(items) {
  var map = {};
  items.forEach(function (it) {
    var top = Math.round(it.top / 4) * 4;
    map[top] = (map[top] || 0) + 1;
  });
  var keys = Object.keys(map).sort(function (a, b) { return a - b; });
  return keys.map(function (k) { return map[k]; });
}

(async function () {
  var html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  var css = fs.readFileSync(path.join(ROOT, 'assets/style.css'), 'utf8');
  var testHtml = html.replace(/<link rel="stylesheet" href="assets\/style\.css[^"]*">/,
    '<style>\n' + legacyCss(css) + '\n</style>');
  var tmp = path.join(ROOT, '_kindle_test.html');
  fs.writeFileSync(tmp, testHtml, 'utf8');

  var browser = await playwright.chromium.launch({ executablePath: CHROME, headless: true });
  try {
    /* 1) Kindle 老内核模拟 */
    var ctx = await browser.newContext({ viewport: { width: 600, height: 800 }, userAgent: KINDLE_UA });
    var page = await ctx.newPage();
    var errs = [];
    page.on('pageerror', function (e) { errs.push(String(e)); });
    await page.goto('file:///' + tmp.replace(/\\/g, '/'), { waitUntil: 'load' });
    await page.waitForTimeout(300);

    var info = await page.evaluate(function () {
      var rects = function (sel) {
        return Array.prototype.slice.call(document.querySelectorAll(sel)).map(function (el) {
          var r = el.getBoundingClientRect();
          return { top: r.top, left: r.left, right: r.right, width: r.width };
        });
      };
      var meta = document.getElementsByTagName('meta');
      var vp = '';
      for (var i = 0; i < meta.length; i++) { if (meta[i].getAttribute('name') === 'viewport') vp = meta[i].getAttribute('content'); }
      return {
        ua: navigator.userAgent,
        viewportMeta: vp,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        tabs: rects('.tabs > .tab'),
        cards: rects('.lobby > .card'),
        head: rects('.head')
      };
    });
    console.log('=== Kindle WebKit 531 模拟（600px）===');
    console.log('viewport meta:', info.viewportMeta);
    console.log('scrollWidth / clientWidth:', info.scrollWidth, '/', info.clientWidth);
    console.log('分类标签每行数量:', JSON.stringify(rowsOf(info.tabs)));
    console.log('游戏卡片每行数量:', JSON.stringify(rowsOf(info.cards)));
    console.log('卡片最右边界:', Math.round(Math.max.apply(null, info.cards.map(function (c) { return c.right; }))));
    console.log('页面脚本错误:', errs.length ? errs : '无');

    /* 打开「全部游戏」，验证 32 款卡片在老内核下的换行与零横向溢出 */
    await page.evaluate(function () { document.querySelector('[data-act="go-all"]').click(); });
    await page.waitForTimeout(150);
    var all = await page.evaluate(function () {
      var cards = Array.prototype.slice.call(document.querySelectorAll('.lobby > .card'));
      return { count: cards.length,
               tops: cards.map(function (e) { return e.getBoundingClientRect().top; }),
               maxRight: Math.max.apply(null, cards.map(function (e) { return e.getBoundingClientRect().right; })),
               scrollWidth: document.documentElement.scrollWidth };
    });
    console.log('全部游戏卡片数:', all.count, '每行:', JSON.stringify(rowsOf(all.tops.map(function (t) { return { top: t }; }))),
      '最右边界:', Math.round(all.maxRight), 'scrollWidth:', all.scrollWidth);

    /* 检查关卡网格与棋类/藏宝棋盘在老内核下的换行 */
    for (var i = 0; i < ['gomoku', 'reversi', 'jungle', 'treasure'].length; i++) {
      var gid = ['gomoku', 'reversi', 'jungle', 'treasure'][i];
      await page.evaluate(function (id) {
        document.querySelector('[data-act="levels"][data-arg="' + id + '"]').click();
      }, gid);
      await page.waitForTimeout(80);
      var lvRows = await page.evaluate(function () {
        var grids = Array.prototype.slice.call(document.querySelectorAll('.level-grid'));
        var tops = [];
        grids.forEach(function (g, gi) {
          Array.prototype.slice.call(g.children).forEach(function (e) {
            tops.push(e.getBoundingClientRect().top + gi * 10000);
          });
        });
        return { tops: tops, scrollWidth: document.documentElement.scrollWidth };
      });
      await page.evaluate(function () {
        var b = document.querySelector('[data-act="play-level"]');
        if (b) b.click();
      });
      await page.waitForTimeout(120);
      var bd = await page.evaluate(function () {
        var sel = document.querySelector('.kb-grid') ? '.kb-grid > button' : '.board > .board-cell';
        var cells = Array.prototype.slice.call(document.querySelectorAll(sel));
        return { sel: sel, count: cells.length,
                 tops: cells.map(function (e) { return e.getBoundingClientRect().top; }),
                 scrollWidth: document.documentElement.scrollWidth };
      });
      console.log(gid + ' 关卡每行:', JSON.stringify(rowsOf(lvRows.tops.map(function (t) { return { top: t }; }))),
        '棋盘:', bd.sel, bd.count + '格', '每行', JSON.stringify(rowsOf(bd.tops.map(function (t) { return { top: t }; }))),
        'scrollWidth', bd.scrollWidth);
      await page.evaluate(function () {
        var b = document.querySelector('[data-act="back-levels"]');
        if (b) b.click();
      });
      await page.waitForTimeout(60);
      await page.evaluate(function () {
        var b = document.querySelector('[data-act="back-home"]') || document.querySelector('[data-act="back"]');
        if (b) b.click();
      });
      await page.waitForTimeout(60);
      await page.evaluate(function () {
        var b = document.querySelector('[data-act="go-all"]');
        if (b) b.click();
      });
      await page.waitForTimeout(80);
    }

    /* 认时钟：核对老内核下 -webkit-transform 指针角度与选项时间一致 */
    await page.evaluate(function () {
      document.querySelector('[data-act="levels"][data-arg="clock"]').click();
      document.querySelector('[data-act="play-level"]').click();
    });
    await page.waitForTimeout(80);
    var ck = await page.evaluate(function () {
      var h = document.querySelector('.clock-hour'), m = document.querySelector('.clock-minute');
      var hs = h ? h.getAttribute('style') : '', ms = m ? m.getAttribute('style') : '';
      var hd = parseFloat((hs.match(/-webkit-transform:rotate\(([-\d.]+)deg\)/) || [])[1]);
      var md = parseFloat((ms.match(/-webkit-transform:rotate\(([-\d.]+)deg\)/) || [])[1]);
      var opts = Array.prototype.slice.call(document.querySelectorAll('.choice')).map(function (e) { return e.textContent.trim(); });
      return { hourDeg: hd, minDeg: md, opts: opts };
    });
    var clockOk = ck.opts.some(function (v) {
      var p = v.split(':'), hh = parseInt(p[0], 10), mm = parseInt(p[1], 10);
      return Math.abs(ck.hourDeg - ((hh % 12) * 30 + mm * 0.5)) < 0.01 &&
             Math.abs(ck.minDeg - mm * 6) < 0.01;
    });
    console.log('认时钟指针角度与选项一致（老内核）:', clockOk ? '是' : ('否 ' + JSON.stringify(ck)));
    await page.evaluate(function () {
      var b = document.querySelector('[data-act="back-levels"]'); if (b) b.click();
      var h = document.querySelector('[data-act="back-home"]'); if (h) h.click();
      var a = document.querySelector('[data-act="go-all"]'); if (a) a.click();
    });
    await page.waitForTimeout(80);

    /* 遍历全部 32 款游戏，核对老内核下无脚本错误与横向溢出 */
    var ids = await page.evaluate(function () {
      return Array.prototype.slice.call(document.querySelectorAll('.lobby > .card')).map(function (e) {
        return e.getAttribute('data-arg');
      });
    });
    var bad = [];
    for (var gi = 0; gi < ids.length; gi++) {
      var gid2 = ids[gi];
      var ok = await page.evaluate(function (id) {
        var a = document.querySelector('[data-act="levels"][data-arg="' + id + '"]');
        if (!a) return 'no-card';
        a.click();
        var b = document.querySelector('[data-act="play-level"]');
        if (!b) return 'no-level';
        b.click();
        return document.documentElement.scrollWidth <= 600 ? 'ok' : ('overflow:' + document.documentElement.scrollWidth);
      }, gid2);
      if (ok !== 'ok') bad.push(gid2 + '=' + ok);
      await page.evaluate(function () {
        var b = document.querySelector('[data-act="back-levels"]');
        if (b) b.click();
        var h = document.querySelector('[data-act="back-home"]');
        if (h) h.click();
        var a = document.querySelector('[data-act="go-all"]');
        if (a) a.click();
      });
    }
    console.log('全部 32 款游戏老内核遍历:', bad.length ? ('异常 ' + bad.join(', ')) : '全部正常，无横向溢出');
    console.log('遍历期间脚本错误:', errs.length ? errs : '无');
    await ctx.close();

    /* 2) 现代浏览器手机视口回归 */
    var ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    var page2 = await ctx2.newPage();
    await page2.goto('file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/'), { waitUntil: 'load' });
    await page2.waitForTimeout(300);
    var modern = await page2.evaluate(function () {
      var rects = function (sel) {
        return Array.prototype.slice.call(document.querySelectorAll(sel)).map(function (el) {
          return el.getBoundingClientRect().top;
        });
      };
      return {
        scrollWidth: document.documentElement.scrollWidth,
        tabs: rects('.tabs > .tab'),
        cards: rects('.lobby > .card')
      };
    });
    console.log('=== 现代浏览器（390px）===');
    console.log('scrollWidth:', modern.scrollWidth);
    console.log('分类标签每行数量:', JSON.stringify(rowsOf(modern.tabs.map(function (t) { return { top: t }; }))));
    console.log('游戏卡片每行数量:', JSON.stringify(rowsOf(modern.cards.map(function (t) { return { top: t }; }))));
    await ctx2.close();
  } finally {
    await browser.close();
    fs.unlinkSync(tmp);
  }
})();
