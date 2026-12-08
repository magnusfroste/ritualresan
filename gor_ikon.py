#!/usr/bin/env python3
"""Ikoner för Ritualresan: en helig valvbåge (portal) med en guldstjärna, på djupgrön botten."""
import os
from PIL import Image, ImageDraw

ACC = (52, 92, 99)      # djupgrön/teal
PAPER = (251, 243, 234)
GULD = (242, 201, 76)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.74 if maskable else 0.92
    # valvbåge: rak kropp med rundad topp
    w = S * 0.46 * k
    h = S * 0.62 * k
    x = (S - w) / 2
    y = (S - h) / 2 + S * 0.02
    d.rounded_rectangle([x, y + h * 0.30, x + w, y + h], radius=w * 0.10, fill=PAPER)
    d.ellipse([x, y, x + w, y + h * 0.60], fill=PAPER)
    # inre mörk öppning så bågen läses som en port
    iw = w * 0.56
    ih = h * 0.66
    ix = x + (w - iw) / 2
    iy = y + h * 0.28
    d.rounded_rectangle([ix, iy + ih * 0.30, ix + iw, iy + ih], radius=iw * 0.12, fill=ACC)
    d.ellipse([ix, iy, ix + iw, iy + ih * 0.60], fill=ACC)
    # guldstjärna i öppningen
    cx = S / 2
    cy = y + h * 0.62
    r = S * 0.075 * k
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GULD)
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
