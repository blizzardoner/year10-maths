from PIL import Image, ImageDraw
from pathlib import Path
import math

root = Path(__file__).resolve().parents[1]

for size, name in [(192, 'icon-192.png'), (512, 'icon-512.png'), (180, 'apple-touch-icon.png')]:
    im = Image.new('RGB', (size, size), '#1e3a8a')
    d = ImageDraw.Draw(im)

    # Subtle layered geometric card inside rounded frame
    pad = int(size * 0.1)
    d.rounded_rectangle(
        (pad, pad, size - pad, size - pad),
        radius=int(size * 0.16),
        fill='#ffffff'
    )

    # Subtle coordinate grid inside white card
    g0 = int(size * 0.20)
    g1 = int(size * 0.80)
    step = (g1 - g0) / 4
    grid_w = max(1, size // 180)
    for i in range(5):
        p = int(g0 + i * step)
        d.line((p, g0, p, g1), fill='#e2e8f0', width=grid_w)
        d.line((g0, p, g1, p), fill='#e2e8f0', width=grid_w)

    # Axes
    mid_x = size // 2
    axis_y = int(size * 0.68)
    axis_w = max(2, size // 96)
    d.line((g0, axis_y, g1, axis_y), fill='#64748b', width=axis_w)
    d.line((mid_x, g0, mid_x, g1), fill='#64748b', width=axis_w)

    # Crisp indigo parabola curve y = a(x-h)^2 + k
    pts = []
    for k in range(41):
        t = -1.0 + 2.0 * k / 40.0
        px = mid_x + t * (size * 0.24)
        py = axis_y - (1.0 - t * t) * (size * 0.34) + (size * 0.04)
        pts.append((px, py))
    curve_w = max(4, size // 34)
    d.line(pts, fill='#2563eb', width=curve_w, joint='curve')

    # Vertex dot (emerald highlight)
    vx, vy = pts[20]
    vr = max(4, size // 28)
    d.ellipse((vx - vr, vy - vr, vx + vr, vy + vr), fill='#059669', outline='#ffffff', width=max(2, size // 90))

    # Gold accent dot on top-right corner ("10A" spark)
    ax, ay = int(size * 0.74), int(size * 0.28)
    ar = max(4, size // 32)
    d.ellipse((ax - ar, ay - ar, ax + ar, ay + ar), fill='#f59e0b')

    im.save(root / name)

print('Created icon-192.png, icon-512.png, and apple-touch-icon.png')
