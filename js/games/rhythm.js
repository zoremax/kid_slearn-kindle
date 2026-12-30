/* 节奏小鼓 · 30 关：看谱敲出长短拍，感受节奏（艺术·音乐表现） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var SYM = { S: '● 短拍', L: '━ 长拍', R: '○ 休止' };
  var KEYS = ['S', 'L', 'R'];

  function sound(type) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) { return; }
      var ctx = sound.ctx || (sound.ctx = new Ctx());
      if (ctx.state === 'suspended') { ctx.resume(); }
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type === 'L' ? 'triangle' : (type === 'S' ? 'sine' : 'square');
      osc.frequency.value = type === 'L' ? 220 : (type === 'S' ? 440 : 120);
      var dur = type === 'L' ? 0.28 : (type === 'S' ? 0.12 : 0.04);
      gain.gain.setValueAtTime(type === 'R' ? 0.015 : 0.16, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) { /* 不支持音频时静默 */ }
  }

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    return {
      length: tier === 0 ? 2 + Math.floor(step / 5) : (tier === 1 ? 3 + Math.floor(step / 5) : 4 + Math.floor(step / 5)),
      bars: 2 + tier + Math.floor(step / 5),   // 2 ~ 5 小节
      useRest: tier >= 1
    };
  }

  P.Games.rhythm = {
    stages: [
      { name: '咚咚小鼓手', band: '3—4 岁', goal: '跟着 2—3 拍的节奏谱敲出长短拍' },
      { name: '加上休止符', band: '4—5 岁', goal: '看懂短拍、长拍与休止，敲完 3—4 小节' },
      { name: '小小音乐会', band: '5—6 岁', goal: '连续敲出 4—6 拍的节奏，感受稳定节拍' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var bars = [];
      for (var b = 0; b < cfg.bars; b++) {
        var seq = [];
        for (var i = 0; i < cfg.length; i++) {
          var pool = cfg.useRest ? KEYS : ['S', 'L'];
          seq.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        bars.push(seq);
      }
      var bar = 0, pos = 0;
      root.innerHTML = api.shell('节奏小鼓', '', '0 / ' + cfg.bars + ' 小节', level, 'rhythm');

      function draw() {
        var seq = bars[bar];
        var html = '<div style="width:64px;height:64px;">' + P.Art.get('drum') + '</div>'
          + '<div class="prompt">第 ' + (bar + 1) + ' / ' + cfg.bars + ' 小节：照着谱子敲</div>'
          + '<div class="beat-row">';
        seq.forEach(function (k, i) {
          var cls = 'beat' + (i < pos ? ' beat-on' : '') + (k === 'L' ? ' beat-long' : '');
          html += '<div class="' + cls + '">' + (i < pos ? '✓' : SYM[k]) + '</div>';
        });
        html += '</div><div class="choice-grid choice-grid-3" style="margin-top:14px;">'
          + U.btn(SYM.S, 'hit', 'S', 'choice')
          + U.btn(SYM.L, 'hit', 'L', 'choice')
          + (cfg.useRest ? U.btn(SYM.R, 'hit', 'R', 'choice') : '')
          + '</div>';
        api.stage().innerHTML = html;
        api.score(bar + ' / ' + cfg.bars + ' 小节');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'hit') { return; }
        sound(arg);
        var want = bars[bar][pos];
        if (arg !== want) {
          api.say('这一拍是「' + SYM[want] + '」，再听一次节奏，慢慢来。');
          return;
        }
        pos += 1;
        if (pos >= bars[bar].length) {
          bar += 1;
          pos = 0;
          if (bar >= cfg.bars) {
            api.finish('rhythm', level, '完整敲出 ' + cfg.bars + ' 小节节奏，节奏感真棒！');
            return;
          }
          api.say('这一小节敲对啦，准备下一小节！');
        } else {
          api.say('拍子对啦，继续敲下一拍。');
        }
        draw();
      });

      draw();
    }
  };
})(window);
