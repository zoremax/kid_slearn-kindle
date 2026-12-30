/* ============================================================
 * 配置区：改这里就能定制站点，无需改其他文件、无需命令行参数
 * 教育框架参考：教育部《3—6岁儿童学习与发展指南》五大领域
 *               + 蒙台梭利（Montessori）感官 / 数学 / 语言 / 日常生活教具
 * ============================================================ */
window.PS = window.PS || {};

var CONFIG = {
  SITE_NAME: '纸芽小乐园',
  SITE_EN: 'Paper Sprout',
  SLOGAN: '五大领域 · 蒙氏教具 · 全站免费 · 打开就能玩',
  STORAGE_KEY: 'paper_sprout_save_v2',   // 本地存档键名；换名字可开一份全新存档
  LEVELS_PER_GAME: 30,                   // 每款游戏的关卡数（32 × 30 = 960 关）
  EINK_DEFAULT: false,                   // 默认开启墨水屏高对比模式
  BIG_TEXT_DEFAULT: false,               // 默认开启清晰大字
  SHOW_PARENT_PAGE: true,                // 是否显示「家长」入口
  SHOW_DAILY_CARD: true,                 // 首页是否显示「今日一页」
  TABS: ['玩一玩', '学汉字', '学一学', '动脑筋', '静一静', '科学探索', '动物世界', '蒙氏教具'],
  DOMAINS: {
    health: '健康',
    language: '语言',
    society: '社会',
    science: '科学',
    art: '艺术'
  },
  THEMES: {
    dino: '恐龙',
    vehicle: '工程车',
    science: '科学',
    animal: '动物',
    montessori: '蒙氏'
  },
  GAMES: [
    /* 玩一玩 */
    { id: 'egg',      tab: 0, title: '孵动物蛋',     en: 'Hatch the Eggs',   domain: 'science',  icon: 'egg',      about: '敲开彩蛋，认识动物朋友' },
    { id: 'findit',   tab: 0, title: '找找看',       en: 'Seek and Find',    domain: 'science',  icon: 'findit',   about: '在网格里找出指定图案' },
    { id: 'shadow',   tab: 0, title: '影子猜猜猜',   en: 'Shadow Detective', domain: 'science',  icon: 'shadow',   about: '观察剪影，推理它是谁' },
    { id: 'flip',     tab: 0, title: '翻牌记忆',     en: 'Memory Flip',      domain: 'health',   icon: 'flip',     about: '翻开卡片，记住图案配对' },
    /* 学汉字 */
    { id: 'hanzi',    tab: 1, title: '汉字拼拼乐',   en: 'Build a Word',     domain: 'language', icon: 'hanzi',    about: '部件合起来，拼成一个字' },
    { id: 'idiom',    tab: 1, title: '成语故事会',   en: 'Idiom Stories',    domain: 'language', icon: 'idiom',    about: '听小故事，猜成语、学道理' },
    { id: 'story',    tab: 1, title: '故事排排坐',   en: 'Story Order',      domain: 'language', icon: 'story',    about: '把打乱的情节排成顺序' },
    { id: 'treasure', tab: 1, title: '听指令找宝',   en: 'Find the Treasure',domain: 'language', icon: 'treasure', about: '听懂方位词，找到藏起来的宝物' },
    /* 学一学 */
    { id: 'clock',    tab: 2, title: '认时钟',       en: 'What Time Is It',  domain: 'science',  icon: 'clock',    about: '看指针，读出时间' },
    { id: 'count',    tab: 2, title: '数一数',       en: 'Count with Me',    domain: 'science',  icon: 'count',    about: '手口一致点数，比较多少' },
    { id: 'shape',    tab: 2, title: '形状拼拼',     en: 'Shape Match',      domain: 'science',  icon: 'shape',    about: '认识图形，按形状配对' },
    { id: 'pattern',  tab: 2, title: '规律排排队',   en: 'What Comes Next',  domain: 'science',  icon: 'pattern',  about: '发现规律，补上下一个' },
    /* 动脑筋 */
    { id: 'shop',     tab: 3, title: '森林小铺',     en: 'Forest Shop',      domain: 'science',  icon: 'shop',     about: '买东西、算找零、比价格' },
    { id: 'safety',   tab: 3, title: '安全小卫士',   en: 'Safety Guard',     domain: 'health',   icon: 'safety',   about: '判断安全与危险的做法' },
    { id: 'gomoku',   tab: 3, title: '五子棋',       en: 'Gomoku',           domain: 'science',  icon: 'gomoku',   about: '和棋盘爷爷对弈，五子连珠获胜' },
    { id: 'reversi',  tab: 3, title: '黑白棋',       en: 'Reversi',          domain: 'science',  icon: 'reversi',  about: '夹住对方的棋子，翻成你的颜色' },
    { id: 'jungle',   tab: 3, title: '斗兽棋',       en: 'Jungle Chess',     domain: 'science',  icon: 'jungle',   about: '大吃小、鼠克象，冲进兽洞赢下比赛' },
    /* 静一静 */
    { id: 'taskcard', tab: 4, title: '亲子任务卡',   en: 'Family Cards',     domain: 'society',  icon: 'taskcard', about: '抽一张卡，和家人一起完成' },
    { id: 'emotion',  tab: 4, title: '情绪小脸',     en: 'Feelings Faces',   domain: 'society',  icon: 'emotion',  about: '认出情绪，学会好好表达' },
    { id: 'rhythm',   tab: 4, title: '节奏小鼓',     en: 'Rhythm Drum',      domain: 'art',      icon: 'rhythm',   about: '看节奏谱，敲出长短拍子' },
    /* 科学探索 · 恐龙 / 工程车 / 科学实验 / 天文 */
    { id: 'dino',     tab: 5, title: '恐龙探险队',   en: 'Dino Explorer',    domain: 'science',  icon: 'dino-trex', theme: 'dino',    about: '认恐龙、分食性、排年代' },
    { id: 'vehicle',  tab: 5, title: '工程车工地',   en: 'Construction Site',domain: 'science',  icon: 'excavator', theme: 'vehicle', about: '认识工程车，它们各干什么' },
    { id: 'lab',      tab: 5, title: '小小实验室',   en: 'Little Lab',       domain: 'science',  icon: 'flask',     theme: 'science', about: '猜沉浮、试磁铁，动手做预测' },
    { id: 'solar',    tab: 5, title: '太阳系漫游',   en: 'Solar System',     domain: 'science',  icon: 'saturn',    theme: 'science', about: '太阳、月亮与八大行星' },
    /* 动物世界 */
    { id: 'habitat',  tab: 6, title: '动物住哪里',   en: 'Animal Homes',     domain: 'science',  icon: 'elephant',  theme: 'animal',  about: '把动物送回森林、海洋和极地' },
    { id: 'animaltrait', tab: 6, title: '动物本领大',en: 'Animal Talents',   domain: 'science',  icon: 'owl',       theme: 'animal',  about: '会飞会游会爬，比一比本领' },
    { id: 'lifecycle',tab: 6, title: '生命成长记',   en: 'Life Cycle',       domain: 'science',  icon: 'butterfly', theme: 'animal',  about: '从卵到长大，排出成长顺序' },
    /* 蒙氏教具 */
    { id: 'mysterybag', tab: 7, title: '神秘袋摸一摸',en: 'Mystery Bag',     domain: 'science',  icon: 'mysterybag',theme: 'montessori', about: '蒙氏感官：听线索、摸特征、猜物品' },
    { id: 'numberrod',  tab: 7, title: '蒙氏数棒',   en: 'Number Rods',      domain: 'science',  icon: 'numberrod', theme: 'montessori', about: '蒙氏数学：长度对应数量与合数' },
    { id: 'pinktower',  tab: 7, title: '粉红塔与棕色梯',en: 'Pink Tower',    domain: 'science',  icon: 'pinktower', theme: 'montessori', about: '蒙氏感官：按大小、高矮、粗细分级' },
    { id: 'threecard',  tab: 7, title: '蒙氏三段卡', en: 'Three-Period Cards',domain: 'language',icon: 'threecard', theme: 'montessori', about: '蒙氏语言：看图认词、听词指图' },
    { id: 'practical',  tab: 7, title: '蒙氏生活小能手',en: 'Practical Life',domain: 'society',  icon: 'practical', theme: 'montessori', about: '蒙氏日常生活：把动作排成顺序' }
  ],
  ROTATION: ['egg', 'findit', 'shadow', 'flip', 'hanzi', 'idiom', 'story', 'treasure', 'clock', 'count',
    'shape', 'pattern', 'shop', 'safety', 'gomoku', 'reversi', 'jungle', 'taskcard', 'emotion', 'rhythm',
    'dino', 'vehicle', 'lab', 'solar', 'habitat', 'animaltrait', 'lifecycle',
    'mysterybag', 'numberrod', 'pinktower', 'threecard', 'practical'],
  DAILY_QUOTES: [
    '慢慢来，比较快。',
    '每天认一个字，一年就是三百多个。',
    '问一个「为什么」，比答对一道题更棒。',
    '一起玩的时候，孩子记住的是你的样子。',
    '把今天的小发现讲给家人听吧。',
    '错了也没关系，再试一次就好。',
    '休息一下，眼睛和脑袋都需要透透气。',
    '孩子自己动手试出来的，比大人讲十遍都记得牢。',
    '蒙氏说：有准备的环境，让孩子自己选择、自己完成。'
  ],
  CHALLENGES: [
    '今天通关 2 个关卡',
    '今天在「数一数」里认一认数量',
    '今天和家人完成 1 张任务卡',
    '今天认出 1 种情绪，并说说什么时候会这样',
    '今天敲一敲「节奏小鼓」',
    '今天找一找「影子猜猜猜」里的动物',
    '今天给家人讲一个今天学到的小知识',
    '今天去「恐龙探险队」认一种恐龙',
    '今天在「蒙氏生活小能手」里练一个自理动作'
  ]
};

window.PS.CONFIG = CONFIG;
