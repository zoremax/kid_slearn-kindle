/* 工程车工地 · 30 关：认识工程车、用途匹配、施工顺序、工地安全（科学·工程车主题） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var CARS = [
    { key: 'excavator', name: '挖掘机', site: true,  task: '挖土、挖坑、把土装上车', where: '建筑工地' },
    { key: 'bulldozer', name: '推土机', site: true,  task: '把泥土和石头推平', where: '建筑工地' },
    { key: 'crane',     name: '吊车',   site: true,  task: '吊起很重的东西，盖高楼', where: '建筑工地' },
    { key: 'mixer',     name: '搅拌车', site: true,  task: '边转边搅拌水泥，送到工地', where: '建筑工地' },
    { key: 'roller',    name: '压路机', site: true,  task: '把刚铺好的路面压平压紧', where: '修路现场' },
    { key: 'dumptruck', name: '翻斗车', site: true,  task: '装满沙石，车斗翘起来倒下', where: '工地与砂石场' },
    { key: 'forklift',  name: '叉车',   site: true,  task: '用大叉子把货物举起放好', where: '仓库与码头' },
    { key: 'firetruck', name: '消防车', site: false, task: '灭火救人，拉着警笛赶去火场', where: '消防站' },
    { key: 'ambulance', name: '救护车', site: false, task: '把生病的人快速送到医院', where: '医院' },
    { key: 'sprinkler', name: '洒水车', site: false, task: '洒水冲洗马路，给花坛浇水', where: '马路与公园' },
    { key: 'tractor',   name: '拖拉机', site: false, task: '在田里耕地，帮农民伯伯拉东西', where: '农田' }
  ];
  var SITE = CARS.filter(function (c) { return c.site; });
  var HELP = CARS.filter(function (c) { return !c.site; });
  var SAFETY = [
    { q: '进工地要先戴好什么？', opts: ['安全帽', '太阳镜', '耳机'], a: '安全帽' },
    { q: '大吊车吊东西时，应该站在哪里？', opts: ['吊臂正下方', '安全线以外', '车轮胎旁边'], a: '安全线以外' },
    { q: '挖掘机工作时，可以跑过去看吗？', opts: ['可以靠近摸', '离远一点看', '从铲斗下钻过'], a: '离远一点看' },
    { q: '压路机在压路，小朋友应该？', opts: ['跟在后面跑', '站在路边等', '去摸滚轮'], a: '站在路边等' },
    { q: '工地上的沙石堆，能不能爬上去玩？', opts: ['能爬', '不能，会滑倒', '一个人爬可以'], a: '不能，会滑倒' },
    { q: '看到搅拌车在转筒，应该怎么做？', opts: ['把手伸进转筒', '站远一点看', '爬到车顶上看'], a: '站远一点看' },
    { q: '消防车响着警笛开过来，行人应该？', opts: ['靠边让路', '跟在车后面跑', '站在路中间看'], a: '靠边让路' },
    { q: '工地上散落的钉子和木条，应该？', opts: ['拿起来玩', '绕开走，请大人处理', '踩过去'], a: '绕开走，请大人处理' },
    { q: '救护车鸣笛时，为什么要给它让路？', opts: ['因为它在救人，时间很宝贵', '因为它开得慢', '为了跟它比赛'], a: '因为它在救人，时间很宝贵' },
    { q: '工地的深坑旁边，可以怎么做？', opts: ['趴在边上往下看', '离远一点，不靠近', '跳过去试试'], a: '离远一点，不靠近' },
    { q: '参观工地结束时，正确的做法是？', opts: ['随手拿一把工具回家', '跟紧大人，从入口有序离开', '多待一会儿再走'], a: '跟紧大人，从入口有序离开' },
    { q: '看到别人把头盔忘在工地上，应该？', opts: ['戴着自己玩', '交给大人或工地工作人员', '扔掉'], a: '交给大人或工地工作人员' },
    { q: '洒水车一边洒水一边放音乐，我们应该？', opts: ['在旁边小心走过，不追逐水柱', '跑到水柱下面玩', '踩水坑溅别人一身'], a: '在旁边小心走过，不追逐水柱' },
    { q: '叉车举着货物经过，应该？', opts: ['跟着货物走', '离它远一点，不从货物下面穿过', '帮它扶着货物'], a: '离它远一点，不从货物下面穿过' },
    { q: '在工地的围栏外面，可以做什么？', opts: ['安静地看看里面在做什么', '翻进围栏里近距离看', '摇围栏玩'], a: '安静地看看里面在做什么' },
    { q: '看到工程车倒车时「滴滴滴」响，应该？', opts: ['马上离它远一点', '站在车后面看它倒车', '拍打车窗提醒司机'], a: '马上离它远一点' },
    { q: '工地出入口人和车都很多，应该？', opts: ['牵好大人的手，注意来往车辆', '自己跑来跑去', '蹲在车轮边玩'], a: '牵好大人的手，注意来往车辆' },
    { q: '拖拉机在田里耕地，可以爬上去吗？', opts: ['不能，想坐要请大人帮忙', '趁司机不注意爬上去', '坐在车斗边上荡腿'], a: '不能，想坐要请大人帮忙' },
    { q: '在工地捡到护目镜，应该？', opts: ['交给大人或工作人员', '戴着自己玩', '用来装沙子'], a: '交给大人或工作人员' },
    { q: '下雨天工地地面会很滑，应该？', opts: ['绕开工地走，小心路滑', '在泥水里踩着玩', '滑着玩试试看'], a: '绕开工地走，小心路滑' },
    { q: '工地上有很多电线，应该？', opts: ['远远绕开，更不能用手碰', '拿来当跳绳', '扯着玩'], a: '远远绕开，更不能用手碰' },
    { q: '看到小旗子和警示牌围起来的地方，应该？', opts: ['知道那里危险，绕着走', '钻进去探险', '把旗子拔下来'], a: '知道那里危险，绕着走' },
    { q: '工程车的大轮子比你还高，应该？', opts: ['不攀爬，离远一点', '爬上去坐着', '躲到轮子后面玩捉迷藏'], a: '不攀爬，离远一点' },
    { q: '想参观工地，正确的做法是？', opts: ['请大人带着，戴好安全帽再进去', '自己偷偷溜进去', '翻墙进去看'], a: '请大人带着，戴好安全帽再进去' }
  ];

  /* 问句变体 */
  var NAME_QS = ['这辆车叫什么名字？', '看看这位工程车朋友，它叫什么？', '工地里来了这位车，你知道它的名字吗？',
    '仔细看这辆车，说出它的名字。', '它的样子好特别！它是谁？', '车队点名啦，报到的是哪一辆？'];
  var WORKSITE_QS = ['哪一辆正在工地干活？', '下面哪辆车是工地里工作的？', '哪一位是工地工程车？'];
  var NOTSITE_QS = ['哪一辆「不是」工地里的工程车？', '哪一位是来救援或干别的活的？找出它。', '找出不属于工地的那辆车。'];
  var TASK_QS = ['要「{v}」，该派哪辆车？', '工地需要「{v}」，谁最合适？', '请派一位会「{v}」的车去。'];
  var USE_QS = ['看这辆车，它是用来做什么的？', '这位工程车朋友的本领是什么？', '它是负责哪项工作的？',
    '它会干哪件事？选出它的拿手活。'];
  var WHERE_QS = ['{n}平时停在哪里？', '{n}的「家」在哪里？', '{n}完成任务后会回到哪里？', '{n}下班以后回哪儿？'];

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function optOf(items) { return items.map(function (c) { return { label: c.name, icon: c.key }; }); }

  function makeQ(tier) {
    var modes = tier === 0 ? ['name', 'worksite', 'use']
      : (tier === 1 ? ['name', 'task', 'use', 'worksite', 'where']
        : ['task', 'order', 'use', 'safety', 'where', 'worksite']);
    var mode = L.pick(modes);

    if (mode === 'safety') {
      var s = L.pick(SAFETY);
      return { mode: mode, prompt: L.pick(['工地安全小考题：' + s.q, '安全第一！' + s.q, s.q]),
        opts: L.shuffle(s.opts).map(function (x) { return { label: x }; }), answer: s.a };
    }
    if (mode === 'name') {
      var d = L.pick(CARS);
      var others = L.sample(CARS.filter(function (c) { return c !== d; }), 3);
      return { mode: mode, prompt: L.pick(NAME_QS), art: d.key,
        opts: L.shuffle(optOf([d].concat(others))), answer: d.name };
    }
    if (mode === 'where') {
      var w0 = L.pick(CARS);
      var whs = L.sample(CARS.filter(function (c) { return c !== w0; }), 2);
      return { mode: mode, prompt: L.say(L.pick(WHERE_QS), { n: w0.name }), art: w0.key,
        opts: L.shuffle([{ label: w0.where }].concat(whs.map(function (c) { return { label: c.where }; }))),
        answer: w0.where };
    }
    if (mode === 'worksite') {
      var askNot = tier >= 1 && L.rand(2) === 0;
      if (askNot) {
        var h = L.pick(HELP);
        var sites = L.sample(SITE, 2);
        return { mode: mode, prompt: L.pick(NOTSITE_QS),
          opts: L.shuffle(optOf([h].concat(sites))), answer: h.name };
      }
      var w = L.pick(SITE);
      var hs = L.sample(HELP, 2);
      return { mode: mode, prompt: L.pick(WORKSITE_QS),
        opts: L.shuffle(optOf([w].concat(hs))), answer: w.name };
    }
    if (mode === 'task') {
      var t = L.pick(SITE);
      var wrong = L.sample(SITE.filter(function (c) { return c !== t; }), 2);
      return { mode: mode, prompt: L.say(L.pick(TASK_QS), { v: t.task }),
        opts: L.shuffle(optOf([t].concat(wrong))), answer: t.name };
    }
    if (mode === 'use') {
      var u = L.pick(CARS);
      var w2 = L.sample(CARS.filter(function (c) { return c !== u; }), 2);
      return { mode: mode, prompt: L.pick(USE_QS), art: u.key,
        opts: L.shuffle([{ label: u.task }].concat(w2.map(function (c) { return { label: c.task }; }))),
        answer: u.task };
    }
    /* order：两步施工顺序 */
    var pairs = [
      ['excavator', 'dumptruck', '挖一个坑', '把挖出来的土运走'],
      ['bulldozer', 'roller', '把地面推平', '把路面压结实'],
      ['excavator', 'mixer', '挖好地基', '把搅拌好的水泥送过来'],
      ['crane', 'roller', '把钢梁吊上去', '把新铺的路面压平'],
      ['crane', 'dumptruck', '吊起建筑垃圾', '把垃圾运离工地'],
      ['forklift', 'dumptruck', '把货物码放整齐', '把剩下的包装运走'],
      ['bulldozer', 'dumptruck', '推平松软的土', '运走多余的土'],
      ['excavator', 'forklift', '把材料从车上挖下来', '用大叉子码放到架子上'],
      ['sprinkler', 'roller', '给路面洒水降尘', '把路面压平压实'],
      ['dumptruck', 'bulldozer', '把土运到工地上', '把土堆推平整']
    ];
    var pair = L.pick(pairs);
    var first = L.rand(2) === 0;
    var want = CARS.filter(function (c) { return c.key === (first ? pair[0] : pair[1]); })[0];
    var other = CARS.filter(function (c) { return c.key === (first ? pair[1] : pair[0]); })[0];
    var extra = L.pick(HELP);
    return { mode: mode, prompt: '施工顺序：先「' + pair[2] + '」，再「' + pair[3] + '」。'
        + (first ? '第一步' : '第二步') + '该派哪辆车？',
      opts: L.shuffle(optOf([want, other, extra])), answer: want.name };
  }

  P.Games.vehicle = {
    stages: [
      { name: '认识工程车', band: '3—4 岁', goal: '叫出挖掘机、推土机等常见车辆的名字' },
      { name: '车辆与任务', band: '4—5 岁', goal: '说出每辆车干什么，分清工地车与救援车' },
      { name: '小小指挥员', band: '5—6 岁', goal: '安排施工先后顺序，记住工地安全规则' }
    ],
    _testMake: makeQ,
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); }, null, 'vehicle');
      root.innerHTML = api.shell('工程车工地', '', '0 / ' + total + ' 题', level, 'vehicle');

      function next() {
        if (q >= total) {
          api.finish('vehicle', level, '本关答对 ' + right + ' 题，工程调度得有模有样！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) { html += '<div class="art-box" style="width:96px;height:96px;">' + P.Art.get(cur.art) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', cur.mode === 'use' ? 2 : 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('派对啦！工程顺利进行～');
          next();
        } else {
          api.say('再想想这辆车的本领，换一辆试试。');
        }
      });
      next();
    }
  };
})(window);
