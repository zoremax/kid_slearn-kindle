# -*- coding: utf-8 -*-
"""============================================================
 * 纸芽小乐园 · 大师级黑白素描图形批量绘制（免费模型 · 零参数运行）
 * ------------------------------------------------------------
 * 直接双击/运行本脚本即可，无需任何命令行参数。
 * 想改生成范围、尺寸、等待间隔，只改下面「配置区」常量。
 * 已生成的图片会跳过，支持断点续跑；生成后自动去水印、抠白底、
 * 转灰阶、统一尺寸，网页端 P.Art.get() 会自动优先使用。
 * ============================================================="""
import os
import sys
import time
import json
import hashlib
import urllib.request
import urllib.parse
from collections import deque
from PIL import Image, ImageOps, ImageFilter

# ==================== 配置区 ====================
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(BASE_DIR, 'assets', 'art')
SIZE = 512                     # 输出统一尺寸（像素）
INTERVAL = 46                  # 免费接口限流 45 秒/张，留 1 秒余量
CROP_RIGHT = 0.075             # 裁掉右侧黑边与水印
CROP_BOTTOM = 0.065            # 裁掉底部水印
BG_TOLERANCE = 20              # 白底抠除容差
STYLE_HEAD = 'graphite pencil drawing of one complete '
STYLE_TAIL = (', full body entirely visible from head to tail, not cropped, '
              'natural history illustration, fine cross-hatching, centered on '
              'flat pure white paper, no border, no frame, no inset, no background, '
              'no gradient, no shadow, no text, no duplicate')
REV = 2                        # 改这个数字可整批换随机种子重绘
# ================================================

