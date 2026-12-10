/* DeWayne's timeline embed for Cargo.
   Load once (Cargo: Site Settings > CSS/HTML > HTML tab):
     <script src="https://tano-design.github.io/dewaynes-animations/timeline/embed.js" defer></script>
   Then place it on a page:
     <div data-dw-timeline></div>
   Wide frames keep a fixed shape (16:9 by default, change with data-ratio="16/10") and the
   timeline scales to fit. On phones the frame grows to the timeline's natural height and
   it uses the same phone layout as the live site. */
(function () {
  if (window.__dwTimelineEmbed) return;
  window.__dwTimelineEmbed = true;
  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : 'https://tano-design.github.io/dewaynes-animations/timeline/';
  })();
  var BP = 750, frames = [];

  function size(f) {
    var w = f.box.clientWidth;
    if (w && w < BP) {
      f.box.style.aspectRatio = 'auto';
      f.box.style.height = (f.h || Math.round(w * 1.9)) + 'px';
    } else {
      f.box.style.height = '';
      f.box.style.aspectRatio = f.ratio;
    }
  }
  function mount(el) {
    if (el.__dwMounted) return; el.__dwMounted = true;
    el.style.cssText += ';display:block;position:relative;width:100%;overflow:hidden;background:#fff;';
    var ifr = document.createElement('iframe');
    ifr.src = BASE;
    ifr.title = "DeWayne's timeline";
    ifr.loading = 'lazy';
    ifr.setAttribute('scrolling', 'no');
    ifr.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;display:block;';
    el.appendChild(ifr);
    var f = { box: el, ifr: ifr, h: 0, ratio: (el.getAttribute('data-ratio') || '16/9').replace(/\s/g, '') };
    frames.push(f); size(f);
  }
  function scan() { document.querySelectorAll('[data-dw-timeline]').forEach(mount); }

  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.dwTimeline) return;
    frames.forEach(function (f) { if (f.ifr.contentWindow === e.source) { f.h = d.height; size(f); } });
  });
  window.addEventListener('resize', function () { frames.forEach(size); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  /* Cargo swaps pages without a full reload, so watch for new placeholders */
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
