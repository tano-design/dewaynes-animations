/* DeWayne's hero, direct embed for Cargo (no iframe).
   The logo is a still and the ornaments keep their drop and hover nudge. Because it draws
   straight into the page, a link around it still works and a custom cursor still tracks over it.

   Load once (Cargo: Site Settings > CSS/HTML > HTML tab):
     <script src="https://tano-design.github.io/dewaynes-animations/embed.js" defer></script>
   Then place anywhere, for example inside a link:
     <a href="/dewaynes"><div data-dw-hero></div></a>
*/
(function () {
  if (window.__dwHeroEmbed) return;
  window.__dwHeroEmbed = true;

  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : 'https://tano-design.github.io/dewaynes-animations/';
  })();
  var FONT = 'DW Libre Baskerville';

  /* @font-face doesn't work inside a shadow root, so it goes on the page once,
     under its own family name so it can't clash with the site's fonts. */
  var fontCss = document.createElement('style');
  fontCss.textContent =
    '@font-face{font-family:"' + FONT + '";font-style:normal;font-weight:400;font-display:swap;' +
    'src:url("' + BASE + 'assets/fonts/libre-baskerville-latin-400-normal.woff2") format("woff2")}' +
    '@font-face{font-family:"' + FONT + '";font-style:italic;font-weight:400;font-display:swap;' +
    'src:url("' + BASE + 'assets/fonts/libre-baskerville-latin-400-italic.woff2") format("woff2")}' +
    '[data-dw-hero]{display:block;width:100%;aspect-ratio:16/10;background:#1f54a3}';
  document.head.appendChild(fontCss);

  var ART_SVG = { 1: __ART1__, 2: __ART2__, 3: __ART3__ };

  var CSS = [
    ':host{display:block;width:100%;aspect-ratio:16/10;contain:layout paint;overflow:hidden;}',
    '.stage{position:relative;width:100%;height:100%;background:#1f54a3;overflow:hidden;isolation:isolate;container-type:size;transition:transform 1.2s cubic-bezier(0.2,0.7,0.2,1);}',
    /* same slow 2% zoom the portfolio's custom cursor gives other index heroes */
    ':host(.xh-hover) .stage{transform:scale(1.02);}',
    '.mark{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2cqw;pointer-events:none;}',
    '.mark img{display:block;width:40cqw;aspect-ratio:1920/942;height:auto;}',
    '.mark p{margin:-1cqw 0 0;font-family:"' + FONT + '",Georgia,serif;font-weight:400;font-size:2.8cqw;line-height:1.12;letter-spacing:-0.005em;color:#fff;white-space:nowrap;}',
    '.mark em{font-style:italic;}',
    '.orns{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none;}',
    '.orn{position:absolute;top:0;left:0;visibility:hidden;will-change:transform;}',
    '.orn::before{content:"";position:absolute;top:-4000px;left:calc(var(--pv,50%) - var(--line,2px) / 2);width:var(--line,2px);height:calc(4000px + var(--le,0px));background:#fff;}',
    '.orn svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none;}',
    '.orn .dw-orn__string line{display:none;}',
    '.orn .dw-orn__string path{vector-effect:non-scaling-stroke;stroke-width:var(--line,2px)!important;}',
    '.orn .dw-orn__body{pointer-events:visiblePainted;}'
  ].join('\n');

  /* Physics and layout match the portfolio hero (and the shopdewaynes.com desktop hero). */
  var BASE_W = 1440, GRAVITY0 = 2600, SWING_DAMP = 2.8, UNIT = 230.34;
  var SIZE_K = 0.076 * 1.1, EDGE_PAD = 0.012, LINE_K = 0.00127;
  var ART = {
    1: { w: 196.83, h: 867.48, pivot: 98.03, lineEnd: 637.29 },
    2: { w: 126.04, h: 1013.52, pivot: 62.64, lineEnd: 789.59 },
    3: { w: 155.8, h: 1000.55, pivot: 79.53, lineEnd: 793.11 }
  };
  var ORNAMENTS = [
    { art: 1, x: 0.115, bottom: 0.47, delay: 0,   spring: 13.0, damp: 0.30, tilt: 7 },
    { art: 3, x: 0.888, bottom: 0.58, delay: 70,  spring: 14.5, damp: 0.28, tilt: -8 },
    { art: 2, x: 0.188, bottom: 0.66, delay: 170, spring: 15.5, damp: 0.33, tilt: 5 },
    { art: 1, x: 0.812, bottom: 0.36, delay: 240, spring: 12.0, damp: 0.27, tilt: -6 },
    { art: 3, x: 0.255, bottom: 0.38, delay: 330, spring: 12.5, damp: 0.31, tilt: 4 },
    { art: 2, x: 0.745, bottom: 0.52, delay: 400, spring: 16.0, damp: 0.34, tilt: -5 }
  ];

  function mount(host) {
    if (host.__dw) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = host.shadowRoot || (host.attachShadow ? host.attachShadow({ mode: 'open' }) : host);
    root.innerHTML =
      '<style>' + CSS + '</style>' +
      '<div class="stage" part="stage">' +
      '<div class="mark"><img alt="DeWayne\'s" width="1920" height="942" draggable="false" src="' + BASE + 'assets/dewaynes-logo-still.png">' +
      '<p>Rooted in Selma <em>for 35 years</em></p></div>' +
      '<div class="orns" aria-hidden="true"></div></div>';
    if (!host.hasAttribute('role')) {
      host.setAttribute('role', 'img');
      host.setAttribute('aria-label', "DeWayne's, rooted in Selma for 35 years");
    }
    var stage = root.querySelector('.stage');
    var layer = root.querySelector('.orns');
    var items = [], raf = 0, last = 0, S = 1, G = GRAVITY0, LINE = 2, DPR = 1, STAGE_X = 0, alive = true;

    function scale() {
      var W = stage.clientWidth || 1;
      S = W / BASE_W; G = GRAVITY0 * S;
      DPR = window.devicePixelRatio || 1;
      LINE = Math.max(1, Math.round(W * LINE_K * DPR)) / DPR;
      stage.style.setProperty('--line', LINE + 'px');
      STAGE_X = stage.getBoundingClientRect().left;
    }
    function measure(o) {
      var W = stage.clientWidth, H = stage.clientHeight;
      var px = W * SIZE_K / UNIT;
      o.w = o.a.w * px; o.h = o.a.h * px;
      o.el.style.width = o.w + 'px'; o.el.style.height = o.h + 'px';
      o.el.style.setProperty('--le', (o.a.lineEnd * px) + 'px');
      o.cx = o.c.x * W; o.x = o.cx - o.w / 2;
      o.rest = o.c.bottom * H - o.h;
      o.k = o.c.spring * o.c.spring;
      o.slack = o.rest - G / o.k;
      o.len = Math.max(160 * S, o.c.bottom * H - o.h * 0.14);
      o.room = Math.min(o.cx, W - o.cx) - o.w / 2 - EDGE_PAD * W;
      if (!o.started) o.y = -o.h - 40 * S;
    }
    function maxAngle(o) {
      var reach = Math.max(1, o.y + o.h);
      return Math.asin(Math.max(0.02, Math.min(1, o.room / reach)));
    }
    function draw(o) {
      var inner = o.pivotX * o.w - LINE / 2;
      var x = Math.round((STAGE_X + o.x + inner) * DPR) / DPR - STAGE_X - inner;
      o.el.style.transformOrigin = (o.pivotX * 100) + '% ' + (-o.y) + 'px';
      o.el.style.transform = 'translate3d(' + x + 'px,' + o.y + 'px,0) rotate(' + o.angle + 'rad)';
    }
    function step(o, dt) {
      var stretch = o.y - o.slack, a = G - 0.6 * o.v;
      o.taut = stretch > 0;
      if (o.taut) {
        a -= o.k * stretch + 2 * o.c.damp * o.c.spring * o.v;
        if (!o.caught) { o.caught = true; o.spin += (o.c.tilt > 0 ? -1 : 1) * 0.18; }
      }
      o.v += a * dt; o.y += o.v * dt;
      o.spin += (-(G / o.len) * Math.sin(o.angle) - SWING_DAMP * o.spin) * dt;
      o.angle += o.spin * dt;
      var lim = maxAngle(o);
      if (o.angle > lim) { o.angle = lim; if (o.spin > 0) o.spin *= -0.35; }
      else if (o.angle < -lim) { o.angle = -lim; if (o.spin < 0) o.spin *= -0.35; }
      if (o.taut && Math.abs(o.v) < 4 * S && Math.abs(o.y - o.rest) < 0.6 * S &&
          Math.abs(o.spin) < 0.004 && Math.abs(o.angle) < 0.0015) {
        o.y = o.rest; o.v = 0; o.angle = 0; o.spin = 0; o.done = true;
      }
    }
    function tick(now) {
      if (!alive) return;
      var dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
      var steps = Math.max(1, Math.ceil(dt * 240)), h = dt / steps, busy = false;
      items.forEach(function (o) {
        if (!o.started) {
          if (now >= o.startAt) { o.started = true; o.el.style.visibility = 'visible'; }
          else { busy = true; return; }
        }
        if (o.done) return;
        for (var s = 0; s < steps; s++) step(o, h);
        draw(o);
        if (!o.done) busy = true;
      });
      raf = busy ? requestAnimationFrame(tick) : 0;
    }
    function wake() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(tick); }
    function nudge(o, e) {
      if (reduce || !o.started) return;
      var r = o.el.getBoundingClientRect();
      var dir = e.movementX ? (e.movementX > 0 ? 1 : -1) : (e.clientX < r.left + r.width / 2 ? 1 : -1);
      o.spin = Math.max(-0.6, Math.min(0.6, o.spin - dir * 0.3));
      o.v -= 35 * S; o.done = false; wake();
    }

    var tpl = document.createElement('template');
    ORNAMENTS.forEach(function (c) {
      var a = ART[c.art];
      var el = document.createElement('div');
      el.className = 'orn';
      tpl.innerHTML = ART_SVG[c.art];
      el.appendChild(tpl.content.firstElementChild);
      layer.appendChild(el);
      var o = { c: c, a: a, pivotX: a.pivot / a.w, el: el, angle: 0, spin: 0, y: 0, v: 0 };
      el.style.setProperty('--pv', (o.pivotX * 100) + '%');
      items.push(o);
    });

    function play() {
      scale();
      var startAt = performance.now() + 250;
      items.forEach(function (o) {
        o.v = 0; o.spin = 0; o.started = false; o.done = false; o.caught = false; o.taut = false;
        measure(o);
        if (reduce) {
          o.started = true; o.done = true; o.y = o.rest; o.angle = 0; o.el.style.visibility = 'visible';
        } else {
          o.startAt = startAt + o.c.delay; o.angle = o.c.tilt * Math.PI / 180;
          o.el.style.visibility = 'hidden';
        }
        draw(o);
      });
      if (!reduce) wake();
    }

    /* Hover is worked out from the mouse position, not from hover events on the ornaments,
       so it still works when a custom cursor lays an invisible layer over the page. */
    var hoverO = null;
    function ornAt(x, y) {
      var list = root.elementsFromPoint ? root.elementsFromPoint(x, y) : [];
      for (var i = 0; i < list.length; i++) {
        var b = list[i].closest && list[i].closest('.dw-orn__body');
        if (b) { for (var j = 0; j < items.length; j++) if (items[j].el.contains(b)) return items[j]; }
      }
      return null;
    }
    function onMove(e) {
      if (e.pointerType === 'touch') return;
      var r = host.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom;
      var o = inside ? ornAt(e.clientX, e.clientY) : null;
      if (o && o !== hoverO) nudge(o, e);
      hoverO = o;
    }
    document.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'touch') return;
      var o = ornAt(e.clientX, e.clientY); if (o) nudge(o, e);
    }, { passive: true });

    var ro = new ResizeObserver(function () {
      scale();
      items.forEach(function (o) { measure(o); if (o.done) o.y = o.rest; draw(o); });
    });
    ro.observe(stage);
    window.addEventListener('scroll', onScroll, { passive: true });
    function onScroll() { var x = stage.getBoundingClientRect().left; if (x !== STAGE_X) { STAGE_X = x; items.forEach(function (o) { if (o.started) draw(o); }); } }

    /* Drop the ornaments when the hero is on screen, not before. */
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); play(); }
    }, { threshold: 0.35 });
    io.observe(host);

    host.__dw = {
      replay: play,
      destroy: function () {
        alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('pointermove', onMove);
        host.__dw = null;
      }
    };
  }

  function scan() {
    document.querySelectorAll('[data-dw-hero]').forEach(mount);
  }
  /* Cargo swaps page content without reloading, so watch for heroes being added or removed. */
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      m.removedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        var list = n.matches && n.matches('[data-dw-hero]') ? [n] : Array.prototype.slice.call(n.querySelectorAll ? n.querySelectorAll('[data-dw-hero]') : []);
        list.forEach(function (h) { if (h.__dw && !h.isConnected) h.__dw.destroy(); });
      });
    });
    scan();
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
