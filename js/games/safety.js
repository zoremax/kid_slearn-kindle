/* 安全小卫士 · 30 关：生活安全判断与自我保护（健康·安全知识与自我保护） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var CASES = [
    { text: '过马路时先看红绿灯，走斑马线', safe: true, icon: 'safety', why: '红灯停、绿灯行，走斑马线最安全。' },
    { text: '用手去抠墙上的插座孔', safe: false, icon: 'safety', why: '插座有电，绝对不能用手或物品去碰。' },
    { text: '吃饭前认真把小手洗干净', safe: true, icon: 'water', why: '洗手能赶走细菌，肚子不疼。' },
    { text: '在楼梯上追着同学跑上跑下', safe: false, icon: 'jump', why: '楼梯容易摔跤，要慢慢走、扶栏杆。' },
    { text: '坐汽车时系好安全带', safe: true, icon: 'car', why: '安全带能在急刹车时保护我们。' },
    { text: '把小珠子塞进鼻孔里玩', safe: false, icon: 'ball', why: '小东西不能放进鼻子、耳朵和嘴里。' },
    { text: '拿火柴或打火机玩火', safe: false, icon: 'star', why: '火很危险，要请大人来点。' },
    { text: '发生火灾时弯腰捂住口鼻，走安全出口', safe: true, icon: 'safety', why: '烟往上飘，弯腰低走更容易逃生。' },
    { text: '陌生人说给糖吃，让你跟他走', safe: false, icon: 'hug', why: '不能跟陌生人走，要先告诉爸爸妈妈。' },
    { text: '记住爸爸妈妈的电话号码和家庭住址', safe: true, icon: 'badge', why: '迷路时能把信息告诉警察或工作人员。' },
    { text: '独自一人到河边或池塘边玩水', safe: false, icon: 'water', why: '玩水一定要有大人陪着。' },
    { text: '上下楼梯靠右走，扶着栏杆', safe: true, icon: 'safety', why: '靠右慢行，不会撞到别人。' },
    { text: '用湿手去插电器的插头', safe: false, icon: 'water', why: '水会导电，手干的时候再碰电器。' },
    { text: '吃水果前先洗干净', safe: true, icon: 'apple', why: '洗干净再吃，不容易肚子疼。' },
    { text: '自己搬凳子去够桌上的热水壶倒水', safe: false, icon: 'cup', why: '热水会烫伤，请大人帮忙倒。' },
    { text: '不把家里地址告诉不认识的人', safe: true, icon: 'badge', why: '保护家庭信息，是保护自己的好办法。' },
    { text: '皮球滚到马路上，立刻跑过去捡', safe: false, icon: 'ball', why: '马路上车多，要请大人帮忙，不能猛跑。' },
    { text: '坐电动车时戴好安全头盔', safe: true, icon: 'safety', why: '头盔能保护脑袋。' },
    { text: '把药片当糖果偷偷吃', safe: false, icon: 'apple', why: '药只能按大人的吩咐吃。' },
    { text: '打雷时站到大树底下躲雨', safe: false, icon: 'tree', why: '大树容易引雷，要尽快进屋。' },
    { text: '地震时护住头，躲到结实的桌子下面', safe: true, icon: 'safety', why: '先护头避险，震动停了再有序撤离。' },
    { text: '拿剪刀对着别人比划', safe: false, icon: 'shape', why: '剪刀尖利，用完要合起来放好。' },
    { text: '用完剪刀合起来，放回原来的地方', safe: true, icon: 'tidy', why: '工具放好，下次用也安全。' },
    { text: '爬到阳台栏杆上往下看', safe: false, icon: 'jump', why: '阳台不能攀爬，非常危险。' },
    { text: '迷路后找穿制服的警察或商场工作人员帮忙', safe: true, icon: 'badge', why: '穿制服的工作人员可以帮忙联系家人。' },
    { text: '把塑料袋套在头上玩', safe: false, icon: 'hat', why: '塑料袋会闷住呼吸，绝对不能套头。' },
    { text: '走路时专心看路，不边走边猛跑', safe: true, icon: 'safety', why: '慢慢走，看清周围才不会撞到。' },
    { text: '随便尝陌生人递来的饮料', safe: false, icon: 'cup', why: '不吃不喝陌生人给的东西。' },
    { text: '闻到烟味发现起火，马上离开并大声告诉大人', safe: true, icon: 'safety', why: '先撤离、再呼救，不躲进柜子。' },
    { text: '独自在家时给不认识的人开门', safe: false, icon: 'hug', why: '不开门，先告诉爸爸妈妈。' },
    { text: '每天早晚认真刷牙', safe: true, icon: 'brush', why: '早晚刷牙，牙齿才健康。' },
    { text: '把小零件塞进嘴巴里含着玩', safe: false, icon: 'button', why: '小零件可能吞下去卡住喉咙，非常危险。' },
    { text: '吃完东西漱漱口，不给细菌留下食物', safe: true, icon: 'cup', why: '保持口腔干净，不容易蛀牙。' },
    { text: '在汽车旁边蹲着玩捉迷藏', safe: false, icon: 'car', why: '司机看不到蹲着的小朋友，非常危险。' },
    { text: '坐车时不把头和手伸出窗外', safe: true, icon: 'car', why: '车窗外有来往的车辆和树枝，要坐好。' },
    { text: '雷雨天在有水的地方玩耍', safe: false, icon: 'water', why: '雷雨天水边容易触电，要回到屋里。' },
    { text: '台风天留在家中，不出门乱跑', safe: true, icon: 'cloud', why: '大风大雨天待在安全的室内最稳妥。' },
    { text: '把铅笔含在嘴里走来走去', safe: false, icon: 'book', why: '含着笔跑容易戳到嘴和喉咙。' },
    { text: '用完胶水和剪刀，及时收拾好', safe: true, icon: 'tidy', why: '工具归位，桌角不伤人。' },
    { text: '对着别人的耳朵大声尖叫', safe: false, icon: 'clap', why: '大声喊叫会伤耳朵，也吓到别人。' },
    { text: '运动前先做热身，活动开手脚', safe: true, icon: 'jump', why: '热身让身体准备好，不容易拉伤。' },
    { text: '肚子饿了就随手捡地上的东西吃', safe: false, icon: 'leaf', why: '地上的东西有细菌，不能放进嘴里。' },    { text: '发现家人摔倒了，马上喊大人来帮忙', safe: true, icon: 'hug', why: '大声呼救是帮助家人最快的办法。' },
    { text: '在电梯里蹦蹦跳跳按亮所有按钮', safe: false, icon: 'jump', why: '电梯里要安静站好，乱按会出故障。' },
    { text: '出门前和爸爸妈妈说好去哪里、和谁玩', safe: true, icon: 'badge', why: '让家人知道你的位置，才好保护你。' },
    { text: '把伞当武器和小朋友对打', safe: false, icon: 'hat', why: '伞尖容易戳伤眼睛，不能当玩具打闹。' },
    { text: '雨天穿防滑鞋，慢慢走不奔跑', safe: true, icon: 'shoe', why: '湿滑路面慢慢走，不容易摔跤。' },
    { text: '把自己反锁在卫生间里玩', safe: false, icon: 'tidy', why: '反锁容易被困，家里要留人知道你在哪。' },
    { text: '滑滑梯时排队，一个一个滑', safe: true, icon: 'jump', why: '排队不推挤，大家玩得都开心。' },
    { text: '站在旋转门或玻璃门前面玩', safe: false, icon: 'car', why: '门会突然转动夹到人，不要停留。' },
    { text: '和大人一起过马路，牵着大人的手', safe: true, icon: 'hug', why: '牵住大人的手，过马路最放心。' },
    { text: '燃放烟花或爆竹', safe: false, icon: 'star', why: '烟花会炸伤手和眼睛，只能远远看大人放。' },
    { text: '看到地上有玻璃碎片，告诉大人来清理', safe: true, icon: 'safety', why: '不自己碰碎玻璃，请大人戴手套处理。' },
    { text: '把遥控器或手机放进水杯里泡着玩', safe: false, icon: 'cup', why: '电器进水会坏，还可能漏电。' },
    { text: '小睡的时候盖好被子，不蒙着头', safe: true, icon: 'moon', why: '蒙头睡觉呼吸不畅，露出脸来睡得香。' },
    { text: '拿别人家窗台上的花盆往下扔', safe: false, icon: 'flower', why: '高空抛物会砸伤路人，绝对不可以。' },
    { text: '见到宠物先问主人，再轻轻摸', safe: true, icon: 'rabbit', why: '先征得同意再摸，对宠物和自己都好。' },
    { text: '追着正在吃东西的狗抢它嘴里的食物', safe: false, icon: 'ball', why: '动物护食会咬人，不要去碰它的食物。' },
    { text: '排队喝水时不推挤前面的小朋友', safe: true, icon: 'water', why: '慢慢排队，杯子和人都安全。' },
    { text: '在草丛里光着脚跑来跑去', safe: false, icon: 'leaf', why: '草丛里有虫子和尖刺，要穿好鞋子。' },
    { text: '闻到燃气味，马上告诉大人并开窗', safe: true, icon: 'safety', why: '燃气泄漏很危险，第一时间告诉大人。' },
    { text: '把充电中的手机线含在嘴里', safe: false, icon: 'brush', why: '充电线不能放嘴里，有触电危险。' }
  ];

  function config(n) {
    var tier = n <= 10 ? 0 : (n <= 20 ? 1 : 2);
    var step = (n - 1) % 10;
    return {
      pool: CASES.slice(0, tier === 0 ? 16 : (tier === 1 ? 38 : CASES.length)),
      questions: 3 + tier + Math.floor(step / 4)   // 3 ~ 8 题
    };
  }

  P.Games.safety = {
    stages: [
      { name: '安全小眼睛', band: '3—4 岁', goal: '分清常见的安全与危险行为' },
      { name: '我会保护自己', band: '4—5 岁', goal: '识别用电、用水、交通与陌生人风险' },
      { name: '应急小卫士', band: '5—6 岁', goal: '了解火灾、地震、迷路时的正确做法' }
    ],
    render: function (root, api, level) {
      var cfg = config(level);
      var list = cfg.pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, cfg.questions);
      var q = 0, right = 0, cur = null;
      root.innerHTML = api.shell('安全小卫士', '', '0 / ' + cfg.questions + ' 题', level, 'safety');

      function next() {
        if (q >= cfg.questions) {
          api.finish('safety', level, '本关答对 ' + right + ' 题，学会保护自己啦！');
          return;
        }
        cur = list[q];
        draw();
      }

      function draw() {
        var html = '<div style="width:68px;height:68px;">' + P.Art.get(cur.icon) + '</div>'
          + '<div class="prompt">' + cur.text + '</div>'
          + '<div class="choice-grid">'
          + '<button type="button" class="choice" data-act="answer" data-arg="1">✓ 这样做安全</button>'
          + '<button type="button" class="choice" data-act="answer" data-arg="0">✗ 这样很危险</button>'
          + '</div>';
        api.stage().innerHTML = html;
        api.score(right + ' / ' + cfg.questions + ' 题');
      }

      P.UI.bind(api.stage(), function (act, arg) {
        if (act !== 'answer') { return; }
        var safe = arg === '1';
        q += 1;
        if (safe === cur.safe) {
          right += 1;
          api.say('判断正确！' + cur.why);
        } else {
          api.say('要记住哦：' + cur.why);
        }
        next();
      });

      next();
    }
  };
})(window);
