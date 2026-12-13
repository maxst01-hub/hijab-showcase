import os, io, json, urllib.request
from PIL import Image

ROOT = r'C:/Users/28790/AccioWork/2026-12-13-12-23-52-914-207b315c/hijab-showcase'
ART = os.path.join(ROOT, 'public', 'art')
BASE = 'https://arisava.com/images'
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

# local name -> remote path
MAP = {
    'hero': f'{BASE}/home/banner-1.png',
    'cover-everyday-modal': f'{BASE}/plain-modal/color-4/1.png',
    'cover-bamboo-jersey': f'{BASE}/jersey/bamboo/navy/1.png',
    'cover-printed-chiffon': f'{BASE}/printed-modal/rose-marble/1.png',

    'modal-sandstone-1': f'{BASE}/plain-modal/color-4/1.png',
    'modal-sandstone-2': f'{BASE}/plain-modal/color-4/2.png',
    'modal-sandstone-3': f'{BASE}/plain-modal/color-4/3.png',
    'modal-olive-1': f'{BASE}/plain-modal/color-3/1.png',
    'modal-olive-2': f'{BASE}/plain-modal/color-3/2.png',
    'modal-olive-3': f'{BASE}/plain-modal/color-3/3.png',
    'modal-ink-1': f'{BASE}/plain-modal/color-5/1.png',
    'modal-ink-2': f'{BASE}/plain-modal/color-5/2.png',
    'modal-ink-3': f'{BASE}/plain-modal/color-5/3.png',

    'jersey-espresso-1': f'{BASE}/jersey/bamboo/espresso/1.png',
    'jersey-espresso-2': f'{BASE}/jersey/bamboo/espresso/2.png',
    'jersey-espresso-3': f'{BASE}/jersey/bamboo/espresso/3.png',
    'jersey-clay-1': f'{BASE}/jersey/bamboo/mocha/1.png',
    'jersey-clay-2': f'{BASE}/jersey/bamboo/mocha/2.png',
    'jersey-clay-3': f'{BASE}/jersey/bamboo/mocha/3.png',
    'jersey-storm-1': f'{BASE}/jersey/bamboo/navy/1.png',
    'jersey-storm-2': f'{BASE}/jersey/bamboo/navy/2.png',
    'jersey-storm-3': f'{BASE}/jersey/bamboo/navy/3.png',

    'print-dune-1': f'{BASE}/printed-modal/stone-polka-dot/1.png',
    'print-dune-2': f'{BASE}/printed-modal/stone-polka-dot/2.png',
    'print-dune-3': f'{BASE}/printed-modal/stone-polka-dot/3.png',
    'print-leaf-1': f'{BASE}/printed-modal/olive-paisley/1.png',
    'print-leaf-2': f'{BASE}/printed-modal/olive-paisley/2.png',
    'print-leaf-3': f'{BASE}/printed-modal/olive-paisley/3.png',
    'print-bloom-1': f'{BASE}/printed-modal/rose-marble/1.png',
    'print-bloom-2': f'{BASE}/printed-modal/rose-marble/2.png',
    'print-bloom-3': f'{BASE}/printed-modal/rose-marble/3.png',

    'journal-drape': f'{BASE}/plain-modal/color-1/2.png',
    'journal-capsule': f'{BASE}/printed-modal/azure-cloud/1.png',
}

MAX_W = 1400
QUALITY = 84
report = []
cache = {}

def fetch(url):
    if url in cache:
        return cache[url]
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    cache[url] = data
    return data

ok, fail = 0, 0
for name, url in MAP.items():
    out = os.path.join(ART, f'{name}.jpg')
    try:
        raw = fetch(url)
        img = Image.open(io.BytesIO(raw))
        src_size = img.size
        img = img.convert('RGBA')
        if img.width > MAX_W:
            h = round(img.height * MAX_W / img.width)
            img = img.resize((MAX_W, h), Image.LANCZOS)
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        bg.save(out, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
        kb = round(os.path.getsize(out) / 1024)
        report.append(f'OK   {name}.jpg  src={src_size[0]}x{src_size[1]}  out={bg.width}x{bg.height}  {kb}KB')
        ok += 1
    except Exception as e:
        report.append(f'FAIL {name}  {type(e).__name__}: {e}')
        fail += 1

print('\n'.join(report))
print(f'\nsummary: ok={ok} fail={fail} total_bytes={sum(os.path.getsize(os.path.join(ART, f)) for f in os.listdir(ART) if f.endswith(".jpg")) // 1024}KB')
