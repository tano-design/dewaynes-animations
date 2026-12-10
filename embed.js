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

  var ART_SVG = { 1: "<svg class=\"dw-orn__svg\" viewBox=\"0 0 196.83 867.48\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n<style>.o1-1 { fill: #8e5840; } .o1-2 { fill: #955843; } .o1-3 { fill: #fff; } .o1-3, .o1-4, .o1-5, .o1-6, .o1-7, .o1-8 { stroke-miterlimit: 10; } .o1-3, .o1-7, .o1-9 { stroke: #fff; stroke-width: 3.5px; } .o1-10 { fill: #965e49; } .o1-11 { fill: #0d5f36; } .o1-12, .o1-6 { fill: #ecbe57; } .o1-13 { fill: #a25e3e; } .o1-4, .o1-5, .o1-6, .o1-8 { stroke: #000; stroke-width: 2px; } .o1-4, .o1-7, .o1-9 { fill: none; } .o1-14 { fill: #9f5d45; } .o1-5, .o1-15 { fill: #e34553; } .o1-16 { fill: #966345; } .o1-17 { fill: #945d47; } .o1-18 { fill: #bf9551; } .o1-19 { fill: #fbfdfb; } .o1-9 { stroke-linecap: round; stroke-linejoin: round; } .o1-20 { fill: #a75b3f; } .o1-8 { fill: #f69daf; }</style>\n<g class=\"dw-orn__string\">\n<line class=\"o1-3\" x1=\"98.03\" y1=\"637.29\" x2=\"98.03\"></line>\n<path class=\"o1-7\" d=\"M98.23,615.950c-1.49-3.5,3-9.17,7.82-11.57,6.27-3.12,15.27-1.76,16.64,2.14,1.26,3.58-3.950,9.14-9.22,11.32-5.57,2.31-13.65,1.85-15.24-1.89Z\"></path>\n<path class=\"o1-7\" d=\"M97.51,615.95c1.92-3.34-3.2-11.94-10.62-13.98-6.69-1.84-14.92,1.76-15.33,5.56-.45,4.09,8.18,8.31,14.44,9.58,1.71.35,9.7,1.98,11.51-1.16Z\"></path>\n<path class=\"o1-9\" d=\"M159.69,619.19c-6.95,11.29-19.55,17.83-32.59,16.89-19.09-1.38-28.16-17.97-28.68-18.96\"></path>\n<path class=\"o1-9\" d=\"M37.14,619.19c6.95,11.29,19.55,17.83,32.59,16.89,19.09-1.38,28.16-17.97,28.68-18.96\"></path>\n</g>\n<g class=\"dw-orn__body\">\n<path class=\"o1-15\" d=\"M40.84,767.68c0,7.97-6.46,14.44-14.43,14.44s-14.44-6.47-14.44-14.44,6.47-14.43,14.44-14.43,14.43,6.46,14.43,14.43Z\"></path>\n<path class=\"o1-15\" d=\"M183.21,761.94c0,7.97-6.46,14.44-14.43,14.44s-14.44-6.47-14.44-14.44,6.47-14.43,14.44-14.43,14.43,6.46,14.43,14.43Z\"></path>\n<circle class=\"o1-11\" cx=\"98.31\" cy=\"767.69\" r=\"59.39\"></circle>\n<path class=\"o1-8\" d=\"M180.16,716.06H16.67c-9.91,15.26-15.67,33.46-15.67,53,0,20.5,6.33,39.52,17.16,55.22h160.51c10.83-15.7,17.16-34.72,17.16-55.22s-5.76-37.75-15.67-53ZM28.1,776.38c-4.8,0-8.7-3.9-8.7-8.7s3.9-8.69,8.7-8.69,8.69,3.89,8.69,8.69-3.89,8.7-8.69,8.7ZM98.41,816.75c-25.73,0-46.58-20.85-46.58-46.58s20.85-46.58,46.58-46.58,46.58,20.85,46.58,46.58-20.85,46.58-46.58,46.58ZM168.73,776.38c-4.8,0-8.69-3.9-8.69-8.7s3.9-8.69,8.69-8.69,8.7,3.89,8.7,8.69-3.9,8.7-8.7,8.7Z\"></path>\n<path class=\"o1-5\" d=\"M178.67,824.28c-17.57,25.49-46.96,42.19-80.26,42.19s-62.69-16.71-80.26-42.19h160.51Z\"></path>\n<path class=\"o1-5\" d=\"M180.16,716.06H16.67c13.75-21.17,35.52-36.66,60.99-42.18l-.11.6,41.72-.16-.09-.44c25.46,5.54,47.21,21.02,60.96,42.18Z\"></path>\n<circle class=\"o1-4\" cx=\"98.41\" cy=\"646.02\" r=\"8.15\"></circle>\n<path class=\"o1-6\" d=\"M119.28,674.31l-.09-.43-2.85-14.33c-.54-3.19-2.66-5.34-5.63-6.8-10.87-4.28-28.4-2.91-30.48,7.86l-2.56,13.26-.12.6,41.73-.16Z\"></path>\n<circle class=\"o1-13\" cx=\"98.56\" cy=\"735.51\" r=\"2.91\"></circle>\n<circle class=\"o1-1\" cx=\"133.16\" cy=\"770.39\" r=\"2.71\"></circle>\n<circle class=\"o1-14\" cx=\"63.31\" cy=\"770.32\" r=\"2.74\"></circle>\n<circle class=\"o1-2\" cx=\"98.55\" cy=\"804.42\" r=\"2.65\"></circle>\n<circle class=\"o1-17\" cx=\"74.25\" cy=\"794.36\" r=\"2.64\"></circle>\n<circle class=\"o1-20\" cx=\"74.23\" cy=\"745.48\" r=\"2.65\"></circle>\n<circle class=\"o1-16\" cx=\"123.04\" cy=\"745.34\" r=\"2.57\"></circle>\n<rect class=\"o1-10\" x=\"120.15\" y=\"791.81\" width=\"4.64\" height=\"4.68\" transform=\"translate(-676.57 879.01) rotate(-87.3)\"></rect>\n<polygon class=\"o1-19\" points=\"110.79 800.11 98.22 788.77 85.57 800.18 85.6 783 67.64 782.48 79.18 770.47 67.74 757.37 85.45 757.08 85.71 740.28 98.38 751.03 110.73 740.22 111.17 757.03 128.5 757.38 117.88 770.09 128.5 782.51 111.18 782.74 110.79 800.11\"></polygon>\n<circle class=\"o1-18\" cx=\"98.31\" cy=\"770.21\" r=\"11.42\"></circle>\n<circle class=\"o1-12\" cx=\"28.13\" cy=\"767.66\" r=\"2.41\"></circle>\n<circle class=\"o1-12\" cx=\"168.77\" cy=\"767.66\" r=\"2.41\"></circle>\n</g>\n</svg>", 2: "<svg class=\"dw-orn__svg\" viewBox=\"0 0 126.04 1013.52\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n<style>.o2-1 { fill: #e1244e; } .o2-1, .o2-2, .o2-3, .o2-4, .o2-5, .o2-6 { stroke-miterlimit: 10; } .o2-1, .o2-3, .o2-4, .o2-5 { stroke: #000; stroke-width: 2px; } .o2-2 { fill: #fff; } .o2-2, .o2-6, .o2-7 { stroke: #fff; stroke-width: 3.5px; } .o2-3 { fill: #f59cae; } .o2-4, .o2-6, .o2-7 { fill: none; } .o2-5 { fill: #ecbe57; } .o2-7 { stroke-linecap: round; stroke-linejoin: round; }</style>\n<g class=\"dw-orn__string\">\n<line class=\"o2-2\" x1=\"62.64\" y1=\"789.59\" x2=\"62.64\"></line>\n<path class=\"o2-6\" d=\"M62.84,768.25c-2.07-4.86,4.11-13.43,11.74-15.02,5.4-1.12,12.91.95,14.22,5.82,1.32,4.89-4.3,10.11-8.87,12.13-6.22,2.73-15.17,1.58-17.09-2.92Z\"></path>\n<path class=\"o2-6\" d=\"M62.11,768.25c1.77-4.39-4.14-12.21-11.31-14.31-4.450-1.31-11.77-1.11-13.98,3.33-1.99,4.01,1.17,9.45,4.43,12.14,6.67,5.52,18.88,3.79,20.87-1.16Z\"></path>\n<path class=\"o2-7\" d=\"M124.29,771.49c-6.95,11.29-19.55,17.83-32.59,16.89-19.09-1.38-28.16-17.97-28.68-18.96\"></path>\n<path class=\"o2-7\" d=\"M1.75,771.49c6.95,11.29,19.55,17.83,32.59,16.89,19.09-1.38,28.16-17.97,28.68-18.96\"></path>\n</g>\n<g class=\"dw-orn__body\">\n<g>\n<circle class=\"o2-4\" cx=\"63.02\" cy=\"799.15\" r=\"9.56\"></circle>\n<path class=\"o2-5\" d=\"M79.69,826.58l-33.33-.02,2.09-14.31c.48-3.29,2.07-5.76,4.58-6.96,6.4-3.38,13.6-3.37,19.98-.06,2.24,1.31,3.92,3.27,4.4,6.27l2.27,15.07Z\"></path>\n<path class=\"o2-1\" d=\"M119.24,913.79c-.18,5.08-.8,10.12-1.83,15.08-72.16-14.77-88.22-63.4-91.26-76.35,3.28-5.1,6.86-10,10.67-14.74,7.57,18.82,28.1,51.08,81.91,63.98.47,3.94.65,7.95.51,12.03Z\"></path>\n<path class=\"o2-1\" d=\"M106.47,958.72c-4.4,8.36-9.7,16.37-15.57,23.92-61.35-15.23-78.21-66.03-82.66-87.75.99-5.22,2.5-10.49,4.55-15.8,1.03-2.83,2.16-5.61,3.39-8.33,1.93,10.55,16.11,71.38,90.29,87.96Z\"></path>\n<path class=\"o2-1\" d=\"M75.39,1000.32c-4.09,4.18-8.29,8.14-12.51,11.86-18.9-16.99-36.28-37.28-46.56-59.69,9.06,16.08,26.36,35.89,59.07,47.83Z\"></path>\n<path class=\"o2-3\" d=\"M90.9,982.64c-4.85,6.23-10.08,12.15-15.51,17.68-32.71-11.94-50.01-31.75-59.07-47.83,0-.02-.02-.04-.03-.06-8.25-18.01-11.9-37.4-8.05-57.54,4.45,21.72,21.31,72.52,82.66,87.75Z\"></path>\n<path class=\"o2-3\" d=\"M117.41,928.87c-2.11,10.31-5.93,20.31-10.94,29.85-74.18-16.58-88.36-77.41-90.29-87.960.01-.01,0-.01,0-.01,2.86-6.35,6.22-12.41,9.97-18.23,3.04,12.95,19.1,61.58,91.26,76.35Z\"></path>\n<path class=\"o2-3\" d=\"M118.73,901.76c-53.81-12.9-74.34-45.16-81.91-63.98,3.07-3.83,6.3-7.55,9.63-11.19h2.74c8.59,14.35,26.24,34.08,61.48,46.53h0c3.96,9.22,6.9,18.72,8.06,28.64Z\"></path>\n<path class=\"o2-1\" d=\"M110.67,873.12c-35.24-12.45-52.89-32.18-61.48-46.53h30.57c9.92,11.12,18.7,22.75,25.93,36.01,1.79,3.47,3.46,6.97,4.98,10.52Z\"></path>\n<path class=\"o2-4\" d=\"M16.18,870.76s0-.01,0-.01c-.18-1.01-.25-1.56-.25-1.56\"></path>\n</g>\n</g>\n</svg>", 3: "<svg class=\"dw-orn__svg\" viewBox=\"0 0 155.8 1000.55\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n<style>.o3-1 { fill: #150b03; } .o3-2 { fill: #e7ebee; } .o3-3 { fill: #e1244e; } .o3-3, .o3-4, .o3-5, .o3-6, .o3-7, .o3-8, .o3-9 { stroke-miterlimit: 10; } .o3-3, .o3-5, .o3-6, .o3-7, .o3-9 { stroke: #000; } .o3-3, .o3-6, .o3-7, .o3-9 { stroke-width: 2px; } .o3-4 { fill: #fff; } .o3-4, .o3-8, .o3-10 { stroke: #fff; stroke-width: 3.5px; } .o3-11, .o3-5 { fill: #0d5f36; } .o3-12 { fill: #0d0a06; } .o3-6, .o3-8, .o3-10 { fill: none; } .o3-13 { fill: #f5f6f5; } .o3-14 { fill: #261415; } .o3-15 { fill: #251315; } .o3-7 { fill: #ecbe57; } .o3-10 { stroke-linecap: round; stroke-linejoin: round; } .o3-16 { fill: #f1f0f1; } .o3-9 { fill: #f69daf; } .o3-17 { fill: #200f11; } .o3-18 { fill: #f7f8f7; } .o3-19 { fill: #da4e2e; } .o3-20 { fill: #201012; }</style>\n<g class=\"dw-orn__string\">\n<line class=\"o3-4\" x1=\"79.53\" y1=\"793.11\" x2=\"79.53\"></line>\n<path class=\"o3-8\" d=\"M79.73,771.77c-1.38-3.2,7.05-10.88,15.98-13.98,6.72-2.33,15.88-2.81,17.08.15,1.18,2.92-5.61,8.72-11.41,11.7-8.61,4.43-20.26,5.38-21.65,2.13Z\"></path>\n<path class=\"o3-8\" d=\"M79.01,771.77c1.38-3.2-7.05-10.88-15.98-13.98-6.72-2.33-15.88-2.81-17.08.15-1.18,2.92,5.61,8.72,11.41,11.7,8.61,4.43,20.26,5.38,21.65,2.13Z\"></path>\n<path class=\"o3-10\" d=\"M141.19,775c-6.95,11.29-19.55,17.83-32.59,16.89-19.09-1.38-28.16-17.97-28.68-18.96\"></path>\n<path class=\"o3-10\" d=\"M18.64,775c6.95,11.29,19.55,17.83,32.59,16.89,19.09-1.38,28.16-17.97,28.68-18.96\"></path>\n</g>\n<g class=\"dw-orn__body\">\n<g>\n<circle class=\"o3-6\" cx=\"79.53\" cy=\"802.9\" r=\"9.56\"></circle>\n<path class=\"o3-7\" d=\"M106.42,827.09h-.81l-52.97.02c.08-.23.16-.47.23-.7,1.89-5.87,1.76-11.93,5.26-17.13,5.41-8.06,35.63-8.9,42.51-.16,4.09,5.2,3.38,12.05,5.78,17.97Z\"></path>\n<path class=\"o3-3\" d=\"M107.31,975.36c-9.51,8.98-19.61,17.04-29.44,23.96-9.9-7.02-19.94-15.08-29.35-23.96h58.79Z\"></path>\n<path class=\"o3-3\" d=\"M134.11,842.1H22.1c9.12-7.4,19.45-11.94,30.77-15.69-.07.23-.15.47-.23.7l52.97-.02c6.95,1.16,13.35,5.5,19.47,8.87,3.25,1.79,6.26,3.84,9.03,6.14Z\"></path>\n<path class=\"o3-9\" d=\"M105.61,827.09l-52.97.02c.08-.23.16-.47.23-.7.13-.05.25-.09.38-.13l49.08.51c1.11.01,2.2.11,3.28.3Z\"></path>\n<path class=\"o3-9\" d=\"M154.74,889.28c-1.42,32.46-22.4,62.45-47.43,86.08h-58.79c-14.61-13.77-27.68-29.49-36.32-46.22-15.38-29.77-17.43-64.85,9.9-87.04h112.01c13.83,11.4,21.45,28.56,20.63,47.18Z\"></path>\n<path class=\"o3-5\" d=\"M59.26,920.03c3.37-.87-2.29,11.26-14.54,17.52-.57.29-1.41.2-1.71.04-2.34-1.25,5.59-12.54,14.68-17.15l1.57-.4Z\"></path>\n<path class=\"o3-5\" d=\"M60.58,883.81c-1.42,1.55-3.54.25-4.95-.73-6.12-4.26-14.3-13.32-12.92-15.620.27-.45,1.08-.76,2.03-.37,6.69,3.75,12.32,9.02,15.84,16.71Z\"></path>\n<path class=\"o3-5\" d=\"M95.89,919.68c8.99,2.18,19.74,16.2,17.51,17.79-2.46,1.74-16.1-9.04-17.51-17.79Z\"></path>\n<path class=\"o3-5\" d=\"M112.91,866.93c3.24,1.12-7.49,15.79-17.2,17.54,1.64-7.9,14.46-18.48,17.2-17.54Z\"></path>\n<path class=\"o3-20\" d=\"M84.41,855.51c-1.6,2.84-4,4.39-6.37,6.83l-6.42-6c1.92-2.77,3.88-5.05,6.53-7.02l6.27,6.19Z\"></path>\n<rect class=\"o3-16\" x=\"74.77\" y=\"852.72\" width=\"6.32\" height=\"6.32\" transform=\"translate(-579.9 302.83) rotate(-44.74)\"></rect>\n<path class=\"o3-17\" d=\"M78.35,955.21c-2.77-1.62-4.47-3.85-6.66-6.19l6.18-7.09,6.9,6.92-6.41,6.36Z\"></path>\n<rect class=\"o3-2\" x=\"74.79\" y=\"945.54\" width=\"6.41\" height=\"6.37\" transform=\"translate(-655.22 341.64) rotate(-45.68)\"></rect>\n<path class=\"o3-15\" d=\"M124.4,908.4l-6.32-6.42,6.31-6.5,6.48,6.56c-1.66,2.65-3.92,4.39-6.47,6.36Z\"></path>\n<rect class=\"o3-13\" x=\"121.5\" y=\"898.98\" width=\"6.04\" height=\"6.35\" transform=\"translate(-605.64 357.85) rotate(-45.44)\"></rect>\n<rect class=\"o3-14\" x=\"27\" y=\"897.26\" width=\"9.3\" height=\"9.71\" transform=\"translate(-628.01 285.95) rotate(-44.94)\"></rect>\n<rect class=\"o3-18\" x=\"28.62\" y=\"898.98\" width=\"6.1\" height=\"6.31\" transform=\"translate(-632.64 290.96) rotate(-45.37)\"></rect>\n<path class=\"o3-12\" d=\"M91.42,915.02c-1.3,7.21-6.13,11.93-12.78,12.14-6.86.22-12.93-4.48-13.79-11.76-7.15-.79-12.19-6.39-12.17-13.06s4.95-12.6,12.25-13.1c.59-6.98,6.37-12.41,12.95-12.35,6.93.06,12.96,5.03,13.02,12.33,7.71.51,12.64,6.13,12.43,13.53-.27,6.35-4.4,12.070-11.91,12.27Z\"></path>\n<path class=\"o3-11\" d=\"M89.85,913.4c-.49,7.13-5.15,12.03-11.21,12.25-7.06.25-12.09-4.58-12.03-11.98-3.9.12-7.12-1.34-9.18-3.59-2.68-2.93-3.51-6.55-2.75-10.45,1.13-5.77,5.39-9.42,11.92-8.74.11-7.13,4.81-12.39,11.35-12.54s11.67,5.11,11.78,12.08c4.51.09,8.06,2.17,10.16,5.08,2.56,3.56,2.43,7.59.77,11.62s-5.14,6.66-10.82,6.25Z\"></path>\n<path class=\"o3-1\" d=\"M78.41,911.36c-4.11-2.4-6.4-5.79-9.71-8.97l9.31-9.49,9.41,8.6-9.01,9.86Z\"></path>\n<polygon class=\"o3-19\" points=\"85.24 901.86 77.99 909.23 70.9 902.29 77.74 894.97 85.24 901.86\"></polygon>\n</g>\n</g>\n</svg>" };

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

/* Timeline: if a page has <div data-dw-timeline></div>, load the timeline embed too,
   so one script line in Cargo's site settings covers both. */
(function () {
  if (window.__dwTimelineLoader) return;
  window.__dwTimelineLoader = true;
  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : 'https://tano-design.github.io/dewaynes-animations/';
  })();
  var loaded = false;
  function check() {
    if (loaded || !document.querySelector('[data-dw-timeline]')) return;
    loaded = true;
    var s = document.createElement('script');
    s.src = BASE + 'timeline/embed.js';
    s.defer = true;
    document.head.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  var mo = new MutationObserver(function () { check(); if (loaded) mo.disconnect(); });
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
