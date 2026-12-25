"""Generate the unified 1200×630 social preview image.

Destination count and code prefixes are read from site-data.json so the card
stays in sync when a destination is added. The supplied cainiao.jpg is the
brand logo; cainiao.ico is the browser favicon.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'site-data.json').read_text(encoding='utf-8'))
out = ROOT / 'assets/social-card.png'
w, h = 1200, 630
im = Image.new('RGB', (w, h), '#f5f9ff')
pixels = im.load()
for y in range(h):
    for x in range(w):
        blend = x / w * 0.35 + y / h * 0.11
        pixels[x, y] = (
            int(245 - 42 * blend),
            int(249 - 20 * blend),
            255,
        )

d = ImageDraw.Draw(im)
d.ellipse((790, -175, 1350, 385), outline='#bbd9ff', width=3)
d.ellipse((845, -121, 1280, 314), outline='#dceaff', width=2)
d.rounded_rectangle((65, 65, 1135, 565), radius=40, fill='#ffffff')
d.rounded_rectangle((760, 105, 1090, 525), radius=30, fill='#046efe')
d.ellipse((960, 80, 1115, 235), fill='#5ba2ff')

home = Path.home()
regular_candidates = [
    '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',
    'C:/Windows/Fonts/msyh.ttc',
    str(home / 'miniconda3/Library/Fonts/msyh.ttc'),
    '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    str(home / 'miniconda3/Lib/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans.ttf'),
    'C:/Windows/Fonts/arial.ttf',
]
bold_candidates = [
    '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',
    'C:/Windows/Fonts/msyhbd.ttc',
    str(home / 'miniconda3/Library/Fonts/msyhbd.ttc'),
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    str(home / 'miniconda3/Lib/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans-Bold.ttf'),
    'C:/Windows/Fonts/arialbd.ttf',
]


def first_existing(paths):
    for candidate in paths:
        if Path(candidate).exists():
            return candidate
    raise FileNotFoundError('No usable font found; install Noto CJK/Microsoft YaHei or DejaVu Sans.')


font = first_existing(regular_candidates)
bold = first_existing(bold_candidates)


def F(size, is_bold=False):
    return ImageFont.truetype(bold if is_bold else font, size)


n = len(DATA['destinations'])
prefixes = '  '.join(c['code'][:2] for c in DATA['destinations'])
d.text((108, 109), f"{DATA['site_name']}  /  SHIPPING CODE GUIDE", font=F(22, True), fill='#005bcc')
d.text((108, 192), 'Shipping promo codes', font=F(44, True), fill='#15263e')
d.text((108, 268), f'for {n} destinations', font=F(48, True), fill='#15263e')

# Shrink the prefix line until it fits the left text column.
prefix_size = 29
while prefix_size > 14 and d.textbbox((0, 0), prefixes, font=F(prefix_size, True))[2] > 590:
    prefix_size -= 1
d.text((108, 368), prefixes, font=F(prefix_size, True), fill='#697a91')
d.text((108, 433), f"Official Cainiao codes  ·  {DATA['discountPercent']}% off shipping", font=F(19, True), fill='#167451')

logo = Image.open(ROOT / DATA['logo'].lstrip('/')).convert('RGB').resize((220, 220), Image.Resampling.LANCZOS)
mask = Image.new('L', logo.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 220, 220), radius=28, fill=255)
im.paste(logo, (815, 135), mask)
d.text((925, 405), DATA['site_name'], font=F(31, True), fill='white', anchor='mm')
d.text((925, 455), 'CAINIAO GUIDE', font=F(15, True), fill='#dceaff', anchor='mm')

im.save(out, optimize=True)
print(out)
