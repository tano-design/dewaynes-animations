# DeWayne's hero animation

The home page hero from [shopdewaynes.com](https://shopdewaynes.com), rebuilt as a 16:10 piece for my portfolio. The logo draws itself on DeWayne's blue, "Rooted in Selma for 35 years" fades in under it, and the hand-drawn ornaments drop in on their strings, bounce and settle. Hover an ornament to nudge it, and click the blue to replay.

Live: https://tano-design.github.io/dewaynes-animations/

## Embed

```html
<div style="position:relative;width:100%;aspect-ratio:16/10;overflow:hidden;background:#1f54a3;">
  <iframe src="https://tano-design.github.io/dewaynes-animations/"
    title="DeWayne's hero animation"
    style="position:absolute;inset:0;width:100%;height:100%;border:0;"
    loading="eager" scrolling="no"></iframe>
</div>
```

The intro starts when the hero is at least 40% on screen, so it doesn't play unseen further down a page.

## URL options

- `?autoplay` starts right away instead of waiting until it's on screen
- `?noreplay` turns off click to replay

## Video

`renders/dewaynes-hero-loop-2560x1600.mp4` is a 2560×1600, 60fps H.264 loop of about 10 seconds. The intro plays, the finished logo holds for 4 seconds, then the ornaments lift away and the type fades back to plain blue. The first and last frames are identical, so it loops cleanly.

To re-render: split the GIF into `renders/tmp/gif/`, serve the repo folder on port 8765, run `python3 src/capture.py` from the repo root, then encode `renders/tmp/frames/` with ffmpeg.

## Files

- `index.html` is the built page (don't edit it directly)
- `src/index.template.html` is the source, and `python3 src/build.py` rebuilds `index.html` with the ornament SVGs inlined
- `assets/ornaments/` has the three original ornament drawings
- `assets/dewaynes-logo.gif` is the logo animation from the live site
- `assets/fonts/` is Libre Baskerville (SIL Open Font License)
