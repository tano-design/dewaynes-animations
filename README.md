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

## Direct embed for Cargo (still logo, clickable, custom cursor friendly)

The iframe above can't be clicked through as a link, and a custom cursor stops tracking over it. This version draws straight into the page instead. The logo is a still and the ornaments keep their drop and hover nudge.

1. Load the script once. In Cargo: Site Settings > CSS/HTML > HTML tab.

```html
<script src="https://tano-design.github.io/dewaynes-animations/embed.js" defer></script>
```

2. Put the hero wherever you want it, inside your link:

```html
<a href="PROJECT-PAGE-URL" rel="history"><div data-dw-hero></div></a>
```

It fills the width it's given at 16:10, drops the ornaments when it scrolls into view, and works on pages Cargo loads without a refresh. Test page: https://tano-design.github.io/dewaynes-animations/embed-demo.html

## URL options

- `?autoplay` starts right away instead of waiting until it's on screen
- `?noreplay` turns off click to replay

## Video

`renders/dewaynes-hero-2560x1600.mp4` is a 2560×1600, 60fps H.264 video of about 8.3 seconds. It opens on plain blue, plays the intro, and holds the finished logo for 4 seconds before a straight cut back to the start when looped.

`renders/dewaynes-hero-late-drop-2560x1600.mp4` is the same, except the ornaments start falling at 2.9s with the subtitle instead of with the logo. About 11 seconds. Render it with `python3 src/capture.py --drop 2900`.

To re-render: split the GIF into `renders/tmp/gif/`, serve the repo folder on port 8765, run `python3 src/capture.py` from the repo root, then encode `renders/tmp/frames/` with ffmpeg.

## Files

- `index.html` is the built page (don't edit it directly)
- `src/index.template.html` is the source, and `python3 src/build.py` rebuilds `index.html` with the ornament SVGs inlined
- `assets/ornaments/` has the three original ornament drawings
- `assets/dewaynes-logo.gif` is the logo animation from the live site
- `assets/fonts/` is Libre Baskerville (SIL Open Font License)

## Timeline

The interactive timeline from the About page: a 3D ring of polaroids, one per year, above a year line and a story card. Click a photo, drag the ring, use the arrows or arrow keys, or pick a year on the line. Click the front photo for the full view.

Live: https://tano-design.github.io/dewaynes-animations/timeline/

On wide frames it scales so the ring, year line and story card fit inside the frame. On phones (under 750px) it switches to the live site's phone layout at full size, and the frame grows to fit it.

1. If the hero's `embed.js` is already in Cargo's site settings, you're set: it loads the timeline script when a page has the placeholder below. Otherwise, add this once in Site Settings > CSS/HTML > HTML tab:

```html
<script src="https://tano-design.github.io/dewaynes-animations/timeline/embed.js" defer></script>
```

2. Put the timeline wherever you want it:

```html
<div data-dw-timeline></div>
```

It's 16:9 on desktop. Add `data-ratio="16/10"` (or any ratio) to change that. Test page: https://tano-design.github.io/dewaynes-animations/timeline/embed-demo.html

- `timeline/index.html` is the section's markup, CSS and script copied from the live About page
- `timeline/images/` has the year photos
- `timeline/embed.js` sizes the frame: a fixed shape on wide screens, the timeline's own height on phones
