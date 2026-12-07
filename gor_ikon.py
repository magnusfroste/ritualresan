#!/usr/bin/env python3
"""Ikoner för Teknikvalet: en pil upp och en pil ner, på grön botten."""
import os
from PIL import Image, ImageDraw

ACC = (63, 122, 78)
PAPER = (251, 243, 234)
GULD = (242, 201, 76)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def pil(d, x, y, riktning, farg, w, h):
    """En tjock pil: skaft + spets. riktning -1 = upp, 1 = ner."""
    d.rounded_rectangle([x - w / 2, y, x + w / 2, y + h], radius=w / 2, fill=farg)
    sp = w * 1.25
    if riktning < 0:
        d.polygon([(x, y - sp * 0.75), (x - sp, y + sp * 0.35), (x + sp, y + sp * 0.35)], fill=farg)
    else:
        d.polygon([(x, y + h + sp * 0.75), (x - sp, y + h - sp * 0.35), (x + sp, y + h - sp * 0.35)], fill=farg)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.78 if maskable else 0.92
    w = int(S * 0.105 * k)
    h = int(S * 0.40 * k)
    y = int(S * 0.30)
    pil(d, int(S * 0.34), y, -1, PAPER, w, h)
    pil(d, int(S * 0.66), y, 1, GULD, w, h)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
