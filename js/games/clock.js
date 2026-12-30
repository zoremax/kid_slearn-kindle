/* 认时钟 · 30 关：整点 → 半点 → 刻钟 → 5 分钟刻度 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  function clockFace(hour, minute) {
    var html = '<div class="clock-face">';
    for (var n = 1; n <= 12; n++) {
      var rad = (n * 30 - 90) * Math.PI / 180;
      var x = 90 + 72 * Math.cos(rad);
      var y = 90 + 72 * Math.sin(rad);
      html += '<span class="clock-num" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;">' + n + '</span>';
    }
    var hourDeg = (hour % 12) * 30 + minute * 0.5;
    var minDeg = minute * 6;
    /* Kindle 老 WebKit 只认 -webkit-transform，两根指针必须双写旋转角度 */
    var hRot = '-webkit-transform:rotate(' + hourDeg + 'deg);-webkit-transform-origin:50% 100%;transform:rotate(' + hourDeg + 'deg);transform-origin:50% 100%;';
    var mRot = '-webkit-transform:rotate(' + minDeg + 'deg);-webkit-transform-origin:50% 100%;transform:rotate(' + minDeg + 'deg);transform-origin:50% 100%;';
    html += '<div class="clock-hand clock-hour" style="' + hRot + '"></div>';
    html += '<div class="clock-hand clock-minute" style="' + mRot + '"></div>';
    return html + '<div class="clock-dot"></div></div>';
  }

  function label(h, m) {
    return h + ':' + (m < 10 ? '0' + m : m);
  }

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    var minutes = tier === 0 ? [0] : (tier === 1 ? [0, 30] : [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]);
    return {
      minutes: minutes,
      questions: 3 + tier + Math.floor(step / 4),   // 3 ~ 8 题
      choices: tier === 2 ? 4 : 4
    };
  }

  P.Games.clock = {
    stages: [
      { name: '整点小闹钟', band: '3—4 岁', goal: '认识短针，读出整点' },
      { name: '半点会看啦', band: '4—5 岁', goal: '区分时针与分针，读出半点' },
      { name: '时间小管家', band: '5—6 岁', goal: '认识刻钟与 5 分钟刻度，建立时间感' }
    ],
    render: function (root, api, level) {
      var U = P.UI, S = P.Store;
      var cfg = config(level);
      var q = 0, right = 0, hour = 3, minute = 0, options = [], answer = '';
      root.innerHTML = api.shell('认时钟', '', '0 / ' + cfg.questions + ' 题', level, 'clock');

      function next() {
        hour = 1 + Math.floor(Math.random() * 12);
        minute = cfg.minutes[Math.floor(Math.random() * cfg.minutes.length)];
        answer = label(hour, minute);
        var opts = [answer];
        while (opts.length < cfg.choices) {
          var h = 1 + Math.floor(Math.random() * 12);
          var m = cfg.minutes[Math.floor(Math.random() * cfg.minutes.length)];
          var v = label(h, m);
          if (opts.indexOf(v) === -1) { opts.push(v); }
        }
        options = opts.sort(function () { return Math.random() - 0.5; });
        draw();
      }

      function draw() {
        var html = clockFace(hour, minute) + '<div class="choice-grid choice-grid-4">';
        options.forEach(function (v, i) {
          html += '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">'
            + '<span style="font-size:1.3em;font-weight:700;">' + v + '</span></button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick') { return; }
        var v = options[Number(arg)];
        if (v === answer) {
          right += 1;
          q += 1;
          api.say('答对啦！现在是 ' + answer + '。');
          if (q >= cfg.questions) {
            draw();
            api.finish('clock', level, '本关答对 ' + right + ' 道题，会看 ' + (level <= 10 ? '整点' : level <= 20 ? '整点与半点' : '刻钟与分钟') + '啦！');
            return;
          }
          next();
        } else {
          api.say('你选的是 ' + v + '，再看看短针和长针指向哪里。');
        }
      });

      next();
    }
  };
})(window);
