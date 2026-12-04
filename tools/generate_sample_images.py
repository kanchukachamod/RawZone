#!/usr/bin/env python3
"""
RAW ZONE – sample image generator
=================================
Creates the placeholder artwork stored in /img (hero, covers, galleries, founder).
These are ORIGINAL generated images, not photographs: swap them for your real work
(same file names, or update the paths in js/data.js).

Usage:  python3 tools/generate_sample_images.py        (needs: pip install pillow numpy)
"""
import os
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "img")
os.makedirs(OUT, exist_ok=True)
W, H = 1200, 800          # landscape size
PW, PH = 800, 1000        # portrait size (founder)

# ---------------------------------------------------------------- helpers
def gradient(w, h, top, bottom):
    """Vertical colour gradient as an RGB image."""
    t = np.linspace(0, 1, h)[:, None, None]
    a = np.array(top, float)[None, None, :]
    b = np.array(bottom, float)[None, None, :]
    arr = (a * (1 - t) + b * t) * np.ones((1, w, 1))
    return Image.fromarray(arr.astype("uint8"), "RGB")

def finish(img, grain=5, vignette=0.55):
    """Add a soft vignette and fine film grain so the artwork feels photographic."""
    w, h = img.size
    y, x = np.ogrid[:h, :w]
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    mask = 1 - np.clip(d - 0.35, 0, 1) * vignette
    arr = np.asarray(img).astype(float) * mask[..., None]
    arr += np.random.normal(0, grain, arr.shape)
    return Image.fromarray(np.clip(arr, 0, 255).astype("uint8"), "RGB")

def glow_layer(size, draw_fn, blur):
    """Draw on a transparent layer, blur it, return the layer."""
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(layer))
    return layer.filter(ImageFilter.GaussianBlur(blur))

