/* 亲子任务卡 · 30 关：30 张原创亲子任务，覆盖自理、运动、阅读、情绪、家务、自然、社交、艺术 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var CARDS = [
    { icon: 'clap',  text: '和爸爸妈妈一起拍手 10 下' },
    { icon: 'jump',  text: '原地双脚跳 10 下，一起数数' },
    { icon: 'read',  text: '一起读一本喜欢的绘本' },
    { icon: 'water', text: '自己倒一杯水，慢慢喝完' },
    { icon: 'tidy',  text: '把玩具送回自己的家' },
    { icon: 'hug',   text: '给家人一个大大的拥抱' },
    { icon: 'clap',  text: '拍手玩「你拍一我拍一」' },
    { icon: 'jump',  text: '学小兔子双脚跳到门口再回来' },
    { icon: 'read',  text: '给爸爸妈妈讲今天最开心的一件事' },
    { icon: 'water', text: '饭前认真洗一次手，唱完一首洗手歌' },
    { icon: 'tidy',  text: '自己把小鞋子摆整齐' },
    { icon: 'hug',   text: '对家人说一句「谢谢你」' },
    { icon: 'clap',  text: '听爸爸妈妈拍 3 下，照着拍出来' },
    { icon: 'jump',  text: '和家人一起做 5 次轻轻的下蹲' },
    { icon: 'read',  text: '一起看图猜一猜故事里会发生什么' },
    { icon: 'water', text: '自己拿勺子或筷子吃完一顿饭' },
    { icon: 'tidy',  text: '把绘本按大小排回书架' },
    { icon: 'hug',   text: '和爸爸妈妈轮流说「我今天喜欢……」' },
    { icon: 'clap',  text: '一起数 1 到 20，每数一个数拍一下手' },
    { icon: 'jump',  text: '在原地轻轻转个圈，感受一下平衡' },
    { icon: 'read',  text: '给绘本起一个新名字，说说理由' },
    { icon: 'water', text: '自己穿好外套，分清左右袖子' },
    { icon: 'tidy',  text: '整理自己的小书包，检查水杯' },
    { icon: 'hug',   text: '问问家人今天累不累，帮揉揉肩膀' },
    { icon: 'clap',  text: '和家人玩「先拍手再跺脚」的指令游戏' },
    { icon: 'jump',  text: '单脚站 5 秒，换另一只脚试一试' },
    { icon: 'read',  text: '把今天的一件小事画成画，讲给家人听' },
    { icon: 'water', text: '给家里的植物浇一点点水，观察叶子' },
    { icon: 'tidy',  text: '当一次「整理小达人」，收拾一张桌子' },
    { icon: 'hug',   text: '和家人一起定明天的小计划，说好各做一件事' }
  ];

  P.Games.taskcard = {
    stages: [
      { name: '我的小事情', band: '3—4 岁', goal: '生活自理、简单动作与亲子陪伴' },
      { name: '和家人一起', band: '4—5 岁', goal: '倾听表达、轮流合作与规则意识' },
      { name: '小小责任人', band: '5—6 岁', goal: '任务意识、关心他人与独立完成' }
    ],
    render: function (root, api, level) {
      var U = P.UI, S = P.Store;
      var idx = level - 1;
      var card = CARDS[idx];
      var key = 'task-' + level;
      root.innerHTML = api.shell('亲子任务卡', '', '今日 ' + (S.isTaskDone(key) ? '已打卡' : '待打卡'), level, 'taskcard');

      function draw() {
        var done = S.isTaskDone(key);
        var html = '<div class="card-task">'
          + '<div class="card-task-icon">' + P.Art.get(card.icon) + '</div>'
          + '<div class="card-task-text">' + card.text + '</div>'
          + '<span class="badge">' + (done ? '✓ 今天已完成' : '第 ' + level + ' 张任务卡') + '</span>'
          + '</div>'
          + '<div class="row center gap-top">'
          + U.btn(done ? '再打一次卡' : '完成打卡', 'finish-task', key, 'pill-dark')
          + '</div>';
        api.stage().innerHTML = html;
        api.score(done ? '已打卡' : '待打卡');
      }

      U.bind(api.stage(), function (act) {
        if (act !== 'finish-task') { return; }
        S.taskDone(key);
        api.say('盖章成功！记得把这份快乐讲给家人听。');
        api.finish('taskcard', level, '完成「' + card.text + '」！亲子陪伴比打卡更重要。');
      });

      draw();
    }
  };
})(window);
