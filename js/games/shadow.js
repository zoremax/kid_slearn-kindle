/* 影子猜猜猜 · 30 关：观察剪影特征，推理它是谁（科学·观察与推理） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var POOL = [
    { key: 'chick', name: '小鸡', tip: '尖尖的嘴，圆圆的身子' },
    { key: 'rabbit', name: '小兔', tip: '两只长耳朵' },
    { key: 'panda', name: '熊猫', tip: '圆耳朵，圆脸蛋' },
    { key: 'fox', name: '小狐狸', tip: '尖耳朵，大尾巴' },
    { key: 'bear', name: '小熊', tip: '圆耳朵，胖乎乎' },
    { key: 'duck', name: '小鸭', tip: '扁扁的嘴巴' },
    { key: 'tiger', name: '小老虎', tip: '圆耳朵，脸上有花纹' },
    { key: 'frog', name: '小青蛙', tip: '两只鼓鼓的眼睛' },
    { key: 'penguin', name: '企鹅', tip: '短短的翅膀，肚子圆圆' },
    { key: 'owl', name: '猫头鹰', tip: '两只大眼睛，头顶有角' },
    { key: 'apple', name: '苹果', tip: '圆圆的，顶上有一片叶子' },
    { key: 'star', name: '星星', tip: '五个尖尖的角' },
    { key: 'leaf', name: '树叶', tip: '有一根叶脉' },
    { key: 'cup', name: '杯子', tip: '上宽下窄' },
    { key: 'ball', name: '皮球', tip: '圆溜溜的' },
    { key: 'fish', name: '小鱼', tip: '有尾巴和鳍' },
    { key: 'flower', name: '小花', tip: '花瓣围成一圈' },
    { key: 'hat', name: '帽子', tip: '宽宽的帽檐' },
    { key: 'book', name: '书本', tip: '中间有一条书脊' },
    { key: 'moon', name: '月亮', tip: '弯弯的像小船' },
    { key: 'tree', name: '大树', tip: '下面有树干' },
    { key: 'car', name: '小车', tip: '底下有两个轮子' },
    { key: 'banana', name: '香蕉', tip: '弯弯的长条，像月亮又像小船' },
    { key: 'grape', name: '葡萄', tip: '一颗一颗小圆果，挤在一起' },
    { key: 'pear', name: '梨', tip: '上小下大的果子' },
    { key: 'orange', name: '橙子', tip: '圆圆的果子上顶着小叶子' },
    { key: 'watermelon', name: '西瓜', tip: '大大的圆果子' },
    { key: 'bus', name: '公共汽车', tip: '长长方方的，有很多窗户' },
    { key: 'drum', name: '小鼓', tip: '圆圆的鼓面，两边能敲' },
    { key: 'piano', name: '钢琴', tip: '一排黑白琴键' },
    { key: 'flute', name: '笛子', tip: '细细长长的管子上有一排小孔' },
    { key: 'guitar', name: '吉他', tip: '像大梨的琴身，拖着长琴颈' },
    { key: 'cake', name: '蛋糕', tip: '底下是盘子，顶上有小蜡烛' },
    { key: 'badge', name: '徽章', tip: '中间有星星的小奖章' },
    { key: 'fork', name: '叉子', tip: '一头有尖齿，用来叉食物' },
    { key: 'plate', name: '盘子', tip: '扁扁的圆盘子' },
    { key: 'brush', name: '牙刷', tip: '一头有一撮小刷毛' },
    { key: 'shoe', name: '鞋子', tip: '穿上脚，底下有鞋底' },
    { key: 'button', name: '纽扣', tip: '小小的圆片，中间有两四个小孔' },
    { key: 'towel', name: '毛巾', tip: '方方的软布片' },
    { key: 'seed', name: '种子', tip: '小小的椭圆颗粒' },
    { key: 'sprout', name: '嫩芽', tip: '两片小叶子从土里钻出来' },
    { key: 'sun', name: '太阳', tip: '圆圆的，周围有光芒' },
    { key: 'cloud', name: '云朵', tip: '一团蓬蓬的软云' },
    { key: 'snail', name: '蜗牛', tip: '背着螺旋小房子，慢慢爬' },
    { key: 'turtle', name: '乌龟', tip: '背着硬壳，四条短腿' },
    { key: 'seal', name: '海豹', tip: '滑溜溜的身体，鳍状四肢' },
    { key: 'whale', name: '鲸鱼', tip: '大大的尾巴，住在海里' },
    { key: 'dolphin', name: '海豚', tip: '弯弯的背鳍，嘴巴像在笑' },
    { key: 'crab', name: '螃蟹', tip: '横着走，两只大钳子' },
    { key: 'octopus', name: '章鱼', tip: '圆圆的头，很多触手' },
    { key: 'ant', name: '蚂蚁', tip: '小小的身子，分三节' },
    { key: 'butterfly', name: '蝴蝶', tip: '两对大翅膀，有触角' },
    { key: 'bee', name: '蜜蜂', tip: '嗡嗡飞，身上有条纹' },
    { key: 'bat', name: '蝙蝠', tip: '倒挂着睡觉，用翅膀飞' },
    { key: 'kangaroo', name: '袋鼠', tip: '有育儿袋，跳着走' },
    { key: 'camel', name: '骆驼', tip: '背上有驼峰' },
    { key: 'giraffe', name: '长颈鹿', tip: '脖子特别特别长' },
    { key: 'elephant', name: '大象', tip: '长长的鼻子，大耳朵' },
    { key: 'horse', name: '马', tip: '跑得快，有鬃毛尾巴' },
    { key: 'cow', name: '奶牛', tip: '身上有花斑' },
    { key: 'sheep', name: '绵羊', tip: '浑身卷卷的毛' },
    { key: 'crocodile', name: '鳄鱼', tip: '长长的大嘴巴，爬在地上' },
    { key: 'lizard', name: '蜥蜴', tip: '细细长长的身体' },
    { key: 'duck', name: '小鸭', tip: '扁扁的嘴巴，脚上有蹼' }
  ];

  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  var WHO_QS = ['它是谁的影子？', '这道影子属于谁？', '猜猜看，这是哪位朋友留下的影子？', '影子猜一猜：它本来是什么？'];

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    return {
      pool: tier === 0 ? POOL.slice(0, 14) : POOL,
      choices: tier === 0 ? 3 : (tier === 1 ? 4 : 6),
      questions: 3 + tier + Math.floor(step / 4),   // 3 ~ 8 题
      showTip: tier === 2
    };
  }

  P.Games.shadow = {
    stages: [
      { name: '灯光初现', band: '3—4 岁', goal: '观察常见动物和物品的剪影，说特征' },
      { name: '影子剧场', band: '4—5 岁', goal: '在 4 个选项中根据轮廓推理' },
      { name: '影子侦探', band: '5—6 岁', goal: '6 选 1，结合特征线索仔细观察' }
    ],
    render: function (root, api, level) {
      var U = P.UI, S = P.Store;
      var cfg = config(level);
      var q = 0, right = 0, cur = null;
      var seenInLevel = {};
      root.innerHTML = api.shell('影子猜猜猜', '', '0 / ' + cfg.questions + ' 题', level, 'shadow');

      function makeOne() {
        var item = cfg.pool[Math.floor(Math.random() * cfg.pool.length)];
        var others = shuffle(cfg.pool.filter(function (x) { return x.key !== item.key; })).slice(0, cfg.choices - 1);
        return {
          item: item,
          options: shuffle([item].concat(others))
        };
      }

      function next() {
        if (q >= cfg.questions) {
          api.finish('shadow', level, '本关认出 ' + right + ' 个影子，观察真仔细！');
          return;
        }
        var tries = 0;
        do { cur = makeOne(); tries += 1; }
        while (seenInLevel[cur.item.key] && tries < 24);
        seenInLevel[cur.item.key] = 1;
        draw();
      }

      function draw() {
        var cols = (cfg.choices === 6 || cfg.choices === 3) ? 'choice-grid-3' : 'choice-grid-4';
        var html = '<div class="silhouette" style="width:110px;height:110px;">' + P.Art.get(cur.item.key) + '</div>'
          + '<div class="prompt">' + WHO_QS[Math.floor(Math.random() * WHO_QS.length)] + '</div>'
          + (cfg.showTip ? '<div class="muted small">线索：' + cur.item.tip + '</div>' : '')
          + '<div class="choice-grid ' + cols + '">';
        cur.options.forEach(function (o, i) {
          html += '<button type="button" class="choice" data-act="pick" data-arg="' + i + '">' + o.name + '</button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick') { return; }
        var o = cur.options[Number(arg)];
        if (o.key === cur.item.key) {
          right += 1;
          q += 1;
          api.say('猜对啦！是' + o.name + '，' + o.tip + '。');
          next();
        } else {
          api.say('这是' + o.name + '的影子吗？再看看轮廓，或者读读线索。');
        }
      });

      next();
    }
  };
})(window);
