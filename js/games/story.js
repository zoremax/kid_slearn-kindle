/* 故事排排坐 · 30 关：把生活事件按先后排好，发展叙事与逻辑思维（语言·前阅读） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var STORIES = [
    { name: '认真洗手', steps: [
      ['water', '打开水龙头'], ['cup', '打一点肥皂'], ['clap', '搓搓手心手背'], ['water', '冲干净泡沫'], ['tidy', '用毛巾擦干']
    ]},
    { name: '种下一粒种子', steps: [
      ['tidy', '挖一个小坑'], ['leaf', '放进种子'], ['tidy', '轻轻盖上土'], ['water', '浇一点水'], ['leaf', '等它慢慢发芽']
    ]},
    { name: '快乐的一天', steps: [
      ['hug', '起床穿衣服'], ['water', '刷牙洗脸'], ['apple', '吃香香的早餐'], ['book', '背上小书包'], ['car', '去幼儿园']
    ]},
    { name: '去小铺买东西', steps: [
      ['cup', '带好零钱'], ['apple', '挑选喜欢的商品'], ['shop', '走到收银台'], ['star', '付钱找零'], ['tidy', '拿好袋子回家']
    ]},
    { name: '一起读绘本', steps: [
      ['book', '从书架拿一本书'], ['book', '翻开第一页'], ['read', '看看图画'], ['hug', '听家人讲故事'], ['book', '轻轻合上书']
    ]},
    { name: '安全过马路', steps: [
      ['safety', '走到斑马线'], ['clock', '看看红绿灯'], ['safety', '红灯停一停'], ['safety', '绿灯再走'], ['hug', '安全到对面']
    ]},
    { name: '生日快乐', steps: [
      ['cake', '点上小蜡烛'], ['star', '闭眼许个愿'], ['clap', '一口气吹灭'], ['cake', '切下第一块'], ['hug', '分给家人朋友']
    ]},
    { name: '下雨啦', steps: [
      ['moon', '天空变暗了'], ['water', '下起雨来'], ['hat', '打开小雨伞'], ['car', '慢慢走回家'], ['tidy', '把伞收好晾干']
    ]},
    { name: '晚安时间', steps: [
      ['tidy', '收拾好玩具'], ['water', '刷牙洗脸'], ['hug', '换上睡衣'], ['read', '读一本睡前故事'], ['moon', '关灯说晚安']
    ]},
    { name: '孵出小动物', steps: [
      ['egg', '找到一颗蛋'], ['egg', '轻轻敲一敲'], ['egg', '蛋壳裂开了'], ['chick', '小动物钻出来'], ['hug', '和它打招呼']
    ]},
    { name: '做小蛋糕', steps: [
      ['apple', '准备好材料'], ['cup', '搅拌面糊'], ['cup', '倒进模具'], ['clock', '等待烘烤'], ['cake', '香喷喷出炉']
    ]},
    { name: '河边钓鱼', steps: [
      ['fish', '拿好小鱼竿'], ['water', '把线放进水里'], ['clock', '安静等一会儿'], ['fish', '拉起鱼竿'], ['cup', '把鱼放进桶里']
    ]},
    { name: '画一幅画', steps: [
      ['tidy', '铺开白纸'], ['pattern', '拿起彩笔'], ['star', '画一个太阳'], ['tree', '画一棵大树'], ['hug', '拿给家人看']
    ]},
    { name: '帮忙洗碗', steps: [
      ['tidy', '收起碗和筷子'], ['cup', '挤一点洗洁精'], ['water', '用清水冲净'], ['tidy', '擦干水珠'], ['tidy', '放回碗柜']
    ]},
    { name: '排队等候', steps: [
      ['safety', '站到队伍后面'], ['clock', '耐心慢慢等'], ['badge', '轮到自己了'], ['cup', '拿到想要的东西'], ['hug', '说一声谢谢']
    ]},
    { name: '放风筝', steps: [
      ['star', '拿出风筝'], ['jump', '跑到空地上'], ['clap', '高高举起'], ['pattern', '一边放线一边跑'], ['star', '风筝飞上天空']
    ]},
    { name: '照顾小植物', steps: [
      ['leaf', '看看叶子干了没'], ['water', '给盆里浇点水'], ['clock', '放到有阳光的地方'], ['leaf', '观察新长出的叶'], ['read', '画进观察日记']
    ]},
    { name: '收拾玩具', steps: [
      ['tidy', '把积木收进盒子'], ['tidy', '把小车摆回架子'], ['book', '把绘本放回书架'], ['tidy', '擦一擦小桌面'], ['hug', '请家人来检查']
    ]},
    { name: '学做小客人的', steps: [
      ['hug', '轻轻敲门'], ['hug', '说一句你好'], ['cup', '接过茶水说谢谢'], ['clap', '和小朋友一起玩'], ['hug', '回家时说再见']
    ]},
    { name: '泡一杯蜂蜜水', steps: [
      ['cup', '拿出干净的杯子'], ['water', '倒入温温的水'], ['cup', '加一小勺蜂蜜'], ['clap', '轻轻搅拌到化开'], ['water', '慢慢尝一口']
    ]},
    { name: '照顾小猫吃饭', steps: [
      ['shop', '拿出小猫的碗'], ['fish', '倒好猫粮'], ['water', '加一点清水'], ['clock', '等小猫慢慢吃'], ['tidy', '收碗擦干净']
    ]},
    { name: '第一次坐高铁', steps: [
      ['badge', '取好车票'], ['shop', '通过检票口'], ['bus', '找到自己的座位'], ['book', '路上看一会儿书'], ['hug', '到站下车说到了']
    ]},
    { name: '种蘑菇小实验', steps: [
      ['seed', '准备菌包'], ['tidy', '放在阴凉处'], ['water', '每天喷一点水'], ['sprout', '冒出小蘑菇'], ['read', '记录它的样子']
    ]},
    { name: '换牙了', steps: [
      ['brush', '感觉牙齿晃晃的'], ['clock', '等它自己掉下来'], ['water', '轻轻漱漱口'], ['hug', '把小牙齿收好'], ['badge', '告诉家人这个消息']
    ]},
    { name: '堆雪人', steps: [
      ['snow', '等大雪停了出门'], ['tidy', '滚一个大雪球'], ['tidy', '再滚一个小雪球'], ['s-triangle', '给它装上鼻子和眼睛'], ['hug', '和雪人合影']
    ]},
    { name: '放暑假的第一天', steps: [
      ['sun', '早上自己起床'], ['water', '洗脸刷牙'], ['read', '读一小会儿书'], ['jump', '到楼下跳绳'], ['hug', '晚上说说今天的收获']
    ]},
    { name: '骑平衡车', steps: [
      ['safety', '戴好头盔和护具'], ['car', '推出平衡车'], ['jump', '先慢慢滑行'], ['star', '试着自己转弯'], ['hug', '回家擦干净小车']
    ]},
    { name: '给奶奶捶背', steps: [
      ['hug', '请奶奶坐好'], ['clap', '把小手搓热'], ['clap', '轻轻地捶一捶'], ['hug', '问问奶奶舒不舒服'], ['water', '倒杯温水给奶奶']
    ]},
    { name: '中秋节做灯笼', steps: [
      ['star', '准备彩纸和胶水'], ['pattern', '折出灯笼的样子'], ['shape', '贴上漂亮的装饰'], ['clock', '等胶水晾干'], ['clap', '提着灯笼给家人看']
    ]},
    { name: '去医院看牙医', steps: [
      ['badge', '提前挂好号'], ['bus', '和大人坐车去医院'], ['clock', '在门口排队等候'], ['brush', '张开嘴巴让医生检查'], ['hug', '记住医生说的护牙建议']
    ]},
    { name: '收获小番茄', steps: [
      ['sprout', '看看果实变红了没'], ['tidy', '拿好小篮子'], ['leaf', '轻轻摘下红果子'], ['water', '把果子洗干净'], ['apple', '和家人一起尝一尝']
    ]}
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
      count: tier === 0 ? 3 : (tier === 1 ? 4 : 5),
      story: STORIES[(n * 3 + step) % STORIES.length]
    };
  }

  P.Games.story = {
    stages: [
      { name: '三步小故事', band: '3—4 岁', goal: '把 3 件事按先后排好，说出「先……再……」' },
      { name: '四步顺序', band: '4—5 岁', goal: '排列 4 个生活环节，理解因果与先后' },
      { name: '完整叙述', band: '5—6 岁', goal: '排列 5 个情节，试着完整讲故事' }
    ],
    render: function (root, api, level) {
      var U = P.UI;
      var cfg = config(level);
      var steps = cfg.story.steps.slice(0, cfg.count);
      var order = shuffle(steps.map(function (_, i) { return i; }));
      var chosen = [];
      root.innerHTML = api.shell('故事排排坐', '', '0 / ' + cfg.count + ' 步', level, 'story');

      function draw() {
        var html = '<div class="prompt">《' + cfg.story.name + '》先做什么，后做什么？</div>'
          + '<div class="slot-row">';
        for (var i = 0; i < cfg.count; i++) {
          if (i < chosen.length) {
            var s = steps[chosen[i]];
            html += '<button type="button" class="slot slot-filled slot-wide" data-act="undo" data-arg="' + i + '" title="点一下撤回">'
              + (i + 1) + '. ' + s[1] + '</button>';
          } else {
            html += '<div class="slot">' + (i + 1) + '</div>';
          }
        }
        html += '</div><div class="choice-grid" style="margin-top:14px;">';
        order.forEach(function (idx) {
          if (chosen.indexOf(idx) >= 0) { return; }
          var st = steps[idx];
          html += '<button type="button" class="choice" data-act="choose" data-arg="' + idx + '">'
            + '<div style="width:38px;height:38px;margin:0 auto;">' + P.Art.get(st[0]) + '</div>'
            + '<span class="small">' + st[1] + '</span></button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(chosen.length + ' / ' + cfg.count + ' 步');
      }

      function check() {
        var ok = chosen.every(function (v, i) { return v === i; });
        if (ok) {
          api.finish('story', level, '《' + cfg.story.name + '》排对啦！试着用「先……再……最后……」讲给家人听。');
          return;
        }
        var firstWrong = -1;
        for (var i = 0; i < chosen.length; i++) {
          if (chosen[i] !== i) { firstWrong = i; break; }
        }
        api.say('第 ' + (firstWrong + 1) + ' 步再想想哦，故事要从最开始发生的事讲起。');
        chosen = [];
        draw();
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'undo') {
          chosen.splice(Number(arg), 1);
          draw();
          return;
        }
        if (act !== 'choose') { return; }
        var idx = Number(arg);
        if (chosen.indexOf(idx) >= 0) { return; }
        chosen.push(idx);
        draw();
        if (chosen.length === cfg.count) { check(); }
      });

      draw();
    }
  };
})(window);