SUBJECTS = {
    # 首页与游戏图标
    'egg': 'a speckled bird egg standing upright',
    'findit': 'a square 3x3 grid of simple small geometric objects',
    'hanzi': 'a traditional Chinese calligraphy practice sheet with brush strokes',
    'clock': 'a classic round analog wall clock with hands and hour marks',
    'shop': 'a small wooden market stall with striped awning',
    'taskcard': 'a paper checklist card with a pencil and a checkmark',
    'shadow': 'a silhouette of a small animal cast on paper',
    'flip': 'two rectangular memory cards lying face down with simple pattern',
    'story': 'an open picture book with illustrated pages',
    'treasure': 'a small wooden treasure chest with a key',
    'count': 'wooden counting beads and numerals',
    'shape': 'a collection of basic geometric wooden blocks',
    'pattern': 'a row of alternating colored wooden beads',
    'safety': 'a red cross first aid kit and a safety helmet',
    'emotion': 'a set of expressive hand-drawn human faces',
    'rhythm': 'a small hand drum with a wooden drumstick',
    'drum': 'a round hand drum with taut drumhead and wooden rim',
    'badge': 'a circular award medal with ribbon',
    'cake': 'a birthday cake with candles',
    'safety-helmet': 'a protective hard hat',
    # 动物（博物图鉴）
    'chick': 'a fluffy baby chick in three-quarter view',
    'rabbit': 'a European rabbit sitting upright, long ears',
    'panda': 'a giant panda sitting with a bamboo shoot',
    'fox': 'a red fox standing in three-quarter view, bushy tail',
    'bear': 'a brown bear standing in three-quarter view',
    'duck': 'a mallard duck swimming, detailed plumage',
    'tiger': 'a Bengal tiger in three-quarter view, striped coat',
    'frog': 'a common frog sitting, detailed skin texture',
    'penguin': 'an emperor penguin standing upright',
    'owl': 'a barn owl perched, detailed feather texture',
    'fish': 'a carp fish in side view, detailed scales and fins',
    'elephant': 'an African elephant in three-quarter view, wrinkled skin and tusks',
    'giraffe': 'a reticulated giraffe standing, long neck and ossicones',
    'camel': 'a dromedary camel standing in side view',
    'whale': 'a humpback whale swimming in side view',
    'dolphin': 'a bottlenose dolphin leaping in side view',
    'seal': 'a harbour seal resting on a rock',
    'turtle': 'a sea turtle in three-quarter view, detailed shell scutes',
    'lizard': 'a green iguana in side view, detailed scales',
    'butterfly': 'a monarch butterfly with open wings, detailed wing veins',
    'bee': 'a honey bee in three-quarter view, detailed wings and legs',
    'snail': 'a garden snail with spiraled shell in side view',
    'squirrel': 'a red squirrel sitting with a bushy tail',
    'horse': 'a thoroughbred horse standing in three-quarter view',
    'cow': 'a dairy cow standing in three-quarter view',
    'sheep': 'a woolly sheep standing in three-quarter view',
    'crab': 'a shore crab in three-quarter view, detailed shell and claws',
    'octopus': 'an octopus with curled tentacles, detailed suckers',
    'bat': 'a fruit bat hanging with wings partly spread',
    'kangaroo': 'a red kangaroo standing upright with strong tail',
    'crocodile': 'a Nile crocodile in side view, detailed armored scales',
    'ant': 'a worker ant in three-quarter view, detailed segments',
    # 恐龙
    'dino-trex': 'anatomically accurate Tyrannosaurus rex in three-quarter view, '
                 'massive skull with teeth, tiny forelimbs, muscular hind legs, long horizontal tail, detailed scaly skin',
    'dino-tri': 'anatomically accurate Triceratops in three-quarter view, '
                'three facial horns, broad bony frill, beaked mouth, detailed skin',
    'dino-brachio': 'anatomically accurate Brachiosaurus in three-quarter view, '
                    'very long upright neck, small head, columnar forelimbs, long tapering tail',
    'dino-stego': 'anatomically accurate Stegosaurus in three-quarter view, '
                  'double alternating row of diamond dorsal plates, four tail spikes, small head',
    'dino-velo': 'anatomically accurate Velociraptor in three-quarter view, '
                 'feathered forelimbs, raised sickle claw, long stiff tail, slender snout',
    'dino-ankylo': 'anatomically accurate Ankylosaurus in three-quarter view, '
                   'heavy bony osteoderm armor, wide low body, massive clubbed tail',
    'dino-para': 'anatomically accurate Parasaurolophus in three-quarter view, '
                 'long curved backward tubular head crest, duck-billed snout, bipedal stance',
    'dino-ptero': 'anatomically accurate Pteranodon pterosaur in three-quarter view, '
                  'long pointed cranial crest, wide leathery wing membranes with finger bones',
    'dino-spino': 'anatomically accurate Spinosaurus in three-quarter view, '
                  'tall neural spine sail on back, long crocodile-like snout, robust bipedal stance',
    'dino-pachy': 'a full side-view museum illustration of a Pachycephalosaurus, the entire small animal drawn tiny in the center of frame like a zoology plate, '
                  'upright bipedal pose on two legs, thick dome skull, long stiff tail stretched behind for balance, whole body from head to tail tip inside the frame',
    'dino-diplo': 'a full side-view museum plate illustration of a Diplodocus with its neck curved in an S shape so the entire animal fits inside a square frame, '
                  'head at top right, long tail curling to bottom left, four columnar legs on the ground, complete body from head to tail tip visible, no cropping',
    'dino-thizi': 'anatomically accurate Therizinosaurus in three-quarter view, '
                  'pot belly, long neck small head, enormous three-fingered claws',
    # 工程车
    'excavator': 'modern hydraulic tracked excavator in three-quarter view, '
                 'articulated boom and dipper arm, toothed digging bucket, enclosed glass cab, detailed rubber tracks',
    'bulldozer': 'modern tracked bulldozer in three-quarter view, '
                 'wide curved front blade, hydraulic cylinders, enclosed cab, rear ripper, detailed track links',
    'crane': 'modern mobile telescopic truck crane in three-quarter view, '
             'extended lattice boom, steel cable and hanging hook block, outriggers, multi-axle chassis',
    'mixer': 'modern concrete mixer truck in three-quarter view, '
             'large tilted rotating drum with spiral blades, chassis and cab, discharge chute',
    'firetruck': 'modern fire engine truck in three-quarter view, '
                 'extendable roof ladder, light bar, hose reels, equipment compartments',
    'ambulance': 'modern emergency ambulance van in three-quarter view, '
                 'roof emergency light bar, side medical cross emblem, sliding door',
    'roller': 'heavy road roller compactor in three-quarter view, '
              'large smooth steel front drum, articulated frame, rear rubber tires, cab',
    'dumptruck': 'heavy articulated dump truck in three-quarter view, '
                 'raised hinged steel cargo bed, heavy tires, dump hydraulic rams',
    'sprinkler': 'a municipal green water sprinkler truck, cab in front and a large rounded white cylindrical water tank mounted directly on the truck chassis behind the cab, '
                 'a small ladder on the tank, water spraying from a rear nozzle, no box cargo, no trailer',
    'forklift': 'warehouse forklift truck in three-quarter view, '
                'vertical lifting mast with fork, small counterweight body, warning light',
    'tractor': 'farm agricultural tractor in three-quarter view, '
               'huge rear drive wheels, small front wheels, exhaust pipe, small cab',
    'bus': 'a classic city bus in three-quarter view, detailed windows and wheels',
    # 科学器材与天气天文
    'flask': 'a glass Erlenmeyer conical flask with graduated markings',
    'magnet': 'a horseshoe magnet with poles',
    'feather': 'one single isolated bird feather lying flat, detailed barbs along a central shaft, '
               'object only, no bird, no wings, no living animal',
    'coin': 'a shiny round metal coin with numeral one',
    'key': 'an old brass door key with round bow and teeth',
    'candle': 'a single thick white pillar candle standing upright with a small lit flame on top and melted wax drips down the side, '
              'no clock, no compass, no pocket watch',
    'paper': 'a blank white sheet of writing paper, slightly curled corner, faint ruled lines, lying flat on a desk, '
             'no cat, no animal, no plate',
    'sponge': 'a rectangular yellow kitchen sponge with small porous holes, one corner slightly compressed, lying on a flat surface, '
              'not a ball, not round',
    'rock': 'a faceted granite rock specimen',
    'wood': 'a cut wooden log showing annual growth rings',
    'spoon': 'a metal teaspoon with reflective surface',
    'iron': 'a cast iron clothes iron',
    'cork': 'a bottle cork with porous texture',
    'ice': 'a translucent ice cube with facets',
    'magnifier': 'a brass magnifying glass with wooden handle',
    'thermometer': 'a glass mercury thermometer with scale markings',
    'seed': 'a botanical bean seed with hilum',
    'sprout': 'a young seedling with two cotyledon leaves',
    'sun': 'the sun with radiating corona rays',
    'cloud': 'a cumulus cloud',
    'rain': 'a rain cloud with falling raindrops',
    'snow': 'a detailed six-pointed snowflake crystal',
    'wind': 'swirling wind currents with leaves',
    'saturn': 'planet Saturn with detailed tilted rings',
    'earth': 'planet Earth showing continents and clouds',
    'moon': 'a full moon with detailed craters and maria',
    # 水果、植物与静物
    'apple': 'a ripe apple with stem and leaf',
    'star': 'a five-pointed star',
    'leaf': 'a botanical maple leaf with detailed veins',
    'cup': 'a ceramic drinking mug with handle',
    'ball': 'a stitched leather ball',
    'flower': 'a blooming sunflower with detailed petals and seed head',
    'hat': 'a brimmed felt hat with ribbon',
    'book': 'a closed hardcover book with bookmark',
    'tree': 'a deciduous oak tree with detailed foliage',
    'banana': 'a bunch of ripe bananas',
    'grape': 'a cluster of grapes with vine leaf',
    'pear': 'a ripe pear with stem and leaf',
    'orange': 'a whole orange with a sliced half showing segments',
    'watermelon': 'a watermelon slice with seeds and rind',
    'piano': 'an upright piano with keys and pedals',
    'flute': 'a transverse wooden flute with finger holes',
    'guitar': 'an acoustic guitar with sound hole and strings',
    # 几何与情绪
    'face-happy': 'a simple expressive line drawing of a happy human face',
    'face-sad': 'a simple expressive line drawing of a sad human face',
    'face-angry': 'a simple expressive line drawing of an angry human face',
    'face-scared': 'a simple expressive line drawing of a frightened human face',
    'face-surprised': 'a simple expressive line drawing of a surprised human face',
    'face-calm': 'a simple expressive line drawing of a calm human face',
    's-circle': 'a perfect geometric circle',
    's-square': 'a perfect geometric square',
    's-triangle': 'a perfect equilateral triangle',
    's-rect': 'a perfect geometric rectangle',
    's-star': 'a perfect five-pointed star',
    's-heart': 'a clean geometric heart shape',
    's-diamond': 'a perfect geometric diamond rhombus',
    # 蒙氏教具与生活物品
    'mysterybag': 'a drawstring cloth mystery bag',
    'numberrod': 'a Montessori red and blue segmented number rod',
    'pinktower': 'a Montessori pink tower of graduated cubes',
    'threecard': 'a set of three Montessori language cards',
    'practical': 'a wooden dressing frame with button and zipper',
    'button': 'a four-hole sew-through button',
    'zip': 'a metal zipper partially closed',
    'shoe': 'a leather child shoe with laces',
    'towel': 'a folded cotton hand towel',
    'fork': 'a stainless steel dinner fork',
    'plate': 'a round ceramic dinner plate',
    'brush': 'a wooden hairbrush with bristles',
    'tray': 'a rectangular wooden Montessori carrying tray',
    # 动作与任务卡图标
    'clap': 'two hands clapping',
    'jump': 'a child jumping with arms raised',
    'read': 'a child reading an open book',
    'water': 'a watering can pouring water',
    'tidy': 'a tidy stack of folded clothes',
    'hug': 'two arms embracing in a warm hug',
}


