/* 蒙氏三段卡 · 30 关：蒙台梭利语言三段式教学（命名 → 辨认 → 说出） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var CATS = ['动物', '水果', '交通工具', '乐器', '日常用品'];
  var VOCAB = [
    { name: '熊猫', icon: 'panda', cat: '动物' }, { name: '大象', icon: 'elephant', cat: '动物' },
    { name: '长颈鹿', icon: 'giraffe', cat: '动物' }, { name: '企鹅', icon: 'penguin', cat: '动物' },
    { name: '狐狸', icon: 'fox', cat: '动物' }, { name: '青蛙', icon: 'frog', cat: '动物' },
    { name: '猫头鹰', icon: 'owl', cat: '动物' }, { name: '鲸鱼', icon: 'whale', cat: '动物' },
    { name: '兔子', icon: 'rabbit', cat: '动物' }, { name: '老虎', icon: 'tiger', cat: '动物' },
    { name: '乌龟', icon: 'turtle', cat: '动物' }, { name: '海豚', icon: 'dolphin', cat: '动物' },
    { name: '骆驼', icon: 'camel', cat: '动物' }, { name: '松鼠', icon: 'squirrel', cat: '动物' },
    { name: '苹果', icon: 'apple', cat: '水果' }, { name: '香蕉', icon: 'banana', cat: '水果' },
    { name: '葡萄', icon: 'grape', cat: '水果' }, { name: '梨', icon: 'pear', cat: '水果' },
    { name: '橙子', icon: 'orange', cat: '水果' }, { name: '西瓜', icon: 'watermelon', cat: '水果' },
    { name: '小汽车', icon: 'car', cat: '交通工具' }, { name: '公共汽车', icon: 'bus', cat: '交通工具' },
    { name: '挖掘机', icon: 'excavator', cat: '交通工具' }, { name: '消防车', icon: 'firetruck', cat: '交通工具' },
    { name: '救护车', icon: 'ambulance', cat: '交通工具' }, { name: '吊车', icon: 'crane', cat: '交通工具' },
    { name: '小鼓', icon: 'drum', cat: '乐器' }, { name: '钢琴', icon: 'piano', cat: '乐器' },
    { name: '笛子', icon: 'flute', cat: '乐器' }, { name: '吉他', icon: 'guitar', cat: '乐器' },
    { name: '杯子', icon: 'cup', cat: '日常用品' }, { name: '帽子', icon: 'hat', cat: '日常用品' },
    { name: '书本', icon: 'book', cat: '日常用品' }, { name: '鞋子', icon: 'shoe', cat: '日常用品' },
    { name: '纽扣', icon: 'button', cat: '日常用品' }, { name: '毛巾', icon: 'towel', cat: '日常用品' },
    { name: '叉子', icon: 'fork', cat: '日常用品' }, { name: '盘子', icon: 'plate', cat: '日常用品' },
    { name: '牙刷', icon: 'brush', cat: '日常用品' },
    { name: '海豹', icon: 'seal', cat: '动物' }, { name: '螃蟹', icon: 'crab', cat: '动物' },
    { name: '章鱼', icon: 'octopus', cat: '动物' }, { name: '蜜蜂', icon: 'bee', cat: '动物' },
    { name: '蝴蝶', icon: 'butterfly', cat: '动物' }, { name: '蝙蝠', icon: 'bat', cat: '动物' },
    { name: '骆驼', icon: 'camel', cat: '动物' }, { name: '袋鼠', icon: 'kangaroo', cat: '动物' },
    { name: '鳄鱼', icon: 'crocodile', cat: '动物' }, { name: '乌龟', icon: 'turtle', cat: '动物' },
    { name: '蜗牛', icon: 'snail', cat: '动物' }, { name: '绵羊', icon: 'sheep', cat: '动物' },
    { name: '奶牛', icon: 'cow', cat: '动物' }, { name: '马', icon: 'horse', cat: '动物' },
    { name: '蜥蜴', icon: 'lizard', cat: '动物' },
    { name: '香蕉', icon: 'banana', cat: '水果' }, { name: '橙子', icon: 'orange', cat: '水果' },
    { name: '梨', icon: 'pear', cat: '水果' },
    { name: '挖掘机', icon: 'excavator', cat: '交通工具' }, { name: '搅拌车', icon: 'mixer', cat: '交通工具' },
    { name: '吊车', icon: 'crane', cat: '交通工具' }, { name: '压路机', icon: 'roller', cat: '交通工具' },
    { name: '翻斗车', icon: 'dumptruck', cat: '交通工具' }, { name: '推土机', icon: 'bulldozer', cat: '交通工具' },
    { name: '小鼓', icon: 'drum', cat: '乐器' },
    { name: '鞋子', icon: 'shoe', cat: '日常用品' }, { name: '叉子', icon: 'fork', cat: '日常用品' },
    { name: '盘子', icon: 'plate', cat: '日常用品' },
    { name: '毛巾', icon: 'towel', cat: '日常用品' }, { name: '纽扣', icon: 'button', cat: '日常用品' },
    { name: '蛋糕', icon: 'cake', cat: '日常用品' }
  ];
  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function makeQ(tier) {
    var modes = tier === 0 ? ['name']
      : (tier === 1 ? ['name', 'point']
        : ['name', 'point', 'say']);
    var mode = L.pick(modes);
    var count = tier === 2 ? 4 : 3;
    var target = L.pick(VOCAB);
    var others = L.sample(VOCAB.filter(function (v) { return v !== target; }), count - 1);

    if (mode === 'point') {
      return { mode: mode, prompt: '听一听，指一指：「' + target.name + '」是哪一张卡？',
        note: '蒙氏第二段·辨认：听名字，用手指出来。',
        opts: L.shuffle([target].concat(others)).map(function (v) { return { label: v.name, icon: v.icon }; }),
        byIcon: true, answer: target.icon };
    }
    if (mode === 'say') {
      return { mode: mode, prompt: '说出这一张卡属于哪一类？', art: target.icon,
        note: '蒙氏第三段·说出：看着图，自己说出名字和类别。',
        opts: L.shuffle(CATS).map(function (c) { return { label: c }; }), answer: target.cat };
    }
    return { mode: mode, prompt: '看图说词：这张三段卡通称什么？', art: target.icon,
      note: '蒙氏第一段·命名：指着图片，轻轻说出它的名字。',
      opts: L.shuffle([target].concat(others)).map(function (v) { return { label: v.name }; }),
      answer: target.name };
  }

  P.Games.threecard = {
    stages: [
      { name: '第一段：命名', band: '3—4 岁', goal: '看图认读熟悉的名称，把词和图连起来' },
      { name: '第二段：辨认', band: '4—5 岁', goal: '听名称找出对应图片，扩充词汇量' },
      { name: '第三段：说出', band: '5—6 岁', goal: '看图说出名称与类别，练习归类表达' }
    ],
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); });
      root.innerHTML = api.shell('蒙氏三段卡', '', '0 / ' + total + ' 题', level, 'threecard');

      function next() {
        if (q >= total) {
          api.finish('threecard', level, '本关答对 ' + right + ' 题，词汇越说越清楚！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) {
          html += '<div class="card-task card-task-icon" style="min-height:120px;padding:10px;">'
            + P.Art.get(cur.art) + '</div>';
        }
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', cur.mode === 'say' ? 3 : (cur.byIcon ? 3 : 2));
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        var val = cur.byIcon ? opt.icon : opt.label;
        if (val === cur.answer) {
          right += 1; q += 1;
          api.say('说对啦！' + (cur.byIcon ? '' : '再念一遍它的名字吧～'));
          next();
        } else {
          api.say('再仔细看看图片，慢慢说～');
        }
      });
      next();
    }
  };
})(window);
