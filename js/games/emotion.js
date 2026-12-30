/* 情绪小脸 · 30 关：认出情绪、说出感受、学习恰当表达（社会·情绪安定与表达） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var EMOTIONS = [
    { key: 'happy', name: '开心', face: 'face-happy', tip: '可以笑一笑，把快乐分享给家人' },
    { key: 'sad', name: '难过', face: 'face-sad', tip: '可以抱一抱大人，把难过说出来' },
    { key: 'angry', name: '生气', face: 'face-angry', tip: '先慢慢深呼吸，平静后说「我不喜欢这样」' },
    { key: 'scared', name: '害怕', face: 'face-scared', tip: '可以找大人陪着，说出自己在怕什么' },
    { key: 'surprised', name: '惊讶', face: 'face-surprised', tip: '可以说「哇，没想到！」再仔细看看' },
    { key: 'calm', name: '平静', face: 'face-calm', tip: '安安静静地玩，感觉很舒服' }
  ];

  var SCENES = [
    { text: '收到一份喜欢的礼物', key: 'happy' },
    { text: '心爱的玩具坏了', key: 'sad' },
    { text: '搭好的积木被别人推倒了', key: 'angry' },
    { text: '突然听到一声很响的打雷', key: 'scared' },
    { text: '打开盒子发现里面是小宠物', key: 'surprised' },
    { text: '午睡醒来，窗外安安静静', key: 'calm' },
    { text: '和爸爸妈妈去公园放风筝', key: 'happy' },
    { text: '好朋友今天不和自己玩', key: 'sad' },
    { text: '排队等了很久，还被人插队', key: 'angry' },
    { text: '在陌生地方一时找不到妈妈', key: 'scared' },
    { text: '蛋糕上突然多了一根蜡烛', key: 'surprised' },
    { text: '一个人安静地看图画书', key: 'calm' },
    { text: '自己学会系鞋带啦', key: 'happy' },
    { text: '养的小种子一直没有发芽', key: 'sad' },
    { text: '别人没问就拿走了自己的画笔', key: 'angry' },
    { text: '黑夜里听见奇怪的声音', key: 'scared' },
    { text: '一推门，满屋子都是彩色气球', key: 'surprised' },
    { text: '洗完手，慢慢喝一杯温水', key: 'calm' },
    { text: '拼图终于拼好了', key: 'happy' },
    { text: '风筝线断了，风筝飞走了', key: 'sad' },
    { text: '排队时被后面的人一直推', key: 'angry' },
    { text: '第一次站上大舞台表演', key: 'scared' },
    { text: '打开书包发现多了一盒彩笔', key: 'surprised' },
    { text: '睡前听最喜欢的摇篮曲', key: 'calm' },
    { text: '得到了一颗分享的糖果', key: 'happy' },
    { text: '好朋友要搬家去很远的地方', key: 'sad' },
    { text: '弟弟把画满图画的本子撕掉了', key: 'angry' },
    { text: '打针的时候看到细细的针头', key: 'scared' },
    { text: '早上醒来发现窗外下雪了', key: 'surprised' },
    { text: '午后靠着窗台晒太阳', key: 'calm' },
    { text: '第一次自己骑上小自行车', key: 'happy' },
    { text: '答应好的游乐场之行下雨取消了', key: 'sad' },
    { text: '乘电梯时有人乱按乱跳不听劝', key: 'angry' },
    { text: '晚上一个人走进黑黑的储物间', key: 'scared' },
    { text: '抽屉里居然藏着去年的生日礼物', key: 'surprised' },
    { text: '帮妈妈择菜，安静地做小帮手', key: 'calm' },
    { text: '老师在全班面前表扬了自己', key: 'happy' },
    { text: '精心搭的高塔被风吹倒了', key: 'sad' },
    { text: '刚收拾好的玩具箱又被翻乱了', key: 'angry' },
    { text: '半夜被一阵很大的雷声吵醒', key: 'scared' },
    { text: '剥开鸡蛋，里面是双黄蛋', key: 'surprised' },
    { text: '雨天坐在窗边看雨点排队落下', key: 'calm' },
    { text: '和爸爸一起完成了纸箱机器人', key: 'happy' },
    { text: '最喜欢的绘本被借走还没还', key: 'sad' },
    { text: '说好轮流玩滑板车，有人一直不还', key: 'angry' },
    { text: '看到毛毛虫突然爬到脚边', key: 'scared' },
    { text: '掀开石头发现下面藏着一只西瓜虫', key: 'surprised' },
    { text: '给小花浇完水，坐在旁边陪它', key: 'calm' },
    { text: '运动会跑步得了第一名', key: 'happy' },
    { text: '养的小金鱼不动了', key: 'sad' },
    { text: '自己画的画被人嘲笑', key: 'angry' },
    { text: '坐过山车冲到最高点的那一刻', key: 'scared' },
    { text: '魔术师从帽子里变出一只鸽子', key: 'surprised' },
    { text: '吃完晚饭，全家人一起散步', key: 'calm' },
    { text: '第一次上幼儿园见到新老师新朋友', key: 'surprised' },
    { text: '上台唱歌前心跳得很快', key: 'scared' },
    { text: '排了很久的队买到想要的贴纸', key: 'happy' },
    { text: '伞被大风吹翻了', key: 'sad' },
    { text: '玩游戏时总有人插队还大声嚷嚷', key: 'angry' }
  ];

  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    return {
      tier: tier,
      emotions: EMOTIONS.slice(0, tier === 0 ? 4 : 6),
      questions: 3 + tier + Math.floor(step / 4)   // 3 ~ 8 题
    };
  }

  P.Games.emotion = {
    stages: [
      { name: '认认小脸', band: '3—4 岁', goal: '看表情认出开心、难过、生气、害怕' },
      { name: '说说心情', band: '4—5 岁', goal: '从生活情境中体会自己和别人的感受' },
      { name: '好好表达', band: '5—6 岁', goal: '识别六种情绪，并选出合适的调节办法' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var q = 0, right = 0, cur = null;
      var seenInLevel = {};
      root.innerHTML = api.shell('情绪小脸', '', '0 / ' + cfg.questions + ' 题', level, 'emotion');

      function pickScene() {
        var tries = 0, scene = null;
        do {
          scene = SCENES[Math.floor(Math.random() * SCENES.length)];
          tries += 1;
        } while (seenInLevel[scene.text] && tries < 24);
        seenInLevel[scene.text] = 1;
        return scene;
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('emotion', level, '本关答对 ' + right + ' 题，学会认识并好好表达心情啦！');
          return;
        }
        var scene = pickScene();
        var emo = EMOTIONS.filter(function (e) { return e.key === scene.key; })[0];
        if (cfg.tier === 0) {
          var opts = shuffle(cfg.emotions).slice(0, 4);
          if (opts.indexOf(emo) === -1) { opts[0] = emo; opts = shuffle(opts); }
          cur = { mode: 'face', emo: emo, options: opts, answer: emo.key };
        } else {
          var opts2 = shuffle(cfg.emotions).slice(0, 4);
          if (opts2.indexOf(emo) === -1) { opts2[0] = emo; opts2 = shuffle(opts2); }
          cur = { mode: 'scene', scene: scene, emo: emo, options: opts2, answer: emo.key };
        }
        draw();
      }

      function draw() {
        var html = '';
        if (cur.mode === 'face') {
          html += '<div style="width:92px;height:92px;">' + P.Art.get(cur.emo.face) + '</div>'
            + '<div class="prompt">这张小脸是什么心情？</div>';
        } else {
          html += '<div class="prompt">' + cur.scene.text + '</div>'
            + '<div class="muted small">这时候，小朋友会有什么感觉？</div>';
        }
        html += '<div class="choice-grid">';
        cur.options.forEach(function (e, i) {
          html += '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">'
            + P.Art.get(e.face) + '<span class="small">' + e.name + '</span></button>';
        });
        html += '</div>';

        if (cfg.tier === 2 && cur.step === 2) {
          html += '<div class="prompt gap-top">生气、难过或害怕时，可以怎么做？</div>'
            + '<div class="choice-grid">'
            + U.btn('深呼吸，说出来或找大人帮忙', 'tip', 'good', 'choice')
            + U.btn('用力打人、摔东西', 'tip', 'bad', 'choice')
            + '</div>';
        }
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'tip') {
          if (arg === 'good') {
            api.say('对啦！' + cur.emo.tip + '。情绪没有好坏，怎么表达可以慢慢学。');
          } else {
            api.say('打人、摔东西会伤到别人和自己。' + cur.emo.tip + '。');
          }
          next();
          return;
        }
        if (act !== 'pick') { return; }
        var e = cur.options[Number(arg)];
        if (e.key === cur.answer) {
          right += 1;
          q += 1;
          api.say('说得对！这是「' + e.name + '」。' + e.tip + '。');
          if (cfg.tier === 2 && ['angry', 'sad', 'scared'].indexOf(e.key) >= 0) {
            cur.step = 2;
            draw();
            return;
          }
          next();
        } else {
          api.say('再看看' + (cur.mode === 'face' ? '小脸的嘴巴和眼睛' : '故事里发生了什么') + '，是「' + e.name + '」吗？');
        }
      });

      next();
    }
  };
})(window);