def bokeh(img, palette, n, rmin, rmax, rnd, alpha=(30, 110)):
    """Soft out-of-focus light discs (far = blurred, near = crisper)."""
    w, h = img.size
    for blur, count in ((14, n), (4, n // 2)):
        def d(dr):
            for _ in range(count):
                r = rnd.randint(rmin, rmax)
                x, y = rnd.randint(0, w), rnd.randint(0, h)
                c = rnd.choice(palette) + (rnd.randint(*alpha),)
                dr.ellipse([x - r, y - r, x + r, y + r], fill=c)
        lay = glow_layer(img.size, d, blur)
        img.paste(lay, (0, 0), lay)
    return img

def streaks(img, color, count, rnd):
    """Horizontal cinematic light streaks."""
    w, h = img.size
    def d(dr):
        for _ in range(count):
            y = rnd.randint(int(h * .2), int(h * .8))
            x0 = rnd.randint(-200, w // 2)
            dr.rectangle([x0, y, x0 + rnd.randint(400, 900), y + rnd.randint(3, 9)], fill=color + (rnd.randint(70, 150),))
    lay = glow_layer(img.size, d, 9)
    img.paste(lay, (0, 0), lay)
    return img

# ---------------------------------------------------------------- themes
def t_bokeh(seed, warm=True):
    """Photography themes (graduation / wedding): bokeh lights on a dark gradient."""
    rnd = random.Random(seed)
    img = gradient(W, H, (14, 12, 14), (34, 20, 22) if warm else (30, 10, 14))
    pal = [(255, 214, 160), (255, 255, 255), (255, 120, 100), (225, 6, 0)] if warm else [(255, 255, 255), (255, 150, 160), (225, 6, 0), (255, 200, 200)]
    img = bokeh(img, pal, 26, 24, 90, rnd)
    return finish(streaks(img, (255, 90, 80), 2, rnd))

def t_geo(seed):
    """Graphic-design theme: crisp overlapping shapes in the brand palette."""
    rnd = random.Random(seed)
    img = gradient(W, H, (16, 16, 18), (10, 10, 12)); d = ImageDraw.Draw(img, "RGBA")
    for _ in range(9):
        x, y, s = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(90, 330)
        c = rnd.choice([(225, 6, 0, 235), (245, 245, 247, 235), (70, 70, 76, 235), (225, 6, 0, 110)])
        (d.ellipse if rnd.random() < .5 else d.rectangle)([x - s // 2, y - s // 2, x + s // 2, y + s // 2], fill=c)
    for i in range(6):
        d.line([(0, 130 * i + rnd.randint(0, 60)), (W, 130 * i + rnd.randint(-80, 80))], fill=(255, 255, 255, 28), width=2)
    return finish(img, grain=3, vignette=.4)

def t_ui(seed):
    """Social / marketing theme: a feed of rounded post tiles with red accents."""
    rnd = random.Random(seed)
    img = gradient(W, H, (18, 16, 20), (10, 10, 13)); d = ImageDraw.Draw(img, "RGBA")
    for r in range(3):
        for c in range(5):
            x, y = 90 + c * 215, 90 + r * 225
            col = rnd.choice([(225, 6, 0, 230), (255, 255, 255, 40), (255, 255, 255, 70), (255, 74, 64, 190)])
            d.rounded_rectangle([x, y, x + 190, y + 200], 22, fill=col)
            d.rounded_rectangle([x + 18, y + 150, x + 120, y + 162], 6, fill=(255, 255, 255, 120))
    return finish(img, grain=3, vignette=.45)

def t_web(seed):
    """Web / digital theme: a browser-window mockup with content blocks."""
    rnd = random.Random(seed)
    img = gradient(W, H, (14, 14, 17), (8, 8, 10)); d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([140, 110, 1060, 700], 28, fill=(28, 28, 33, 255), outline=(255, 255, 255, 40), width=2)
    d.rounded_rectangle([140, 110, 1060, 170], 28, fill=(40, 40, 46, 255))
    for i, c in enumerate([(225, 6, 0), (255, 255, 255), (150, 150, 155)]):
        d.ellipse([168 + i * 30, 130, 186 + i * 30, 148], fill=c + (255,))
    d.rounded_rectangle([190, 220, 640, 300], 14, fill=(255, 255, 255, 230))
    for i in range(4):
        d.rounded_rectangle([190, 330 + i * 30, 190 + rnd.randint(280, 520), 344 + i * 30], 6, fill=(255, 255, 255, 70))
    d.rounded_rectangle([190, 480, 330, 530], 25, fill=(225, 6, 0, 255))
    d.rounded_rectangle([700, 220, 1010, 640], 20, fill=(225, 6, 0, 210))
    d.ellipse([760, 280, 950, 470], fill=(255, 255, 255, 60))
    return finish(img, grain=3, vignette=.4)

def t_gift(seed):
    """Gift theme: wrapped boxes with ribbons and confetti."""
    rnd = random.Random(seed)
    img = gradient(W, H, (22, 14, 16), (10, 8, 10)); d = ImageDraw.Draw(img, "RGBA")
    for _ in range(40):
        x, y = rnd.randint(0, W), rnd.randint(0, H); r = rnd.randint(3, 9)
        d.ellipse([x - r, y - r, x + r, y + r], fill=rnd.choice([(225, 6, 0, 200), (255, 255, 255, 170), (255, 120, 100, 180)]))
    for bx, by, s, col, rib in ((300, 330, 330, (225, 6, 0), (255, 255, 255)), (720, 400, 270, (240, 240, 244), (225, 6, 0)), (520, 180, 200, (70, 70, 76), (255, 255, 255))):
        d.rectangle([bx, by, bx + s, by + s], fill=col + (255,))                      # box
        d.rectangle([bx + s // 2 - 16, by, bx + s // 2 + 16, by + s], fill=rib + (255,))  # vertical ribbon
        d.rectangle([bx, by + s // 2 - 16, bx + s, by + s // 2 + 16], fill=rib + (255,))  # horizontal ribbon
        d.ellipse([bx + s // 2 - 60, by - 44, bx + s // 2, by + 16], outline=rib + (255,), width=14)   # bow left
        d.ellipse([bx + s // 2, by - 44, bx + s // 2 + 60, by + 16], outline=rib + (255,), width=14)   # bow right
    return finish(img, grain=3, vignette=.5)

def t_hero(seed):
    """Cinematic hero frame: wide bokeh with strong red light streaks."""
    rnd = random.Random(seed)
    img = gradient(W, H, (10, 8, 10), (40, 12, 14))
    img = bokeh(img, [(225, 6, 0), (255, 255, 255), (255, 110, 100)], 30, 30, 120, rnd, alpha=(25, 90))
    return finish(streaks(img, (255, 60, 50), 4, rnd), vignette=.7)

def t_portrait(seed):
    """Founder placeholder: rim-lit head-and-shoulders silhouette on a dark backdrop."""
    img = gradient(PW, PH, (22, 18, 22), (8, 8, 10))
    def glow(dr):
        dr.ellipse([210, 140, 590, 560], fill=(225, 6, 0, 120))
    lay = glow_layer(img.size, glow, 60); img.paste(lay, (0, 0), lay)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([290, 220, 510, 470], fill=(26, 26, 30, 255), outline=(255, 74, 64, 190), width=4)     # head
    d.rounded_rectangle([140, 520, 660, 1100], 260, fill=(24, 24, 28, 255), outline=(255, 74, 64, 150), width=4)  # shoulders
    d.rectangle([350, 440, 450, 560], fill=(26, 26, 30, 255))                                         # neck
    return finish(img, grain=4, vignette=.6)

def save(img, name, q=62):
    img.save(os.path.join(OUT, name), "JPEG", quality=q, optimize=True, progressive=True)

# ---------------------------------------------------------------- build the set
if __name__ == "__main__":
    np.random.seed(7)
    for i in range(3):
        save(t_hero(10 + i), f"hero-{i + 1}.jpg")                                    # hero slideshow
    covers = {"graphics": t_geo, "shots": lambda s: t_bokeh(s, True), "moments": lambda s: t_bokeh(s, False),
              "studio": t_ui, "digital": t_web, "mart": t_gift}
    for k, fn in covers.items():
        save(fn(sum(map(ord, k))), f"cover-{k}.jpg")                                    # brand cover headers
    home = [lambda s: t_bokeh(s, True), lambda s: t_bokeh(s, False), t_geo, lambda s: t_bokeh(s, False), t_web, t_gift]
    for i, fn in enumerate(home):
        save(fn(100 + i), f"gallery-{i + 1}.jpg")                                     # home portfolio
    for k, fn in covers.items():
        for i in range(6):
            save(fn(300 + i * 7 + len(k)), f"work-{k}-{i + 1}.jpg")                   # per-brand work samples
    save(t_portrait(1), "founder.jpg")                                                # founder portrait
    print("Sample images written to", OUT)
