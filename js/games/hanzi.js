/* 汉字拼拼乐 · 30 关：160+ 合体字，部件由浅入深，三种题型轮换 */
(function (g) {
  'use strict';
  var P = g.PS = g.PS || {};
  P.Games = P.Games || {};

  var WORDS = [
    /* ---------- 第 1—20 字：启蒙段必出 ---------- */
    { parts: ['日', '月'], char: '明', word: '明亮', hint: '太阳和月亮在一起' },
    { parts: ['木', '木'], char: '林', word: '树林', hint: '两棵树站在一起' },
    { parts: ['人', '木'], char: '休', word: '休息', hint: '人靠在树旁歇一歇' },
    { parts: ['女', '子'], char: '好', word: '你好', hint: '妈妈抱着小宝宝' },
    { parts: ['田', '力'], char: '男', word: '男孩', hint: '在田里出力气' },
    { parts: ['小', '大'], char: '尖', word: '尖尖', hint: '上小下大' },
    { parts: ['木', '子'], char: '李', word: '李子', hint: '树上结的小果子' },
    { parts: ['口', '十'], char: '叶', word: '树叶', hint: '树上的小嘴巴' },
    { parts: ['日', '生'], char: '星', word: '星星', hint: '太阳生出的小亮光' },
    { parts: ['人', '人'], char: '从', word: '跟从', hint: '一个人跟着一个人' },
    { parts: ['又', '又'], char: '双', word: '一双', hint: '两个又并排' },
    { parts: ['月', '月'], char: '朋', word: '朋友', hint: '两轮月亮做伴' },
    { parts: ['日', '日'], char: '昌', word: '昌盛', hint: '两个太阳叠起来' },
    { parts: ['火', '火'], char: '炎', word: '炎热', hint: '两团火上下叠' },
    { parts: ['土', '土'], char: '圭', word: '圭玉', hint: '两块土上下叠' },
    { parts: ['口', '口'], char: '吕', word: '吕梁', hint: '两个嘴巴上下排' },
    { parts: ['山', '石'], char: '岩', word: '岩石', hint: '山上的石头' },
    { parts: ['不', '正'], char: '歪', word: '歪斜', hint: '不正就是歪' },
    { parts: ['日', '十'], char: '早', word: '早上', hint: '太阳刚升过十字' },
    { parts: ['女', '马'], char: '妈', word: '妈妈', hint: '女字旁加马' },
    /* ---------- 第 21—85 字：进阶段 ---------- */
    { parts: ['父', '巴'], char: '爸', word: '爸爸', hint: '父字头加巴' },
    { parts: ['女', '且'], char: '姐', word: '姐姐', hint: '女字旁加且' },
    { parts: ['女', '未'], char: '妹', word: '妹妹', hint: '女字旁加未' },
    { parts: ['女', '乃'], char: '奶', word: '奶奶', hint: '女字旁加乃' },
    { parts: ['女', '也'], char: '她', word: '她们', hint: '女字旁加也' },
    { parts: ['土', '也'], char: '地', word: '大地', hint: '提土旁加也' },
    { parts: ['氵', '也'], char: '池', word: '水池', hint: '三点水加也' },
    { parts: ['氵', '可'], char: '河', word: '小河', hint: '三点水加可' },
    { parts: ['艹', '化'], char: '花', word: '花朵', hint: '草字头加化' },
    { parts: ['艹', '田'], char: '苗', word: '禾苗', hint: '草字头加田' },
    { parts: ['立', '日'], char: '音', word: '声音', hint: '立字头加日' },
    { parts: ['禾', '火'], char: '秋', word: '秋天', hint: '禾木旁加火' },
    { parts: ['禾', '日'], char: '香', word: '香甜', hint: '禾木旁加日' },
    { parts: ['鱼', '羊'], char: '鲜', word: '新鲜', hint: '鱼和羊在一起' },
    { parts: ['又', '鸟'], char: '鸡', word: '小鸡', hint: '又加鸟' },
    { parts: ['甲', '鸟'], char: '鸭', word: '鸭子', hint: '甲加鸟' },
    { parts: ['我', '鸟'], char: '鹅', word: '白鹅', hint: '我加鸟' },
    { parts: ['足', '包'], char: '跑', word: '奔跑', hint: '足字旁加包' },
    { parts: ['足', '兆'], char: '跳', word: '跳高', hint: '足字旁加兆' },
    { parts: ['讠', '青'], char: '请', word: '请坐', hint: '言字旁加青' },
    { parts: ['日', '青'], char: '晴', word: '晴天', hint: '日字旁加青' },
    { parts: ['氵', '青'], char: '清', word: '清水', hint: '三点水加青' },
    { parts: ['忄', '青'], char: '情', word: '心情', hint: '竖心旁加青' },
    { parts: ['目', '青'], char: '睛', word: '眼睛', hint: '目字旁加青' },
    { parts: ['日', '光'], char: '晃', word: '晃动', hint: '日光一闪一闪' },
    { parts: ['木', '目'], char: '相', word: '互相', hint: '木旁加眼睛，用眼看树' },
    { parts: ['口', '天'], char: '吞', word: '吞咽', hint: '一张口把天吞下' },
    { parts: ['口', '王'], char: '呈', word: '呈现', hint: '口旁加王' },
    { parts: ['口', '乞'], char: '吃', word: '吃饭', hint: '用口吃东西' },
    { parts: ['口', '土'], char: '吐', word: '吐泡泡', hint: '口里的东西吐出来' },
    { parts: ['口', '未'], char: '味', word: '味道', hint: '口旁加未' },
    { parts: ['口', '今'], char: '吟', word: '吟诗', hint: '张口念诗' },
    { parts: ['山', '夕'], char: '岁', word: '岁月', hint: '山下山夕' },
    { parts: ['山', '夌'], char: '陵', word: '山陵', hint: '山旁加夌' },
    { parts: ['门', '口'], char: '问', word: '问好', hint: '进门张口问一问' },
    { parts: ['门', '日'], char: '间', word: '中间', hint: '门里有太阳' },
    { parts: ['门', '人'], char: '闪', word: '闪光', hint: '人一闪进家门' },
    { parts: ['门', '马'], char: '闯', word: '闯关', hint: '马冲出门' },
    { parts: ['手', '分'], char: '掰', word: '掰开', hint: '两手分开' },
    { parts: ['手', '巴'], char: '把', word: '把手', hint: '提手旁加巴' },
    { parts: ['扌', '白'], char: '拍', word: '拍手', hint: '提手旁加白' },
    { parts: ['扌', '丁'], char: '打', word: '打招呼', hint: '提手旁加丁' },
    { parts: ['扌', '示'], char: '拉', word: '拉手', hint: '提手旁加拉' },
    { parts: ['心', '自'], char: '息', word: '休息', hint: '自己有心就休息' },
    { parts: ['人', '云'], char: '会', word: '开会', hint: '人在云上' },
    { parts: ['大', '可'], char: '奇', word: '奇妙', hint: '大加可' },
    { parts: ['立', '十'], char: '辛', word: '辛苦', hint: '立下十字很辛苦' },
    { parts: ['亠', '口'], char: '六', word: '六个', hint: '点横加八字' },
    { parts: ['雨', '田'], char: '雷', word: '打雷', hint: '雨字头加田' },
    { parts: ['雨', '包'], char: '雹', word: '冰雹', hint: '雨里的冰包子' },
    { parts: ['雨', '相'], char: '霜', word: '霜降', hint: '雨字头加相' },
    { parts: ['风', '丰'], char: '疯', word: '疯长', hint: '风吹得疯快' },
    { parts: ['虫', '下'], char: '虾', word: '小虾', hint: '虫旁加下' },
    { parts: ['虫', '义'], char: '蚁', word: '蚂蚁', hint: '虫旁加义' },
    { parts: ['王', '白'], char: '珀', word: '琥珀', hint: '王旁加白' },
    { parts: ['足', '各'], char: '路', word: '走路', hint: '足旁加各' },
    { parts: ['亻', '主'], char: '住', word: '住下', hint: '单人旁加主' },
    { parts: ['亻', '尔'], char: '你', word: '你好', hint: '单人旁加尔' },
    { parts: ['亻', '二'], char: '仁', word: '仁爱', hint: '单人旁加二' },
    { parts: ['氵', '少'], char: '沙', word: '沙子', hint: '水少成沙' },
    { parts: ['氵', '莫'], char: '漠', word: '沙漠', hint: '没有水的沙漠' },
    { parts: ['氵', '去'], char: '法', word: '方法', hint: '三点水加去' },
    { parts: ['氵', '目'], char: '泪', word: '眼泪', hint: '眼里流出的水' },
    { parts: ['火', '丁'], char: '灯', word: '台灯', hint: '火旁加丁' },
    { parts: ['火', '因'], char: '烟', word: '烟雾', hint: '火起的因' },
    /* ---------- 第 86—166 字：挑战段扩充 ---------- */
    { parts: ['夕', '夕'], char: '多', word: '许多', hint: '两个夕叠起来' },
    { parts: ['山', '山'], char: '出', word: '出门', hint: '两个山叠起来' },
    { parts: ['可', '可'], char: '哥', word: '哥哥', hint: '两个可叠起来' },
    { parts: ['习', '习'], char: '羽', word: '羽毛', hint: '两个习并排' },
    { parts: ['口', '鸟'], char: '鸣', word: '鸣叫', hint: '小鸟张口叫' },
    { parts: ['小', '土'], char: '尘', word: '灰尘', hint: '小小的土就是灰尘' },
    { parts: ['日', '一'], char: '旦', word: '元旦', hint: '太阳升出地平线' },
    { parts: ['舌', '甘'], char: '甜', word: '甜美', hint: '舌头尝到甘甜' },
    { parts: ['口', '欠'], char: '吹', word: '吹风', hint: '用口吹气' },
    { parts: ['口', '昌'], char: '唱', word: '唱歌', hint: '张口高声唱' },
    { parts: ['口', '巴'], char: '吧', word: '好吧', hint: '口旁加巴' },
    { parts: ['口', '牙'], char: '呀', word: '哎呀', hint: '口旁加牙' },
    { parts: ['口', '木'], char: '呆', word: '呆住', hint: '口上顶着木头脑袋' },
    { parts: ['木', '口'], char: '杏', word: '杏子', hint: '木头下面一张口' },
    { parts: ['口', '木'], char: '困', word: '困难', hint: '树被围在框框里' },
    { parts: ['口', '口'], char: '回', word: '回家', hint: '大口套小口' },
    { parts: ['口', '大'], char: '因', word: '因为', hint: '大口框住大' },
    { parts: ['口', '元'], char: '园', word: '公园', hint: '围墙里的公园' },
    { parts: ['口', '玉'], char: '国', word: '国家', hint: '玉藏在围墙里' },
    { parts: ['氵', '干'], char: '汗', word: '汗水', hint: '三点水加干' },
    { parts: ['氵', '工'], char: '江', word: '江水', hint: '三点水加工' },
    { parts: ['氵', '每'], char: '海', word: '大海', hint: '三点水加每' },
    { parts: ['氵', '羊'], char: '洋', word: '海洋', hint: '海里的水多得像羊群' },
    { parts: ['木', '对'], char: '树', word: '大树', hint: '木旁加对' },
    { parts: ['木', '寸'], char: '村', word: '村子', hint: '木旁加寸' },
    { parts: ['木', '反'], char: '板', word: '木板', hint: '木旁加反' },
    { parts: ['木', '兆'], char: '桃', word: '桃子', hint: '木旁加兆' },
    { parts: ['木', '公'], char: '松', word: '松树', hint: '木旁加公' },
    { parts: ['木', '乔'], char: '桥', word: '小桥', hint: '木头架起小桥' },
    { parts: ['木', '才'], char: '材', word: '木材', hint: '木旁加才' },
    { parts: ['木', '果'], char: '棵', word: '一棵树', hint: '木旁加果' },
    { parts: ['日', '西'], char: '晒', word: '晒太阳', hint: '太阳把东西晒干' },
    { parts: ['日', '免'], char: '晚', word: '晚上', hint: '太阳落下天就晚了' },
    { parts: ['日', '寸'], char: '时', word: '时间', hint: '太阳走过就是时间' },
    { parts: ['日', '乍'], char: '昨', word: '昨天', hint: '太阳落山就成了昨天' },
    { parts: ['虫', '马'], char: '蚂', word: '蚂蚁', hint: '虫旁加马' },
    { parts: ['虫', '文'], char: '蚊', word: '蚊子', hint: '虫旁加文' },
    { parts: ['犭', '苗'], char: '猫', word: '小猫', hint: '反犬旁加苗' },
    { parts: ['犭', '句'], char: '狗', word: '小狗', hint: '反犬旁加句' },
    { parts: ['犭', '者'], char: '猪', word: '小猪', hint: '反犬旁加者' },
    { parts: ['女', '生'], char: '姓', word: '姓名', hint: '女生为姓' },
    { parts: ['女', '古'], char: '姑', word: '姑姑', hint: '女旁加古' },
    { parts: ['女', '圭'], char: '娃', word: '娃娃', hint: '女旁加圭' },
    { parts: ['忄', '白'], char: '怕', word: '害怕', hint: '心里发白就害怕' },
    { parts: ['忄', '亡'], char: '忙', word: '帮忙', hint: '心急急忙忙' },
    { parts: ['亻', '门'], char: '们', word: '我们', hint: '单人旁加门' },
    { parts: ['亻', '也'], char: '他', word: '他们', hint: '单人旁加也' },
    { parts: ['亻', '立'], char: '位', word: '位子', hint: '单人旁加立' },
    { parts: ['亻', '山'], char: '仙', word: '仙人', hint: '山里住着仙人' },
    { parts: ['亻', '本'], char: '体', word: '身体', hint: '人的根本就是身体' },
    { parts: ['扌', '包'], char: '抱', word: '拥抱', hint: '用手抱住' },
    { parts: ['扌', '合'], char: '拾', word: '拾起', hint: '提手旁加合' },
    { parts: ['艹', '早'], char: '草', word: '小草', hint: '草字头加早' },
    { parts: ['艹', '采'], char: '菜', word: '青菜', hint: '草字头加采' },
    { parts: ['艹', '牙'], char: '芽', word: '嫩芽', hint: '草字头加牙' },
    { parts: ['雨', '务'], char: '雾', word: '大雾', hint: '雨字头加务' },
    { parts: ['足', '易'], char: '踢', word: '踢球', hint: '足旁加易' },
    { parts: ['身', '朵'], char: '躲', word: '躲藏', hint: '身子躲到花朵后面' },
    { parts: ['身', '尚'], char: '躺', word: '躺下', hint: '身子靠在床上' },
    { parts: ['车', '仑'], char: '轮', word: '车轮', hint: '车旁加仑' },
    { parts: ['阝', '日'], char: '阳', word: '太阳', hint: '双耳旁加日' },
    { parts: ['辶', '力'], char: '边', word: '旁边', hint: '用脚走到边上' },
    { parts: ['辶', '寸'], char: '过', word: '过年', hint: '走之旁加寸' },
    { parts: ['辶', '云'], char: '运', word: '运动', hint: '走之旁加云' },
    { parts: ['辶', '元'], char: '远', word: '远方', hint: '走得远就到远方' },
    { parts: ['辶', '斤'], char: '近', word: '远近', hint: '走过去就近了' },
    { parts: ['辶', '井'], char: '进', word: '进门', hint: '走进门里' },
    { parts: ['今', '心'], char: '念', word: '想念', hint: '今天挂在心上' },
    { parts: ['亡', '心'], char: '忘', word: '忘记', hint: '心都跑丢了' },
    { parts: ['禾', '口'], char: '和', word: '和好', hint: '禾旁加口' },
    { parts: ['禾', '中'], char: '种', word: '种花', hint: '禾旁加中' },
    { parts: ['禾', '子'], char: '季', word: '季节', hint: '禾旁加子' },
    { parts: ['音', '心'], char: '意', word: '意思', hint: '心里的声音就是意思' },
    { parts: ['人', '王'], char: '全', word: '全部', hint: '王字头上一个人' },
    { parts: ['今', '口'], char: '含', word: '包含', hint: '今字下面一张口' },
    { parts: ['立', '占'], char: '站', word: '站立', hint: '站着占个位子' },
    { parts: ['手', '目'], char: '看', word: '看书', hint: '手搭在眼睛上远望' },
    { parts: ['丁', '页'], char: '顶', word: '山顶', hint: '页旁加丁' },
    /* ---------- 第 167—263 字：翻倍扩充 ---------- */
    { parts: ['口', '少'], char: '吵', word: '吵闹', hint: '嘴巴发出小声音' },
    { parts: ['口', '向'], char: '响', word: '响声', hint: '口旁加向' },
    { parts: ['一', '大'], char: '天', word: '蓝天', hint: '大字头上顶一笔' },
    { parts: ['爪', '木'], char: '采', word: '采花', hint: '爪子爬上树' },
    { parts: ['爪', '巴'], char: '爬', word: '爬山', hint: '爪子往外爬' },
    { parts: ['耳', '总'], char: '聪', word: '聪明', hint: '耳朵灵就聪明' },
    { parts: ['氵', '皮'], char: '波', word: '波浪', hint: '水的皮肤起波纹' },
    { parts: ['氵', '由'], char: '油', word: '加油', hint: '三点水加由' },
    { parts: ['氵', '肖'], char: '消', word: '消失', hint: '水一样的消息不见了' },
    { parts: ['氵', '十'], char: '汁', word: '果汁', hint: '三点水加十' },
    { parts: ['氵', '包'], char: '泡', word: '泡泡', hint: '水里的包包' },
    { parts: ['木', '羊'], char: '样', word: '样子', hint: '木旁加羊' },
    { parts: ['木', '风'], char: '枫', word: '枫叶', hint: '树上的风吹来' },
    { parts: ['木', '白'], char: '柏', word: '柏树', hint: '木旁加白' },
    { parts: ['木', '每'], char: '梅', word: '梅花', hint: '木旁加每' },
    { parts: ['木', '专'], char: '转', word: '转圈', hint: '车一动就转起来' },
    { parts: ['亻', '象'], char: '像', word: '好像', hint: '人像大象一样' },
    { parts: ['亻', '火'], char: '伙', word: '伙伴', hint: '人多的火伴' },
    { parts: ['亻', '半'], char: '伴', word: '同伴', hint: '人在旁边做伴' },
    { parts: ['亻', '申'], char: '伸', word: '伸手', hint: '人把手伸长' },
    { parts: ['纟', '吉'], char: '结', word: '打结', hint: '丝线打个结' },
    { parts: ['纟', '工'], char: '红', word: '红色', hint: '丝线红彤彤' },
    { parts: ['纟', '及'], char: '级', word: '升级', hint: '丝线一级一级' },
    { parts: ['纟', '氏'], char: '纸', word: '白纸', hint: '丝绵做的纸' },
    { parts: ['口', '合'], char: '哈', word: '哈哈', hint: '张开嘴哈哈笑' },
    { parts: ['口', '乎'], char: '呼', word: '呼呼', hint: '风在口边呼呼吹' },
    { parts: ['口', '交'], char: '咬', word: '咬苹果', hint: '用口咬一口' },
    { parts: ['口', '丁'], char: '叮', word: '叮咚', hint: '口旁加丁' },
    { parts: ['门', '心'], char: '闷', word: '闷热', hint: '心被关在门里' },
    { parts: ['门', '耳'], char: '闻', word: '新闻', hint: '用耳朵在门里听' },
    { parts: ['日', '音'], char: '暗', word: '天暗', hint: '太阳没了声音就暗了' },
    { parts: ['户', '方'], char: '房', word: '房子', hint: '一户人家的方块屋' },
    { parts: ['雨', '路'], char: '露', word: '露珠', hint: '雨落在路上' },
    { parts: ['土', '成'], char: '城', word: '城堡', hint: '土墙围成的城' },
    { parts: ['土', '皮'], char: '坡', word: '山坡', hint: '土的斜坡' },
    { parts: ['子', '小'], char: '孙', word: '孙子', hint: '家里小的那个' },
    { parts: ['子', '亥'], char: '孩', word: '孩子', hint: '子旁加亥' },
    { parts: ['宀', '女'], char: '安', word: '平安', hint: '屋檐下的女孩很安全' },
    { parts: ['宀', '火'], char: '灾', word: '火灾', hint: '火跑进屋子就成灾' },
    { parts: ['宀', '豕'], char: '家', word: '家人', hint: '屋檐下养小猪' },
    { parts: ['宀', '龙'], char: '宠', word: '宠物', hint: '龙待在屋里被宠着' },
    { parts: ['穴', '工'], char: '空', word: '天空', hint: '洞里什么都没有' },
    { parts: ['穴', '犬'], char: '突', word: '突然', hint: '狗从洞里突然冲出' },
    { parts: ['广', '木'], char: '床', word: '床铺', hint: '屋檐下有木头床' },
    { parts: ['云', '力'], char: '动', word: '运动', hint: '用力就动起来' },
    { parts: ['又', '欠'], char: '欢', word: '欢乐', hint: '又唱又笑多欢喜' },
    { parts: ['又', '寸'], char: '对', word: '对了', hint: '又字加一寸' },
    { parts: ['力', '口'], char: '加', word: '加油', hint: '用力喊着加' },
    { parts: ['田', '介'], char: '界', word: '世界', hint: '田地分出边界' },
    { parts: ['弓', '长'], char: '张', word: '张开', hint: '弓拉长就张开' },
    { parts: ['王', '元'], char: '玩', word: '玩耍', hint: '王字旁加元' },
    { parts: ['王', '求'], char: '球', word: '皮球', hint: '王字旁加求' },
    { parts: ['羊', '大'], char: '美', word: '美丽', hint: '羊养得大就美' },
    { parts: ['相', '心'], char: '想', word: '想家', hint: '眼睛看着心里想' },
    { parts: ['目', '民'], char: '眠', word: '安眠', hint: '闭上眼睛入睡' },
    { parts: ['目', '艮'], char: '眼', word: '眼睛', hint: '目旁加艮' },
    { parts: ['目', '垂'], char: '睡', word: '睡觉', hint: '眼皮垂下来就睡了' },
    { parts: ['扌', '莫'], char: '摸', word: '摸头', hint: '用手莫一莫' },
    { parts: ['扌', '台'], char: '抬', word: '抬头', hint: '手往台上抬' },
    { parts: ['扌', '旨'], char: '指', word: '手指', hint: '手朝着目标指' },
    { parts: ['米', '分'], char: '粉', word: '粉色', hint: '米粉细细的' },
    { parts: ['米', '立'], char: '粒', word: '米粒', hint: '一粒米站着' },
    { parts: ['米', '唐'], char: '糖', word: '糖果', hint: '米做的甜糖' },
    { parts: ['西', '女'], char: '要', word: '要不要', hint: '西边的女孩要' },
    { parts: ['艹', '平'], char: '苹', word: '苹果', hint: '草原上的平地' },
    { parts: ['艹', '古'], char: '苦', word: '苦味', hint: '草里的古怪味道' },
    { parts: ['虫', '工'], char: '虹', word: '彩虹', hint: '雨后小虫变彩桥' },
    { parts: ['讠', '果'], char: '课', word: '上课', hint: '说话像结果实' },
    { parts: ['讠', '吾'], char: '语', word: '谜语', hint: '说话靠我自己' },
    { parts: ['讠', '兑'], char: '说', word: '说话', hint: '开口兑换话语' },
    { parts: ['讠', '午'], char: '许', word: '也许', hint: '午时说的话' },
    { parts: ['走', '己'], char: '起', word: '起床', hint: '走靠自己起来' },
    { parts: ['走', '取'], char: '趣', word: '有趣', hint: '走着去取真有趣' },
    { parts: ['辶', '首'], char: '道', word: '道路', hint: '走着找头脑认路' },
    { parts: ['冫', '中'], char: '冲', word: '冲浪', hint: '冰上往前冲' },
    { parts: ['冫', '京'], char: '凉', word: '凉快', hint: '冰过的北京凉快' },
    { parts: ['冫', '令'], char: '冷', word: '冷水', hint: '冰令水变冷' },
    { parts: ['亠', '巾'], char: '市', word: '城市', hint: '头上戴巾去赶集' },
    { parts: ['合', '鸟'], char: '鸽', word: '鸽子', hint: '会合群的鸟' },
    { parts: ['君', '羊'], char: '群', word: '羊群', hint: '管羊的君子' },
    { parts: ['马', '户'], char: '驴', word: '毛驴', hint: '马家的门口小亲戚' },
    { parts: ['马', '奇'], char: '骑', word: '骑马', hint: '骑上奇怪的快马' },
    { parts: ['火', '少'], char: '炒', word: '炒菜', hint: '火苗少的快翻炒' },
    { parts: ['白', '勺'], char: '的', word: '我的', hint: '白勺就是的' },
    { parts: ['白', '水'], char: '泉', word: '泉水', hint: '白水冒出来是泉' },
    { parts: ['上', '下'], char: '卡', word: '卡片', hint: '上下夹住卡住了' },
    { parts: ['斤', '口'], char: '听', word: '听话', hint: '用口用耳认真听' },
    { parts: ['月', '半'], char: '胖', word: '胖胖', hint: '月圆了半月变胖' },
    { parts: ['田', '心'], char: '思', word: '思念', hint: '田上有心在思考' },
    { parts: ['士', '心'], char: '志', word: '志气', hint: '士兵的心有志气' },
    { parts: ['竹', '毛'], char: '笔', word: '画笔', hint: '竹竿加毛做笔' },
    { parts: ['竹', '夭'], char: '笑', word: '笑脸', hint: '竹子弯腰像大笑' },
    { parts: ['竹', '由'], char: '笛', word: '竹笛', hint: '竹管吹出声音' },
    { parts: ['立', '里'], char: '童', word: '童话', hint: '站在里头的儿童' }
  ];

  /* 偏旁含义：用于「偏旁分类」题型 */
  var RADICALS = [
    { r: '氵', mean: '和水有关' }, { r: '木', mean: '和树木有关' },
    { r: '口', mean: '和嘴巴说话有关' }, { r: '火', mean: '和火有关' },
    { r: '虫', mean: '和小虫子有关' }, { r: '艹', mean: '和花草植物有关' },
    { r: '雨', mean: '和下雨天气有关' }, { r: '目', mean: '和眼睛有关' },
    { r: '足', mean: '和脚有关' }, { r: '山', mean: '和大山有关' },
    { r: '女', mean: '和女孩子有关' }, { r: '扌', mean: '和手有关' },
    { r: '犭', mean: '和小动物有关' }, { r: '讠', mean: '和说话有关' },
    { r: '忄', mean: '和心情有关' }, { r: '辶', mean: '和走路有关' },
    { r: '纟', mean: '和线绳有关' }, { r: '宀', mean: '和房屋有关' },
    { r: '穴', mean: '和洞有关' }, { r: '冫', mean: '和冰冷有关' },
    { r: '竹', mean: '和竹子有关' }, { r: '米', mean: '和粮食有关' }
  ];

  var ALL_PARTS = [];
  WORDS.forEach(function (w) {
    w.parts.forEach(function (p) {
      if (ALL_PARTS.indexOf(p) === -1) { ALL_PARTS.push(p); }
    });
  });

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
      pool: tier === 0 ? WORDS.slice(0, 20) : (tier === 1 ? WORDS.slice(0, 120) : WORDS),
      questions: 3 + tier + Math.floor(step / 5),   // 3 ~ 8 题
      choices: tier === 0 ? 3 : (tier === 1 ? 4 : 5)
    };
  }

  P.Games.hanzi = {
    stages: [
      { name: '象形好朋友', band: '3—4 岁', goal: '从熟悉的合体字开始，感知部件组合' },
      { name: '偏旁小达人', band: '4—5 岁', goal: '认识常见偏旁，补全缺失的部件' },
      { name: '造字小能手', band: '5—6 岁', goal: '区分形近字，猜出偏旁的小含义' }
    ],
    render: function (root, api, level) {
      var U = P.UI, S = P.Store;
      var cfg = config(level);
      var index = 0, solved = 0, q = null, options = [], picked = [], done = false;
      var usedChars = {};
      root.innerHTML = api.shell('汉字拼拼乐', '', '0 / ' + cfg.questions + ' 字', level, 'hanzi');

      var BUILD_QS = ['「{w}」的{c}', '拼出「{w}」的{c}字', '「{w}」这个词里的{c}，用哪两块部件拼？'];

      /* 三种题型：build 拼部件 / missing 补缺失部件 / radical 偏旁含义 */
      function makeQ() {
        var roll = Math.random();
        var mode = tierMode(roll);
        if (mode === 'radical') {
          var pool = cfg.choices === 3 ? RADICALS.slice(0, 8) : RADICALS;
          var rd = pool[Math.floor(Math.random() * pool.length)];
          var wrongs = shuffle(pool.filter(function (x) { return x !== rd; })).slice(0, 3);
          return { mode: 'radical', radical: rd,
            prompt: Math.random() < 0.5
              ? '「' + rd.r + '」这个偏旁和什么有关？'
              : '看到「' + rd.r + '」，你会想到什么？',
            options: shuffle([{ label: rd.mean }].concat(wrongs.map(function (x) { return { label: x.mean }; }))),
            answer: rd.mean };
        }
        var w = pickWord();
        /* 两个部件相同的字（朋/昌/炎/回…）没有「缺失的一半」，改出拼字题 */
        if (mode === 'missing' && w.parts[0] === w.parts[1]) { mode = 'build'; }
        if (mode === 'missing') {
          var given = w.parts[Math.random() < 0.5 ? 0 : 1];
          var missing = w.parts.filter(function (p) { return p !== given; })[0];
          var dis = shuffle(ALL_PARTS.filter(function (p) {
            return p !== missing && p !== given && w.parts.indexOf(p) === -1;
          })).slice(0, cfg.choices - 1);
          return { mode: 'missing', word: w, given: given,
            prompt: Math.random() < 0.5
              ? '拼「' + w.char + '」还差一个部件，它是谁？'
              : '「' + w.char + '」里缺了一块，补上它！',
            options: shuffle([{ label: missing }].concat(dis.map(function (p) { return { label: p }; }))),
            answer: missing };
        }
        var distractors = shuffle(ALL_PARTS.filter(function (p) {
          return w.parts.indexOf(p) === -1;
        })).slice(0, cfg.choices - 2);
        var tpl = BUILD_QS[Math.floor(Math.random() * BUILD_QS.length)];
        return { mode: 'build', word: w,
          prompt: tpl.replace('{w}', w.word).replace('{c}', w.char),
          options: shuffle(w.parts.concat(distractors)),
          answer: w.parts.slice().sort().join('') };
      }
      function tierMode(roll) {
        if (cfg.choices === 3) { return roll < 0.6 ? 'build' : (roll < 0.9 ? 'missing' : 'radical'); }
        if (cfg.choices === 4) { return roll < 0.6 ? 'build' : (roll < 0.85 ? 'missing' : 'radical'); }
        return roll < 0.5 ? 'build' : (roll < 0.8 ? 'missing' : 'radical');
      }
      function pickWord() {
        var tries = 0, w;
        do {
          w = cfg.pool[Math.floor(Math.random() * cfg.pool.length)];
          tries += 1;
        } while (usedChars[w.char] && tries < 24);
        usedChars[w.char] = 1;
        return w;
      }

      var nextQ = P.Lib.bagger(makeQ, null, 'hanzi');

      function next() {
        if (index >= cfg.questions) {
          api.finish('hanzi', level, '本关拼出 ' + solved + ' 个汉字，认识了新的部件朋友！');
          return;
        }
        q = nextQ();
        options = q.options;
        picked = [];
        done = false;
        draw();
      }

      function draw() {
        var html = '<div class="row center" style="gap:14px;">';
        if (q.mode === 'radical') {
          html += '<div style="font-size:2.6em;font-weight:700;line-height:1;">' + q.radical.r + '</div>'
            + '<div style="text-align:left;"><div class="prompt">' + q.prompt + '</div>'
            + '<div class="muted small">偏旁是一块小路标，告诉我们这个字在说谁。</div></div></div>';
        } else if (q.mode === 'missing') {
          html += '<div style="font-size:2.6em;font-weight:700;line-height:1;">' + q.word.char + '</div>'
            + '<div style="text-align:left;"><div class="prompt">' + q.prompt + '</div>'
            + '<div class="muted small">' + q.word.hint + '　已知部件：' + q.given + '</div></div></div>';
        } else {
          html += '<div style="font-size:2.6em;font-weight:700;line-height:1;">' + q.word.char + '</div>'
            + '<div style="text-align:left;"><div class="prompt">' + q.prompt + '</div>'
            + '<div class="muted small">' + q.word.hint + '</div></div></div>';
        }
        html += '<div class="choice-grid choice-grid-' + (options.length === 5 ? 3 : Math.min(options.length, 4)) + '">';
        options.forEach(function (o, i) {
          var label = typeof o === 'string' ? o : o.label;
          var sel = picked.indexOf(i) >= 0;
          html += '<button type="button" class="choice' + (sel ? ' chosen' : '') + '" data-act="opt" data-arg="' + i + '">'
            + '<span style="font-size:1.8em;font-weight:700;">' + label + '</span></button>';
        });
        html += '</div>';
        api.stage().innerHTML = html;
        api.score(solved + ' / ' + cfg.questions + ' 字');
      }

      function succeed(msg) {
        done = true;
        solved += 1;
        index += 1;
        api.say(msg);
      }

      U.bind(api.stage(), function (act, arg) {
        if (act === 'next-q') { index += 1; next(); return; }
        if (act !== 'opt' || done) { return; }
        var i = Number(arg);
        var opt = options[i];
        var label = typeof opt === 'string' ? opt : opt.label;

        if (q.mode !== 'build') {
          if (label === q.answer) {
            succeed(q.mode === 'radical'
              ? '对啦！「' + q.radical.r + '」' + q.answer + '。'
              : '对啦！' + q.given + ' + ' + q.answer + ' = ' + q.word.char + '（' + q.word.word + '）');
            if (q.mode === 'missing') { S.collect('hanzi-' + q.word.char); }
            draw();
          } else {
            api.say(q.mode === 'radical' ? '再想想这个偏旁像什么，提示一下～' : '还差一点，再想想提示哦。');
          }
          if (done) {
            api.stage().insertAdjacentHTML('beforeend',
              '<div class="gap-top">' + P.UI.btn('下一字', 'next-q', null, 'pill-dark') + '</div>');
          }
          if (index >= cfg.questions && done) {
            api.finish('hanzi', level, '本关拼出 ' + solved + ' 个汉字！');
          }
          return;
        }

        var at = picked.indexOf(i);
        if (at >= 0) { picked.splice(at, 1); draw(); return; }
        if (picked.length >= 2) { return; }
        picked.push(i);
        if (picked.length === 2) {
          var got = picked.map(function (k) {
            var o = options[k];
            return typeof o === 'string' ? o : o.label;
          }).sort().join('');
          if (got === q.answer) {
            succeed('拼对啦！' + q.word.parts.join(' + ') + ' = ' + q.word.char + '（' + q.word.word + '）');
            S.collect('hanzi-' + q.word.char);
          } else {
            api.say('还不对哦，再想想「' + q.word.hint + '」。');
            picked = [];
          }
        }
        draw();
        if (done) {
          api.stage().insertAdjacentHTML('beforeend',
            '<div class="gap-top">' + P.UI.btn('下一字', 'next-q', null, 'pill-dark') + '</div>');
        }
        if (index >= cfg.questions && done) {
          api.finish('hanzi', level, '本关拼出 ' + solved + ' 个汉字！');
        }
      });

      next();
    }
  };
})(window);
