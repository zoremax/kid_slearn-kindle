# -*- coding: utf-8 -*-
"""============================================================
 * 纸芽小乐园 · 公有领域博物铜版画批量采集（免费 · 零参数运行）
 * ------------------------------------------------------------
 * 从 Wikimedia Commons 的物种插画分类中抓取已抠白底的 19 世纪
 * 博物铜版画（Public domain），统一转灰阶、去白底、512×512 PNG。
 * 已生成的会跳过，支持断点续跑；完成后更新 js/art-png.js。
 * ============================================================="""
import os
import re
import html
import json
import time
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(BASE_DIR, 'assets', 'art')
SIZE = 512
UA = {'User-Agent': 'WorkBuddyPaperSprout/1.0 (educational illustration; research@example.com)'}

# 物种 → 拉丁学名（用于定位 Commons 分类）
LATIN = {
    'chick': 'Gallus_gallus_domesticus', 'rabbit': 'Oryctolagus_cuniculus',
    'panda': 'Ailuropoda_melanoleuca', 'fox': 'Vulpes_vulpes',
    'bear': 'Ursus_arctos', 'duck': 'Anas_platyrhynchos',
    'tiger': 'Panthera_tigris', 'frog': 'Rana_temporaria',
    'penguin': 'Aptenodytes_forsteri', 'owl': 'Tyto_alba',
    'fish': 'Cyprinus_carpio', 'elephant': 'Loxodonta_africana',
    'giraffe': 'Giraffa_camelopardalis', 'camel': 'Camelus_dromedarius',
    'whale': 'Megaptera_novaeangliae', 'dolphin': 'Tursiops_truncatus',
    'seal': 'Phoca_vitulina', 'turtle': 'Chelonia_mydas',
    'lizard': 'Iguana_iguana', 'butterfly': 'Danaus_plexippus',
    'bee': 'Apis_mellifera', 'snail': 'Helix_pomatia',
    'squirrel': 'Sciurus_vulgaris', 'horse': 'Equus_ferus_caballus',
    'cow': 'Bos_taurus', 'sheep': 'Ovis_aries',
    'crab': 'Carcinus_maenas', 'octopus': 'Octopus_vulgaris',
    'bat': 'Pteropus_vampyrus', 'kangaroo': 'Macropus_rufus',
    'crocodile': 'Crocodylus_niloticus', 'ant': 'Formica_rufa',
    'dino-trex': 'Tyrannosaurus', 'dino-tri': 'Triceratops',
    'dino-brachio': 'Brachiosaurus', 'dino-stego': 'Stegosaurus',
    'dino-velo': 'Velociraptor', 'dino-ankylo': 'Ankylosaurus',
    'dino-para': 'Parasaurolophus', 'dino-ptero': 'Pteranodon',
}


def urlopen(url, timeout=30):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout)


def cat_files(cat):
    url = 'https://commons.wikimedia.org/wiki/Category:' + urllib.parse.quote(cat.replace(' ', '_'), safe='():_,')
    try:
        s = urlopen(url).read().decode('utf-8', 'ignore')
    except Exception:
        return []
    return list(dict.fromkeys(html.unescape(x) for x in re.findall(r'title="File:([^"]+)"', s)))


def pick_white(keys):
    """优先挑白底单体图版"""
    out = []
    for k in keys:
        low = k.lower()
        if 'white background' in low or 'white_background' in low:
            score = 0
            if any(b in low for b in ['brockhaus', 'brehm', 'meyer', 'encyclop', 'illustrat', 'draw']):
                score += 3
            if low.endswith(('.png', '.jpg', '.jpeg')):
                score += 1
            if any(b in low for b in ['map', 'distribution', 'skeleton', 'skull', 'footprint', 'chart']):
                score -= 10
            out.append((score, k))
    out.sort(reverse=True)
    return [k for s, k in out if s > 0]


def process(raw, out):
    im = Image.open(raw).convert('RGB')
    im = ImageOps.grayscale(im)
    im = ImageOps.autocontrast(im, cutoff=1)
    # 白底转透明（保留主体内部高光）
    w, h = im.size
    bg = sorted([im.getpixel((2, 2)), im.getpixel((w - 3, 2)),
                 im.getpixel((2, h - 3)), im.getpixel((w - 3, h - 3))])[1:3]
    bg = sum(bg) / len(bg)
    thr = max(190, bg - 18)
    im = im.resize((SIZE, SIZE), Image.LANCZOS)
    px = im.load()
    alpha = Image.new('L', (SIZE, SIZE), 255)
    ap = alpha.load()
    from collections import deque
    seen = bytearray(SIZE * SIZE)
    q = deque()
    for x in range(SIZE):
        if px[x, 0] >= thr: q.append(x)
        if px[x, SIZE - 1] >= thr: q.append((SIZE - 1) * SIZE + x)
    for y in range(SIZE):
        if px[0, y] >= thr: q.append(y * SIZE)
        if px[SIZE - 1, y] >= thr: q.append(y * SIZE + SIZE - 1)
    while q:
        i = q.popleft()
        if seen[i]: continue
        seen[i] = 1
        x, y = i % SIZE, i // SIZE
        ap[x, y] = max(0, min(255, int((thr - px[x, y]) * 12)))
        if x > 0 and px[x - 1, y] >= thr and not seen[i - 1]: q.append(i - 1)
        if x < SIZE - 1 and px[x + 1, y] >= thr and not seen[i + 1]: q.append(i + 1)
        if y > 0 and px[x, y - 1] >= thr and not seen[i - SIZE]: q.append(i - SIZE)
        if y < SIZE - 1 and px[x, y + 1] >= thr and not seen[i + SIZE]: q.append(i + SIZE)
    rgba = im.convert('RGBA')
    rgba.putalpha(alpha)
    rgba.save(out, 'PNG', optimize=True)


def fetch_one(item):
    key, latin = item
    out = os.path.join(OUT_DIR, key + '.png')
    if os.path.exists(out) and os.path.getsize(out) > 4000:
        return key, 'SKIP', ''
    for cat in (latin + ' (illustrations)', latin):
        cands = pick_white(cat_files(cat))
        if cands:
            break
    if not cands:
        return key, 'NONE', ''
    for name in cands[:3]:
        url = ('https://commons.wikimedia.org/wiki/Special:FilePath/'
               + urllib.parse.quote(name.replace(' ', '_'), safe='()_,.-')
               + '?width=800')
        try:
            data = urlopen(url, timeout=40).read()
            raw = out + '.raw'
            with open(raw, 'wb') as f:
                f.write(data)
            process(raw, out)
            os.remove(raw)
            return key, 'OK', name
        except Exception as e:
            last = str(e)[:60]
            time.sleep(1)
    return key, 'ERR', last


def sync_manifest():
    keys = sorted(os.path.splitext(f)[0] for f in os.listdir(OUT_DIR) if f.endswith('.png'))
    with open(os.path.join(BASE_DIR, 'js', 'art-png.js'), 'w', encoding='utf-8') as f:
        f.write('/* 自动生成：大师级素描图清单，由 tools 脚本维护，勿手改 */\n')
        f.write('window.PS = window.PS || {};\n')
        f.write('window.PS.ART_PNG = ' + json.dumps({k: 1 for k in keys}) + ';\n')
    return len(keys)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    items = list(LATIN.items())
    print('START', len(items), 'species', flush=True)
    with ThreadPoolExecutor(max_workers=6) as ex:
        for key, status, info in ex.map(fetch_one, items):
            print(status, key, info[:95], flush=True)
    print('MANIFEST', sync_manifest(), flush=True)


if __name__ == '__main__':
    main()