# 抽象表意/几何/情绪图标由精准 SVG 绘制，避免生成图变形影响辨认
SVG_ONLY = {
    'findit', 'hanzi', 'clock', 'shadow', 'flip', 'story', 'treasure',
    'count', 'shape', 'pattern', 'safety', 'emotion', 'rhythm', 'drum',
    'badge', 'cake', 'mysterybag', 'numberrod', 'pinktower', 'threecard',
    'practical', 'clap', 'jump', 'read', 'water', 'tidy', 'hug',
    'face-happy', 'face-sad', 'face-angry', 'face-scared', 'face-surprised',
    'face-calm', 's-circle', 's-square', 's-triangle', 's-rect', 's-star',
    's-heart', 's-diamond', 'safety-helmet',
}
PRIORITY = [
    'dino-trex', 'dino-tri', 'dino-brachio', 'dino-stego',
    'dino-velo', 'dino-ankylo', 'dino-para', 'dino-ptero',
    'excavator', 'bulldozer', 'crane', 'mixer',
    'firetruck', 'ambulance', 'roller', 'dumptruck',
]
REALISTIC = [k for k in SUBJECTS.keys() if k not in SVG_ONLY]
# 先画恐龙与工程车，再画其余写实主体；已存在的 PNG 自动跳过
BATCH = [k for k in PRIORITY if k in REALISTIC] + [k for k in REALISTIC if k not in PRIORITY]


