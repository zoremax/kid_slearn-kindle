/* 成语故事会 · 30 关：听小故事猜成语、填字、选意思 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  /* story: 给孩子讲的小故事；mean: 一句话意思；blank: 填空位与正确字 */
  var IDIOMS = [
    /* ---------- 启蒙段（简单 + 数字成语） ---------- */
    { id: '一鸣惊人', story: '小鸟躲在树上不唱歌，大家以为它不会叫。有一天它突然放声大唱，声音又亮又好听，把大家都惊呆了。', mean: '平时不声不响，一下子做出让人惊讶的大事' },
    { id: '一心一意', story: '小熊搭积木的时候，不看动画片也不玩别的，眼睛和双手都只放在积木上，很快就搭好了一座高塔。', mean: '做事专心，心里只有一件事' },
    { id: '三心二意', story: '小猴写作业的时候，一会儿想玩球，一会儿想吃桃，结果作业写得乱七八糟。', mean: '不专心，一会儿想这样一会儿想那样' },
    { id: '七上八下', story: '小兔子把妈妈的蛋糕碰倒了，心里像装了七只八只小兔子，跳个不停，不知道该不该承认。', mean: '心里不安，忐忑不安' },
    { id: '五颜六色', story: '彩虹桥挂在天空上，红橙黄绿青蓝紫，像被打翻的大颜料盘，漂亮极了。', mean: '颜色特别多，很好看' },
    { id: '四面八方', story: '小松鼠丢了松果，它朝东看看、朝西看看，前后左右都找遍了，最后在草丛里找到了。', mean: '各个方向、各个地方' },
    { id: '九牛一毛', story: '大大象身上有九万九千多根毛，拔下一根，大象一点也不觉得疼。', mean: '很大数量里小小的一部分' },
    { id: '十全十美', story: '小画家画的太阳又圆又亮，光芒一根不少，颜色刚刚好，大家都说挑不出一点毛病。', mean: '非常完美，没有缺点' },
    /* ---------- 进阶段 ---------- */
    { id: '守株待兔', story: '一只兔子跑得太快，撞在树桩上晕倒了。农夫白捡了一只兔子，从此他天天坐在树桩旁等，田也不种了，再也没等到第二只。', mean: '不主动努力，只想靠运气得到好处' },
    { id: '画蛇添足', story: '几个人比赛画蛇，谁先画完谁喝美酒。一个人画得最快，看别人还在画，就给蛇添上了脚——结果蛇画错了，酒也喝不成了。', mean: '做了多余的事，反而弄巧成拙' },
    { id: '亡羊补牢', story: '牧羊人的羊圈破了个洞，丢了一只羊。他没有不管，而是马上把洞补好，从此羊再也没有丢过。', mean: '出了问题及时补救，还不算晚' },
    { id: '掩耳盗铃', story: '小偷想偷大铃铛，又怕铃响被发现，就捂住自己的耳朵去摘铃铛。他自己听不见了，可别人都听得清清楚楚。', mean: '自己骗自己，别人可不会被骗' },
    { id: '拔苗助长', story: '农夫嫌禾苗长得太慢，就把苗一棵棵往上拔。他累得满头大汗，第二天禾苗全枯死了。', mean: '太着急，不按规律做事反而坏事' },
    { id: '刻舟求剑', story: '有人坐船时宝剑掉进了河里，他不着急捞，只在船帮上刻了个记号，说：等船靠岸我再从记号处下去找。船靠岸了，宝剑当然找不到啦。', mean: '情况已经变了，还用老办法做事' },
    { id: '井底之蛙', story: '小青蛙住在井底，它说：天空只有井口那么大！小鸟告诉它天空大得很，它怎么也不相信。', mean: '见识少，以为很小的地方就是全世界' },
    { id: '画龙点睛', story: '画家画了四条龙都不点眼睛，他说点了眼睛龙会飞走。大家不信，他刚给一条龙点上眼睛，龙真的腾空飞走了！', mean: '在最关键的地方加上一笔，让整体一下子变好' },
    { id: '狐假虎威', story: '狐狸被老虎抓住了，它说：天帝派我管百兽，不信你跟我走一趟。森林里的动物看见老虎来了，吓得四处逃跑，老虎以为它们真的怕狐狸。', mean: '借着别人的威风吓唬人' },
    { id: '对牛弹琴', story: '音乐家对着大黄牛弹了一首最美的曲子，牛却只顾低头吃草——它根本听不懂音乐呀。', mean: '对不懂道理的人讲道理，白费口舌' },
    { id: '闻鸡起舞', story: '古时候有位哥哥，每天听到公鸡打鸣就起床练剑，冬夏都不间断，后来成了能文能武的大将军。', mean: '听到鸡叫就起来锻炼，非常勤奋' },
    { id: '盲人摸象', story: '几个盲人摸大象：摸到腿的说像柱子，摸到耳朵的说像扇子，摸到尾巴的说像绳子——他们都只摸到了大象的一小部分。', mean: '只看到一部分，就以为知道了全部' },
    { id: '叶公好龙', story: '叶公逢人就说他最爱龙，家里到处画满龙。真龙听说了，探头进屋来看他，叶公吓得转身就跑——他喜欢的只是像龙的画呀。', mean: '嘴上说喜欢，真的遇到了反而害怕' },
    { id: '自相矛盾', story: '卖东西的人举起长矛说：我的矛最锋利，什么都能刺穿！又举起盾牌说：我的盾最坚固，什么都刺不破！有人问：拿你的矛刺你的盾会怎样？他答不上来了。', mean: '自己说的话前后打架' },
    { id: '滥竽充数', story: '南郭先生根本不会吹竽，混在三百人的乐队里装模作样。国王喜欢听一个个独奏，他再也混不下去了，只好偷偷溜走。', mean: '没有真本领，混在行家里凑数' },
    { id: '曹冲称象', story: '大象太重没有大秤。小曹冲把大象牵上船，在船帮刻下水位线；再换上石头装到同样的线，一块块称石头，加起来就是大象的重量。', mean: '动脑筋想办法，难题也能解决' },
    { id: '猴子捞月', story: '小猴看见井里有个月亮，大喊月亮掉进井里了！猴子们一只拉一只尾巴倒挂下去捞，刚碰到水面，月亮就碎了——原来那是月亮的影子呀。', mean: '白费力气去做根本做不到的事' },
    { id: '孔融让梨', story: '分梨的时候，四岁的孔融挑了最小的，把大的让给哥哥和弟弟吃。他说：我年纪小，该吃小的。', mean: '懂得谦让，把好东西先给别人' },
    /* ---------- 挑战段 ---------- */
    { id: '愚公移山', story: '两座大山挡在愚公家门口，出门要绕好远。他带着家人天天挖山，别人笑他傻，他说：我挖不完还有儿子，儿子挖不完还有孙子，山又不会再长高。', mean: '认准目标坚持做，再难的事也能办成' },
    { id: '惊弓之鸟', story: '大雁受过箭伤，听见天上弓弦「嘣」的一响，以为又有箭射来，吓得一头栽了下来。', mean: '受过惊吓，遇到一点动静就特别害怕' },
    { id: '塞翁失马', story: '老爷爷丢了马，邻居来安慰他。后来马带回一群野马；他儿子骑野马摔断了腿；因为腿伤，儿子没被征去打仗，保住了性命。好事坏事，说不定会互相转变呢。', mean: '一时吃了亏，也许反而带来好事' },
    { id: '望梅止渴', story: '行军路上找不到水，士兵们渴得走不动了。将军说：前面有一大片酸梅林！大家一想到酸酸的梅子，口水都流出来了，又有力气赶路了。', mean: '愿望暂时实现不了，用想象安慰自己' },
    { id: '胸有成竹', story: '画家要画竹子，他家门前种满了竹子，天天观察。下笔之前，一竿完整的竹子早就画在他心里了，所以画得又快又好。', mean: '做事之前已经有了完整的计划，很有把握' },
    { id: '水滴石穿', story: '屋檐下的小水滴，一滴一滴落在石头上，一年、十年、一百年过去，硬石头竟然被滴出了一个小洞。', mean: '只要坚持，力量再小也能成功' },
    { id: '半途而废', story: '小羊要去山那边的果园，走到半山坡觉得太累，就回头回家了。第二天它又走到半坡又回去，所以它从来没吃到过果子。', mean: '事情做到一半就放弃，什么也做不成' },
    { id: '铁杵磨针', story: '李白小时候逃学玩耍，看见老婆婆要把一根铁棒磨成绣花针。他说这太难了！老婆婆说：只要天天磨，铁杵也能磨成针。李白听了，从此发奋读书。', mean: '只要肯下功夫，再难的事也能做成' },
    { id: '卧薪尝胆', story: '国王打了败仗，他每天睡在柴草上，还在屋里挂一颗苦胆，每天尝一尝，提醒自己不忘耻辱。他发愤图强，终于带着国家重新强大起来。', mean: '不怕吃苦，下定决心努力达成目标' },
    { id: '百发百中', story: '神箭手射箭，一百支箭有一百支都命中靶心，小鸟站在靶子边上都敢打瞌睡，因为箭从不偏斜。', mean: '箭箭命中，做什么都很有把握' },
    { id: '螳螂捕蝉', story: '螳螂悄悄举着大刀想捉知了，却不知道身后有只黄雀正盯着它，黄雀也不知道树下有人正拿着弹弓瞄准它。只顾眼前的便宜，会忘了身后的危险。', mean: '只顾眼前利益，没看到后面的危险' },
    { id: '熟能生巧', story: '卖油老爷爷把铜钱盖在油葫芦口上，从钱孔里倒油，油一滴都没洒。他说：没什么诀窍，天天倒，手就熟了。', mean: '练得多了，本领自然就精了' },
    { id: '鹬蚌相争', story: '鹬鸟夹住了河蚌的肉，河蚌夹住了鹬鸟的嘴，谁也不肯放开。打渔的人路过，把它们俩一起捉走了。', mean: '双方争斗不相让，让别人占了便宜' },
    { id: '如鱼得水', story: '军师来到刘备身边后，出了好多好主意，刘备高兴地说：我得到他，就像鱼儿得到了水一样！', mean: '到了适合自己的环境，自在又顺利' }
  ];

  /* 填空候选字池：从这些字里挑干扰项 */
  var BLANK_CHARS = '守株待画蛇添足亡羊补牢掩耳盗铃拔苗助长刻舟求剑井底之蛙龙点睛狐假虎威对牛弹琴闻鸡起舞愚公移山叶公好龙自相矛滥充数曹冲称捞孔融让望梅止渴卧薪尝百发中熟生巧如鱼得水一鸣惊人三心二意五颜六色七上八下九牛一毛十全十美';
  var STORY_QS = ['听完这个小故事，猜猜是哪个成语？', '这个故事讲的是哪个成语？', '小故事说完啦，哪个成语藏在里面？'];
  var MEAN_QS = ['「{i}」是什么意思？', '下面哪句话在说「{i}」？', '「{i}」想告诉我们什么？'];
  var FILL_QS = ['把成语补充完整：「{i}」缺的那个字是谁？', '成语少了一块拼图：「{i}」，空格里应该放哪个字？'];

  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  function blankAt(id) {
    var idx = Math.floor(Math.random() * id.length);
    return { idx: idx, ch: id[idx], head: id.slice(0, idx), tail: id.slice(idx + 1) };
  }
  function charOpts(right) {
    var pool = shuffle(BLANK_CHARS.split('').filter(function (c, i) {
      return c !== right && BLANK_CHARS.indexOf(c, i + 1) === -1;
    }));
    return shuffle([{ label: right }].concat(pool.slice(0, 3).map(function (c) { return { label: c }; })));
  }
  function idiomOpts(right, pool) {
    return shuffle([{ label: right }].concat(
      sample(pool.filter(function (x) { return x !== right; }), 3).map(function (x) { return { label: x }; })));
  }

  function makeQ(tier) {
    var pool = IDIOMS.filter(function (x) { return x.tier === undefined || x.tier <= tier; });
    /* 启蒙段用前 8 个（数字成语），进阶段前 26 个 */
    if (tier === 0) { pool = IDIOMS.slice(0, 8); }
    else if (tier === 1) { pool = IDIOMS.slice(0, 26); }
    var it = pool[Math.floor(Math.random() * pool.length)];
    var mode = tier === 0 ? (Math.random() < 0.6 ? 'story' : 'mean')
      : (Math.random() < 0.45 ? 'story' : (Math.random() < 0.55 ? 'fill' : 'mean'));
    if (mode === 'story') {
      return { mode: mode,
        prompt: STORY_QS[Math.floor(Math.random() * STORY_QS.length)],
        story: it.story,
        opts: idiomOpts(it.id, pool.map(function (x) { return x.id; })),
        answer: it.id,
        tip: '意思：' + it.mean };
    }
    if (mode === 'fill') {
      var b = blankAt(it.id);
      return { mode: mode,
        prompt: FILL_QS[Math.floor(Math.random() * FILL_QS.length)].replace('{i}', b.head + '  ___  ' + b.tail),
        big: b.head + ' [ ] ' + b.tail,
        opts: charOpts(b.ch),
        answer: b.ch,
        tip: it.id + '：' + it.mean };
    }
    return { mode: mode,
      prompt: MEAN_QS[Math.floor(Math.random() * MEAN_QS.length)].replace('{i}', '「' + it.id + '」'),
      opts: shuffle([{ label: it.mean }].concat(
        sample(IDIOMS.filter(function (x) { return x.id !== it.id; }), 3).map(function (x) { return { label: x.mean }; }))),
      answer: it.mean,
      tip: it.id + '：' + it.mean };
  }

  function qCount(info) { return 3 + info.tier + Math.floor(info.step / 5); }

  P.Games.idiom = {
    stages: [
      { name: '成语小耳朵', band: '3—4 岁', goal: '听简短故事，猜一猜数字成语' },
      { name: '故事小达人', band: '4—5 岁', goal: '听懂寓言故事，找出对应成语' },
      { name: '成语小博士', band: '5—6 岁', goal: '填对成语里的字，说出成语的意思' }
    ],
    _testMake: makeQ,
    render: function (root, api, level) {
      var U = P.UI, info = P.Lib.info(level), total = qCount(info);
      var q = 0, right = 0, cur = null;
      var nextQ = P.Lib.bagger(function () { return makeQ(info.tier); }, null, 'idiom');
      root.innerHTML = api.shell('成语故事会', '', '0 / ' + total + ' 题', level, 'idiom');

      function next() {
        if (q >= total) {
          api.finish('idiom', level, '本关学会 ' + right + ' 个成语小故事！');
          return;
        }
        cur = nextQ();
        var html = '<div class="prompt">' + U.esc(cur.prompt) + '</div>';
        if (cur.story) {
          html += '<div class="story-box" style="padding:10px 14px;background:rgba(0,0,0,.04);border-radius:10px;font-size:.95em;line-height:1.7;">' + U.esc(cur.story) + '</div>';
        }
        if (cur.big) {
          html += '<div style="text-align:center;font-size:1.9em;font-weight:700;letter-spacing:.12em;margin:8px 0;">' + U.esc(cur.big) + '</div>';
        }
        html += P.Lib.buttonGrid(cur.opts, 'pick', cur.mode === 'mean' ? 1 : 2);
        api.stage().innerHTML = html;
        api.score(right + ' / ' + total + ' 题');
      }
      U.bind(api.stage(), function (act, arg) {
        if (act !== 'pick' || !cur) { return; }
        var opt = cur.opts[Number(arg)];
        if (!opt) { return; }
        if (opt.label === cur.answer) {
          right += 1; q += 1;
          api.say('答对啦！' + cur.tip);
          next();
        } else {
          api.say('再听一遍小提示：' + cur.tip);
        }
      });
      next();
    }
  };
})(window);
