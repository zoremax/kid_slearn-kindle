/* 太阳系漫游 · 30 关：太阳、月亮、八大行星与昼夜（科学·天文） */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};
  var L = P.Lib, U = P.UI;

  var PLANETS = [
    { name: '水星', size: 14, note: '离太阳最近的小行星' },
    { name: '金星', size: 18, note: '最热的行星' },
    { name: '地球', size: 20, note: '我们住的家，有水和生命' },
    { name: '火星', size: 16, note: '红红的星球' },
    { name: '木星', size: 32, note: '太阳系里最大的行星' },
    { name: '土星', size: 26, ring: true, note: '有漂亮的光环' },
    { name: '天王星', size: 24, note: '好像躺着在转' },
    { name: '海王星', size: 24, note: '离太阳最远的行星' }
  ];
  var ORD = ['第一', '第二', '第三', '第四', '第五', '第六', '第七', '第八'];

  /* 每条事实配多种问法；t0=true 的适合启蒙段 */
  var FACTS = [
    { v: ['有漂亮光环的是哪颗行星？', '哪颗行星戴着一圈亮亮的光环？'], a: '土星', t0: 1 },
    { v: ['太阳系里最大的行星是谁？', '谁的个头在行星中排第一？'], a: '木星', t0: 1 },
    { v: ['红红的「红色星球」是谁？', '哪颗行星看起来红红的，像生了锈？'], a: '火星', t0: 1 },
    { v: ['离太阳最近的行星是谁？', '谁离太阳最近，绕它跑得最快？'], a: '水星', t0: 1 },
    { v: ['最热的行星是谁？', '谁被厚厚的云捂着，比水星还热？'], a: '金星', t0: 1 },
    { v: ['离太阳最远的行星是谁？', '住在太阳系最边缘的蓝色行星是谁？'], a: '海王星', t0: 1 },
    { v: ['好像躺着转的是哪颗行星？', '谁像躺着的陀螺，歪着身子绕太阳转？'], a: '天王星' },
    { v: ['哪颗行星上有水、空气和我们？', '我们就住在哪颗行星上面？'], a: '地球', t0: 1 },
    { v: ['我们抬头就能看到的太阳，其实是什么？', '自己会发光发热的太阳是一颗什么星？'], a: '恒星' },
    { v: ['太阳早晨从哪个方向升起来？', '清晨，太阳从哪一边的天空爬上来？'], a: '东方' },
    { v: ['月亮自己会发光吗？', '月亮亮亮的，它的光是从哪里来的？'], a: '不会，它反射太阳的光' },
    { v: ['太阳系里一共有几颗大行星？', '绕着太阳转的大行星一共有几颗？'], a: '八颗', t0: 1 },
    { v: ['谁被称为地球的「好邻居」，绕着地球转？', '地球身边唯一的天然小伙伴是谁？'], a: '月亮', t0: 1 },
    { v: ['行星都绕着谁转圈圈？', '太阳系大家庭的中心是谁？'], a: '太阳', t0: 1 },
    { v: ['中秋节的月亮是什么形状的？', '农历十五晚上的月亮是什么样子的？'], a: '圆圆的', t0: 1 },
    { v: ['夜空里一闪一闪的小光点是什么？', '晴朗的夜晚，天上密密麻麻的小亮点是什么？'], a: '星星', t0: 1 },
    { v: ['谁的身上有个大大的红色风暴，叫「大红斑」？', '木星身上最有名的标记是什么？'], a: '木星' },
    { v: ['哪颗行星看起来是深蓝色的？', '谁的名字来自大海之神，颜色像大海？'], a: '海王星' },
    { v: ['土星的光环是由什么组成的？', '土星那一圈亮环，其实是许许多多的什么？'], a: '冰块和小石头' },
    { v: ['宇航员要飞上太空，需要乘坐什么？', '把宇航员送上天的大家伙叫什么？'], a: '火箭', t0: 1 },
    { v: ['月亮上真的有小兔子在捣药吗？', '月亮上真的住着嫦娥和玉兔吗？'], a: '没有，那是美丽的想象', t0: 1 },
    { v: ['地球绕太阳转一圈要多久？', '我们过一次生日，地球绕了太阳几圈？'], a: '一年' },
    { v: ['月亮绕地球转一圈，大约要多久？', '月亮从圆到缺再变圆，大约要多少天？'], a: '大约一个月' },
    { v: ['小行星带夹在火星和哪颗行星之间？', '哪颗行星住在火星外面、土星里面？'], a: '木星' },
    { v: ['夜晚几乎不动、帮人指方向的亮星叫什么？', '水手迷路时抬头找的那颗「指路星」是谁？'], a: '北极星', t0: 1 },
    { v: ['行星自己会发光吗？', '行星看起来亮亮的，光是从哪里来的？'], a: '不会，它们反射太阳的光' },
    { v: ['谁是一颗淡淡的蓝绿色行星？', '天王星的身体是什么颜色的？'], a: '蓝绿色' },
    { v: ['夜空中除了月亮，最亮的「星星」常常是谁？', '黎明前东方最亮的那颗星是谁？'], a: '金星' },
    { v: ['太阳每天给我们带来什么？', '植物长大离不开太阳提供的什么？'], a: '光和热' },
    { v: ['月亮为什么会变脸？', '月亮有时圆有时弯，是因为什么？'], a: '它绕着地球转，被照亮的部分在变' },
    { v: ['太阳和地球比，谁大得多？', '太阳的个头和地球比怎么样？'], a: '太阳大得多', t0: 1 },
    { v: ['谁绕着地球转，是人类放飞的小伙伴？', '天上帮我们拍云图、传信号的小家伙是谁？'], a: '人造卫星' },
    { v: ['拖着长长亮尾巴划过夜空的是什么？', '传说看见它会带来好运的长尾巴星是什么？'], a: '流星', t0: 1 },
    { v: ['想看清楚远处的星星，用什么工具帮忙？', '天文台屋顶那些大圆筒是什么？'], a: '望远镜' },
    { v: ['太阳、行星和小行星组成的大家庭叫什么？', '我们住的这个星系叫什么名字？'], a: '太阳系', t0: 1 },
    { v: ['宇航员走出飞船要穿什么保护自己？', '太空里没有空气，宇航员必须穿什么？'], a: '宇航服' },
    { v: ['地球是什么形状的？', '从太空看，地球像什么？'], a: '圆圆的球', t0: 1 },
    { v: ['白天为什么看不到星星？', '星星白天躲到哪里去了？'], a: '太阳光太亮，把星星的光盖住了' },
    { v: ['白天能看到月亮吗？', '月亮只在晚上出现吗？'], a: '有时能，淡淡地挂在天上' },
    { v: ['谁的卫星小伙伴最多，像行星里的大家族？', '谁的身边围着二十多个卫星？'], a: '土星' },
    { v: ['太阳系的「老大哥」恒星是谁？', '谁是太阳系里唯一自己发光发热的大家伙？'], a: '太阳', t0: 1 },
    { v: ['月亮绕着谁转圈圈？', '月亮的「家」围着谁？'], a: '地球', t0: 1 },
    { v: ['我们脚下这颗蓝色星球叫什么？', '大海和大山都在哪颗行星上？'], a: '地球', t0: 1 },
    { v: ['星星看起来小小的，是因为什么？', '为什么星星没有太阳那么大？'], a: '它们离我们特别远' },
    { v: ['土星和木星比，谁的肚子更大？', '行星里「大肚子」冠军是谁？'], a: '木星' },
    { v: ['月亮亮亮的那一面朝着谁？', '月亮照亮自己的一面靠的是谁的光？'], a: '太阳' },
    { v: ['行星绕太阳转的路线叫什么？', '行星跑圈的那条「跑道」叫什么？'], a: '轨道' },
    { v: ['彗星拖着的长尾巴是什么做的？', '彗星的尾巴里藏着什么？'], a: '冰和灰尘' },
    { v: ['太阳系里最高的火山在哪颗行星上？', '「奥林帕斯山」这座超级大火山在谁家？'], a: '火星' },
    { v: ['清晨挂在东边的「启明星」是谁？', '天快亮时最亮的那颗星是谁？'], a: '金星' },
    { v: ['月亮上为什么听不到风吹的声音？', '月亮上为什么安安静静的？'], a: '月亮上没有空气' },
    { v: ['白天晴朗的天空是什么颜色？', '抬头看，白天的天空是什么颜色的？'], a: '蓝色', t0: 1 },
    { v: ['在太空里能像在地球上一样大声说话吗？', '太空里为什么听不到喊声？'], a: '不能，太空里没有空气' },
    { v: ['太阳落山的方向和升起的方向一样吗？', '太阳从东方升起，从哪边落下？'], a: '西方' }
  ];
  var BODIES = [
    { name: '太阳', icon: 'sun', note: '自己会发光发热的恒星' },
    { name: '月亮', icon: 'moon', note: '绕着地球转，自己不发光' },
    { name: '地球', icon: 'earth', note: '我们居住的行星' }
  ];
  var NOTPLANET_NOTE = {
    '太阳': '太阳是恒星，会自己发光发热，不是行星。',
    '月亮': '月亮是地球的卫星，不是行星。',
    '流星': '流星是小石块闯进大气层擦出的亮光，不是行星。',
    '彗星': '彗星是拖着长尾巴的冰块访客，不是行星。',
    '小行星': '小行星是围着太阳打转的小石块，不算大行星。'
  };

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 4); }
  function planetOpts(names) {
    return L.shuffle(names).map(function (n) {
      var p = PLANETS.filter(function (x) { return x.name === n; })[0];
      return p ? { label: p.name, sub: '' } : { label: n };
    });
  }
  function makeQ(tier) {
    var modes = tier === 0 ? ['body', 'fact0', 'look']
      : (tier === 1 ? ['body', 'fact', 'order', 'notplanet', 'look']
        : ['fact', 'order', 'middle', 'rank', 'notplanet', 'daynight', 'size']);
    var mode = L.pick(modes);

    if (mode === 'look') {
      /* 看图认天体：太阳 / 月亮 / 地球 */
      var b = L.pick(BODIES);
      return { mode: mode, art: b.icon,
        prompt: L.pick(['看看这张图，这是太阳系里的谁？', '图上的天体是谁？', '认一认：它是谁？', '猜猜看，这位天体朋友是谁？']),
        opts: L.shuffle(BODIES.map(function (x) { return { label: x.name, icon: x.icon }; })),
        answer: b.name };
    }
    if (mode === 'body') {
      var qs = [
        { v: ['白天给我们带来光和温暖的是谁？', '白天那个又亮又暖的大火球是谁？'], a: '太阳' },
        { v: ['晚上常常挂在天上、绕着地球转的是谁？', '夜晚天上弯弯或圆圆的那位是谁？'], a: '月亮' },
        { v: ['哪一个自己会发光发热？', '谁不用别人照，自己就会发光？'], a: '太阳' },
        { v: ['哪一个不是行星，而是地球的卫星？', '谁围着地球转，自己不算行星？'], a: '月亮' },
        { v: ['月亮有时圆有时弯，它是谁？', '会「变脸」的那位天体是谁？'], a: '月亮' },
        { v: ['植物长大需要谁的阳光？', '小苗要长得高，离不开晒谁的太阳？'], a: '太阳' },
        { v: ['我们全家住在哪一位上面？', '我们的家安在哪一位身上？'], a: '地球' },
        { v: ['谁是太阳系的中心？', '行星们都围着谁转圈圈？'], a: '太阳' },
        { v: ['宇航员第一次登陆的星球是？', '人类最早踩上脚印的天体是？'], a: '月亮' },
        { v: ['我们每天上学放学，脚下踩着谁？', '上学路上，我们在哪颗行星上走？'], a: '地球' },
        { v: ['谁每天早上升起，傍晚落山？', '谁早上从东方爬上来，傍晚落下去？'], a: '太阳' },
        { v: ['谁有「阴晴圆缺」的变化？', '谁会一会儿胖、一会儿瘦？'], a: '月亮' },
        { v: ['太阳系里哪颗行星住着生命？', '只有哪颗行星上开着花、养着小动物？'], a: '地球' },
        { v: ['谁像一个大大的火球，给我们光和热？', '远远看去像个大火球的是谁？'], a: '太阳' },
        { v: ['海边潮水涨落，主要和谁有关？', '海水的涨落受谁的影响最大？'], a: '月亮' },
        { v: ['在太阳系的照片里，蓝色的是哪一位？', '哪位天体穿了一件蓝色的「外衣」？'], a: '地球' }
      ];
      var item = L.pick(qs);
      var q = L.pick(item.v);
      var others = L.sample(BODIES.filter(function (b) { return b.name !== item.a; }), 2);
      return { mode: mode, prompt: q,
        opts: L.shuffle([item.a].concat(others.map(function (b) { return b.name; })))
          .map(function (n) { var b = BODIES.filter(function (x) { return x.name === n; })[0]; return { label: n, icon: b ? b.icon : 'earth' }; }),
        answer: item.a };
    }
    if (mode === 'home') {
      return { mode: mode, prompt: L.pick(['我们全家人住在哪个星球上？', '我们的家在哪颗行星上？']), art: 'earth',
        opts: planetOpts(['地球', '火星', '木星']), answer: '地球' };
    }
    if (mode === 'fact0' || mode === 'fact') {
      var pool = mode === 'fact0' ? FACTS.filter(function (f) { return f.t0; }) : FACTS;
      var f = L.pick(pool);
      var wrongs = L.sample(PLANETS.filter(function (p) { return p.name !== f.a; }).map(function (p) { return p.name; }), 2);
      return { mode: 'fact', prompt: L.pick(f.v), opts: planetOpts([f.a].concat(wrongs)), answer: f.a };
    }
    if (mode === 'notplanet') {
      var np = L.pick(['太阳', '月亮', '流星', '彗星', '小行星']);
      var two = L.sample(PLANETS.map(function (p) { return p.name; }), 2);
      return { mode: mode, prompt: L.pick(['下面哪一个「不是」行星？', '谁混进了行星队伍，把它找出来？', '找出下面不是行星的那一位。']),
        note: NOTPLANET_NOTE[np] || NOTPLANET_NOTE['太阳'],
        opts: planetOpts([np].concat(two)), answer: np };
    }
    if (mode === 'daynight') {
      var dq = L.pick([
        { q: '为什么会有白天？', a: '我们这边被太阳照到了', w: ['月亮挡住了太阳', '太阳熄灯了'] },
        { q: '为什么会有黑夜？', a: '我们这边转到了背对太阳的一面', w: ['月亮挡住了太阳', '太阳熄灯了'] },
        { q: '地球自己转一圈，大约要多久？', a: '一天', w: ['一小时', '一年'] },
        { q: '中午的时候，太阳挂在哪儿？', a: '头顶最高的地方', w: ['落到山后面了', '刚从海面升起来'] },
        { q: '太阳从哪个方向落山？', a: '西方', w: ['东方', '北方'] },
        { q: '为什么月亮有时圆、有时弯？', a: '我们看到的亮面在一点点变化', w: ['月亮被云咬掉了一块', '月亮会变身魔法'] },
        { q: '太阳落山后，天空为什么会慢慢变黑？', a: '我们这边照不到太阳了', w: ['天空累了要睡觉', '乌云把太阳盖住了'] },
        { q: '一天当中，太阳最高最晒是什么时候？', a: '中午前后', w: ['半夜', '天刚亮时'] },
        { q: '白天能看到月亮吗？', a: '有时能，淡淡地挂在天上', w: ['完全看不到', '月亮只在夜里存在'] },
        { q: '星星白天都去哪儿了？', a: '被太阳光盖住了，看不见', w: ['躲进云朵里睡觉', '掉到地上摔碎了'] },
        { q: '彩虹一般在什么时候出现？', a: '雨后天晴的时候', w: ['每个月十五那天', '冬天下雪的时候'] },
        { q: '太阳系里谁会自己发光？', a: '太阳', w: ['月亮', '地球'] }
      ]);
      return { mode: mode, prompt: dq.q,
        opts: L.shuffle([dq.a].concat(dq.w)).map(function (x) { return { label: x }; }),
        answer: dq.a };
    }
    if (mode === 'size') {
      var sz = L.pick([
        { q: ['八大行星中，谁最大？', '谁的个头是行星里的「大巨人」？'], a: '木星', w: ['水星', '火星'] },
        { q: ['八大行星中，谁最小？', '行星里个头最小的「小不点」是谁？'], a: '水星', w: ['木星', '土星'] },
        { q: ['谁比地球大得多，能装下一千多个地球？', '谁的大肚子里能装下好多好多地球？'], a: '木星', w: ['火星', '水星'] },
        { q: ['谁和地球差不多大，是地球的「好姐妹」？', '个头和地球最接近的行星是谁？'], a: '金星', w: ['木星', '海王星'] },
        { q: ['谁戴着一圈最显眼的光环？', '谁的「草帽」最好看？'], a: '土星', w: ['木星', '金星'] },
        { q: ['谁是离太阳最近的「小不点」？', '个子小却跑得最快的行星是谁？'], a: '水星', w: ['海王星', '土星'] }
      ]);
      return { mode: mode, prompt: L.pick(sz.q), opts: planetOpts([sz.a].concat(sz.w)), answer: sz.a };
    }
    if (mode === 'rank') {
      var i = L.rand(8);
      var target = PLANETS[i].name;
      return { mode: mode,
        prompt: L.pick(['按离太阳从近到远排，' + ORD[i] + '颗行星是谁？',
          '数一数：离太阳' + ORD[i] + '近的行星是谁？']),
        note: '口诀：水金地，火木土，天海。',
        opts: planetOpts([target].concat(L.sample(PLANETS.filter(function (p) { return p.name !== target; }).map(function (p) { return p.name; }), 2))),
        answer: target };
    }
    if (mode === 'middle') {
      var j = 1 + L.rand(6);
      var mid = PLANETS[j].name;
      return { mode: mode,
        prompt: L.pick([
          '按离太阳由近到远：' + PLANETS[j - 1].name + ' → ？ → ' + PLANETS[j + 1].name + '（中间那颗是谁？）',
          '行星队伍：' + PLANETS[j - 1].name + '、？、' + PLANETS[j + 1].name + '。排在中间的是谁？'
        ]),
        note: '口诀：水金地，火木土，天海。',
        opts: planetOpts([mid].concat(L.sample(PLANETS.filter(function (p) { return p.name !== mid; }).map(function (p) { return p.name; }), 2))),
        answer: mid };
    }
    /* order：按离太阳远近的相邻关系 */
    var i2 = 1 + L.rand(6);
    var prev = tier >= 2 && L.rand(2) === 0;
    var target2 = PLANETS[prev ? i2 - 1 : i2 + 1].name;
    var anchor = PLANETS[i2].name;
    var wrongs2 = L.sample(PLANETS.filter(function (p) { return p.name !== target2 && p.name !== anchor; })
      .map(function (p) { return p.name; }), 2);
    return { mode: mode, prompt: prev
        ? '按离太阳由近到远：？ → ' + anchor + ' → ' + PLANETS[i2 + 1].name + '（前面那颗是谁？）'
        : '按离太阳由近到远：' + PLANETS[i2 - 1].name + ' → ' + anchor + ' → ？（下一颗是谁？）',
      note: '口诀：水金地，火木土，天海。',
      opts: planetOpts([target2].concat(wrongs2)), answer: target2 };
  }

  P.Games.solar = {
    stages: [
      { name: '太阳、月亮、地球', band: '3—4 岁', goal: '分清太阳、月亮和地球，知道我们住在地球' },
      { name: '八大行星', band: '4—5 岁', goal: '认识光环、最大、红色星球等鲜明特征' },
      { name: '小小天文学家', band: '5—6 岁', goal: '记住行星顺序，知道白天黑夜与恒星卫星的区别' }
    ],
    _testMake: makeQ,
    render: function (root, api, level) {
      var info = L.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = L.bagger(function () { return makeQ(info.tier); }, null, 'solar');
      root.innerHTML = api.shell('太阳系漫游', '', '0 / ' + total + ' 题', level, 'solar');

      function next() {
        if (q >= total) {
          api.finish('solar', level, '本关答对 ' + right + ' 题，宇宙真有意思！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.art) {
          html += '<div class="art-box" style="width:84px;height:84px;">' + P.Art.get(cur.art) + '</div>';
        } else if (cur.mode !== 'body' && cur.mode !== 'look' && cur.mode !== 'home') {
          html += '<div class="planet-row">';
          PLANETS.forEach(function (p) {
            html += '<div class="planet"><div class="planet-dot" style="width:' + p.size + 'px;height:' + p.size + 'px;'
              + (p.ring ? 'box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--line);' : '') + '"></div>'
              + '<span>' + p.name + '</span></div>';
          });
          html += '</div>';
        }
        if (cur.note) { html += '<div class="hint-box">' + U.esc(cur.note) + '</div>'; }
        html += L.buttonGrid(cur.opts, 'pick', 3);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('答对啦！星空又近了一点～');
          next();
        } else {
          api.say('再看看行星的顺序和特点，慢慢来。');
        }
      });
      next();
    }
  };
})(window);