def build_prompt(key):
    # 只取第一句核心主体描述，过长会诱发模型拆成多个重影主体
    subject = SUBJECTS.get(key, key.replace('-', ' ')).split(',')[0]
    subject = subject.replace('in three-quarter view', '').replace('three-quarter view', '').strip()
    return STYLE_HEAD + subject + STYLE_TAIL


def strip_frame(im):
    """检测并裁掉模型偶尔生成的画框线"""
    g = ImageOps.grayscale(im)
    px, (w, h) = g.load(), g.size

    def dark_ratio(pos, vertical):
        cnt = tot = 0
        if vertical:
            for y in range(0, h, 4):
                tot += 1
                if px[pos, y] < 120: cnt += 1
        else:
            for x in range(0, w, 4):
                tot += 1
                if px[x, pos] < 120: cnt += 1
        return cnt / max(1, tot)

    left = right = top = bottom = 0
    lim = min(48, w // 4)
    for x in range(0, lim):
        if dark_ratio(x, True) > 0.45: left = x + 5
    for x in range(w - 1, w - lim, -1):
        if dark_ratio(x, True) > 0.45: right = w - x + 5
    for y in range(0, lim):
        if dark_ratio(y, False) > 0.45: top = y + 5
    for y in range(h - 1, h - lim, -1):
        if dark_ratio(y, False) > 0.45: bottom = h - y + 5
    if left or right or top or bottom:
        im = im.crop((left, top, w - right, h - bottom))
    return im


def clean_image(path):
    """去水印黑边、抠白底、转灰阶、统一尺寸"""
    im = Image.open(path).convert('RGB')
    w, h = im.size
    im = im.crop((0, 0, int(w * (1 - CROP_RIGHT)), int(h * (1 - CROP_BOTTOM))))
    w, h = im.size
    side = min(w, h)
    im = im.crop(((w - side) // 2, (h - side) // 2,
                  (w + side) // 2, (h + side) // 2))
    im = ImageOps.grayscale(im)
    im = strip_frame(im)
    im = im.resize((SIZE, SIZE), Image.LANCZOS)

    # 渐变/暗角背景归一化：大尺度模糊估计背景亮度场，把背景拉平为纸白
    field = im.filter(ImageFilter.GaussianBlur(radius=SIZE // 12))
    fp, gp = field.load(), im.load()
    for y in range(SIZE):
        for x in range(SIZE):
            b = max(70.0, float(fp[x, y]))
            v = gp[x, y] / b * 242.0
            gp[x, y] = 255 if v > 255 else int(v)
    im = ImageOps.autocontrast(im, cutoff=1)
    px = im.load()
    thr = 232

    # 从四边 flood fill 去掉与边缘连通的浅色背景，保留主体内部白色高光
    light = bytearray(SIZE * SIZE)
    for y in range(SIZE):
        row = y * SIZE
        for x in range(SIZE):
            if px[x, y] >= thr:
                light[row + x] = 1
    seen = bytearray(SIZE * SIZE)
    q = deque()
    for x in range(SIZE):
        q.append(x)
        q.append((SIZE - 1) * SIZE + x)
    for y in range(SIZE):
        q.append(y * SIZE)
        q.append(y * SIZE + SIZE - 1)
    while q:
        i = q.popleft()
        if seen[i] or not light[i]:
            continue
        seen[i] = 1
        x, y = i % SIZE, i // SIZE
        if x > 0: q.append(i - 1)
        if x < SIZE - 1: q.append(i + 1)
        if y > 0: q.append(i - SIZE)
        if y < SIZE - 1: q.append(i + SIZE)

    rgba = im.convert('RGBA')
    alpha = Image.new('L', (SIZE, SIZE), 255)
    ap = alpha.load()
    for i in range(SIZE * SIZE):
        if seen[i]:
            # 靠近背景阈值的边缘做柔和过渡
            x, y = i % SIZE, i // SIZE
            ap[x, y] = max(0, min(255, int((thr - px[x, y]) * 10)))
    rgba.putalpha(alpha)
    rgba.save(path, 'PNG', optimize=True)
    return rgba


def sync_manifest():
    """把已生成的 PNG 清单写入 js/art-png.js，网页端自动启用"""
    keys = sorted(os.path.splitext(f)[0] for f in os.listdir(OUT_DIR)
                  if f.endswith('.png') and not f.endswith('.raw'))
    js = os.path.join(BASE_DIR, 'js', 'art-png.js')
    with open(js, 'w', encoding='utf-8') as f:
        f.write('/* 自动生成：大师级素描图清单，由 tools/gen_art.py 维护，勿手改 */\n')
        f.write('window.PS = window.PS || {};\n')
        f.write('window.PS.ART_PNG = ' + json.dumps({k: 1 for k in keys}) + ';\n')
    print('MANIFEST', len(keys), flush=True)


def fetch_one(key):
    out = os.path.join(OUT_DIR, key + '.png')
    if os.path.exists(out) and os.path.getsize(out) > 4000:
        print('SKIP', key, flush=True)
        return True
    prompt = build_prompt(key)
    url = ('https://image.pollinations.ai/prompt/' + urllib.parse.quote(prompt, safe='')
           + '?width=%d&height=%d&nologo=true&seed=%d' % (SIZE, SIZE, int(hashlib.md5((key + str(REV)).encode()).hexdigest()[:6], 16)))
    raw = out + '.raw'
    for attempt in range(12):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'WorkBuddyPaperSprout/1.0'})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            if len(data) < 8000:
                raise RuntimeError('too small: %d' % len(data))
            with open(raw, 'wb') as f:
                f.write(data)
            clean_image(raw)
            os.replace(raw, out)
            sync_manifest()
            print('OK  ', key, os.path.getsize(out), flush=True)
            return True
        except Exception as e:
            msg = str(e)
            try:
                j = json.loads(open(raw, encoding='utf-8').read())
                msg = j.get('error', {}).get('message', msg)
            except Exception:
                pass
            wait = 48 if ('FREE_LIMIT' in msg or '402' in msg or '429' in msg) else 5
            print('WAIT', key, 'attempt', attempt + 1, msg[:90], '-> %ds' % wait, flush=True)
            time.sleep(wait)
    print('FAIL', key, flush=True)
    return False


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    todo = [k for k in BATCH if k in SUBJECTS]
    print('START', len(todo), 'images ->', OUT_DIR, flush=True)
    ok = 0
    for i, key in enumerate(todo):
        print('[%d/%d] %s' % (i + 1, len(todo), key), flush=True)
        if fetch_one(key):
            ok += 1
        if i < len(todo) - 1:
            time.sleep(INTERVAL)
    print('DONE', ok, '/', len(todo), flush=True)


if __name__ == '__main__':
    main()
