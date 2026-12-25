"""Build responsive versions of the reviewed Chinese checkout graphics. Requires Pillow."""
import json
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
assets = ROOT / 'assets' / 'coupon-images'
assets.mkdir(exist_ok=True)
manifest = json.loads((ROOT / 'content/coupon-images.json').read_text(encoding='utf-8'))
site = json.loads((ROOT / 'site-data.json').read_text(encoding='utf-8'))
total = 0
for market in site['destinations']:
    entry = manifest.get(market['slug'])
    if not entry or entry['code'] != market['code']:
        continue  # Never republish a graphic for a different code.
    source = ROOT / 'public' / entry['file']
    with Image.open(source) as im:
        if im.size != tuple(entry.get('sourceSize', [1672, 941])):
            raise ValueError(f'Check the new image dimensions: {source}')
        for width in (640, 1280):
            target = assets / f"{market['slug']}-{entry['code'].lower()}-{width}.webp"
            buf = BytesIO()
            size = (width, width * 9 // 16)
            rgb = im.convert('RGB')
            # The illustrated guide has safe margins; crop its background to 16:9 without stretching text.
            scaled = (ImageOps.fit(rgb, size, Image.Resampling.LANCZOS) if entry.get('kind') == 'shipping-guide'
                      else rgb.resize(size, Image.Resampling.LANCZOS))
            scaled.save(buf, 'WEBP', quality=89, method=6)
            data = buf.getvalue()
            total += len(data)
            if not target.exists() or target.read_bytes() != data:
                target.write_bytes(data)
print(f'Responsive WebP files: {total:,} bytes')
