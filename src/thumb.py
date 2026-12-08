"""Builds still 16:9 thumbnail compositions of the DeWayne's logo and ornaments.

Usage: python3 src/thumb.py   (from the repo root; writes renders/tmp/thumb-*.html)
Every ornament in a composition uses the same scale, and strings and bows share one
line weight, so all the white lines match.
"""
from pathlib import Path

R = Path(__file__).resolve().parent.parent
ART_SVG = {i: (R / f'assets/ornaments/ornament-{i}.svg').read_text() for i in (1, 2, 3)}
ART = {
    1: dict(w=196.83, h=867.48, pivot=98.03, le=637.29, body_top=600),
    2: dict(w=126.04, h=1013.52, pivot=62.64, le=789.59, body_top=752),
    3: dict(w=155.8, h=1000.55, pivot=79.53, le=793.11, body_top=756),
}
W, H = 1920, 1080
LOGO_RATIO = 942 / 1920


def page(logo_w, orns, px=1.0, line=3, logo_cy=0.5, tilt=None):
    """orns: list of (art, center x, bottom y) in pixels. tilt: optional list of degrees."""
    parts = []
    for n, (a, cx, bottom) in enumerate(orns):
        d = ART[a]
        w, h = d['w'] * px, d['h'] * px
        x, y = cx - d['pivot'] * px, bottom - h
        le = d['le'] * px
        rot = (tilt[n] if tilt else 0)
        svg = ART_SVG[a].replace('class="dw-orn__svg"', 'class="s"')
        parts.append(
            f'<div class="o" style="left:{x:.2f}px;top:{y:.2f}px;width:{w:.2f}px;height:{h:.2f}px;'
            f'transform-origin:{d["pivot"] * px:.2f}px {-y:.2f}px;transform:rotate({rot}deg)">'
            f'<i style="left:{d["pivot"] * px - line / 2:.2f}px;top:{-y - 400:.2f}px;height:{y + le + 400:.2f}px"></i>{svg}</div>')
    lw = W * logo_w
    lh = lw * LOGO_RATIO
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
html,body{{margin:0}}
.f{{position:relative;width:{W}px;height:{H}px;background:#1f54a3;overflow:hidden}}
.logo{{position:absolute;left:{(W - lw) / 2:.2f}px;top:{H * logo_cy - lh / 2:.2f}px;width:{lw:.2f}px;height:{lh:.2f}px}}
.o{{position:absolute}}
.o i{{position:absolute;width:{line}px;background:#fff;display:block}}
.s{{position:relative;display:block;width:100%;height:100%;overflow:visible}}
.s .dw-orn__string line{{display:none}}
.s .dw-orn__string path{{vector-effect:non-scaling-stroke;stroke-width:{line}px!important}}
</style></head><body><div class="f"><img class="logo" src="../../assets/dewaynes-logo-still.png">{''.join(parts)}</div></body></html>'''


COMPS = {
    # one each side (the first version)
    'sides': page(0.62, [(1, 175, 620), (3, W - 175, 700)]),
    # two on each side, staggered, mirrored in rhythm
    'pairs': page(0.60, [(1, 120, 560), (2, 300, 760), (2, W - 300, 700), (1, W - 120, 520)], px=0.9),
    # garland: a row across the top framing the leaf sprig, logo lowered
    'garland': page(0.58, [(2, 150, 330), (1, 420, 270), (3, 690, 300),
                           (3, W - 690, 330), (1, W - 420, 250), (2, W - 150, 350)], px=0.78, logo_cy=0.61),
    # edge crop: two big ornaments partly cut off by the frame, logo stays huge
    # (body about 30% outside the frame on each side, staggered heights)
    'edge': page(0.66, [(1, 72, 800), (3, W - 62, 650)], px=1.75, logo_cy=0.5),
    'logo-only': page(0.74, []),
}

if __name__ == '__main__':
    out = R / 'renders/tmp'
    out.mkdir(parents=True, exist_ok=True)
    for name, html in COMPS.items():
        (out / f'thumb-{name}.html').write_text(html)
    print('wrote', ', '.join(COMPS))
