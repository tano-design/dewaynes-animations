"""Captures the hero frame by frame for the MP4.

Usage: python3 capture.py [dry] [--drop MS] [--out DIR]
  --drop MS  when the ornaments start falling (default 250; 2900 = with the subtitle)
"""
import asyncio, json, sys, time, os
from playwright.async_api import async_playwright

FPS = 60
W, H = 2560, 1600
HOLD = 4000  # ms the finished logo holds after everything settles
BASE = 'http://localhost:8765'
OUT = 'renders/tmp/frames'
times = json.load(open('renders/tmp/gif/times.json'))


def gif_index(t):
    for i, (a, b) in enumerate(times):
        if t < b:
            return i
    return len(times) - 1


async def main(dry):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(BASE + '/index.html?render&motion')
        await pg.wait_for_function("window.dwRender && document.fonts.status === 'loaded'")
        info = await pg.evaluate(f"dwRender.setup({DROP})")
        ts = await pg.evaluate("dwRender.settleTime()")
        out_at = max(ts, 4000) + HOLD
        end = out_at  # straight cut back to the start after the hold
        n = int(round(end / 1000 * FPS))
        print('stage', info, 'settle ms', round(ts), 'cut at', round(out_at),
              'frames', n, 'secs', round(n / FPS, 2), flush=True)
        if dry:
            await b.close()
            return
        os.makedirs(OUT, exist_ok=True)
        await pg.evaluate(f"dwRender.setup({DROP})")
        cur = -1
        t0 = time.time()
        for k in range(n):
            t = k * 1000 / FPS
            gi = gif_index(t)
            if gi != cur:
                await pg.evaluate(
                    "async (src) => { const l = document.getElementById('logo'); l.src = src; await l.decode(); }",
                    f'/renders/tmp/gif/f{gi:03d}.png')
                cur = gi
            await pg.evaluate(f"dwRender.frame({t}, null)")
            await pg.screenshot(path=f'{OUT}/{k:05d}.png')
            if k % 120 == 0:
                print(k, round(time.time() - t0), 's', flush=True)
        print('done', n, 'frames, errors:', errs, flush=True)
        await b.close()


args = sys.argv[1:]
DROP = int(args[args.index('--drop') + 1]) if '--drop' in args else 250
if '--out' in args:
    OUT = args[args.index('--out') + 1]
asyncio.run(main('dry' in args))
