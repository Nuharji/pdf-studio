/* The app logo follows the theme (the same file in every Studio app, like shared.js).
   - In the window: the small logo tile in the menu bar (.logo>span, or an element with data-applogo) and the big tile
     of the empty state (.big-tile) get the theme's logo colors (CSS --logo-a/--logo-b fade, --logo-fg letters, --logo-ring).
   - Dock (macOS, Rust command set_dock_icon) and window / taskbar icon (Windows, Linux): ui/app-icon.png recolored the
     same way — the tile takes the theme's fade, the white card and letters take the theme's foreground.
   The default theme „dark“ keeps the original icon (and the installed one in the Dock).
   Recipes: tile = [from, to] (top left → bottom right), fg = letters / pictogram, ring = outline, mono = terminal font.
   Knowunity (mascot: true) has its own icon instead: Pavi, the Studio AI's mascot, on the lilac tile with the app's
   letters as a white badge (AppLogo.mascotIcon) — in the Dock / taskbar, and Pavi peeks out of the big tile.
   A color is '#hex', a theme variable ('--accent'), the app's own tile color ('tile-a' / 'tile-b', from the CSS, light
   fade in light themes) or a mix [color, color, share of the second]. */
(() => {
  'use strict';
  const T = window.__TAURI__, invoke = T ? T.core.invoke : null;
  const APP_TILE = {tile: ['tile-a', 'tile-b'], fg: '#fff'};
  const PAPER = {tile: ['--panel', '--bg'], fg: 'tile-a', ring: '--border'};   // light card, logo in the app's color
  const CLI = {tile: ['#0a0a0a', '#141414'], fg: '--accent', ring: '--accent', mono: true};
  const RECIPES = {
    dark: {...APP_TILE, original: true},
    light: APP_TILE, rose: APP_TILE, github: PAPER, sand: PAPER,
    'github-dark': {tile: [['--bg', 'tile-b', .18], ['--bg', 'tile-b', .7]], fg: '#fff', ring: '--border'},
    midnight: {tile: [['--chrome', 'tile-b', .12], ['--chrome', 'tile-b', .8]], fg: '#fff'},
    dusk: {tile: [['--chrome', 'tile-b', .12], ['--chrome', 'tile-b', .8]], fg: '#fff'},
    graphite: {tile: ['#2a2b2f', '#4a4c52'], fg: 'tile-b', ring: ['--border', 'tile-b', .35]},
    contrast: {tile: ['#000', '#000'], fg: '#fff', ring: '--accent'},
    // Proton: the violet fade of the Proton apps, white card and letters
    proton: {tile: ['#9b85ff', '#4a2ad8'], fg: '#fff'},
    // Knowunity: the lilac of the Knowunity app fading into a deep violet, white letters — and Pavi in the icon
    knowunity: {tile: ['#a993f0', '#5b3fc4'], fg: '#fff', mascot: true},
    cli: CLI, 'cli-amber': CLI, 'cli-cyan': CLI, 'cli-magenta': CLI, 'cli-white': CLI
  };
  /* Pavi, the mascot of the Studio AI: a round blue glow ball (like the orb of the Pavi assistant) with big eyes, a
     waving arm and a star on its antenna. Drawn in a 100 × 100 box. */
  const PAVI = '<defs><radialGradient id="pvb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#b8f0ff"/>' +
    '<stop offset=".45" stop-color="#5aa9ff"/><stop offset="1" stop-color="#2f4fd6"/></radialGradient>' +
    '<radialGradient id="pvg" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#7fc8ff" stop-opacity=".55"/>' +
    '<stop offset="1" stop-color="#7fc8ff" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="50" cy="57" r="42" fill="url(#pvg)"/><ellipse cx="50" cy="93" rx="22" ry="3.5" fill="#1b1446" opacity=".25"/>' +
    '<ellipse cx="39" cy="89" rx="8" ry="4.5" fill="#2a45c4"/><ellipse cx="61" cy="89" rx="8" ry="4.5" fill="#2a45c4"/>' +
    '<path d="M50 24Q47 15 53 9" fill="none" stroke="#2f4fd6" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M54 2.5L56.2 7.3L61.3 8L57.5 11.4L58.6 16.5L54 14L49.4 16.5L50.5 11.4L46.7 8L51.8 7.3Z" fill="#ffd34d" ' +
    'stroke="#f0a92a" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M20 61Q8 55 11 44M80 63Q90 70 88 77" fill="none" stroke="#3d6ae6" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="57" rx="33" ry="32" fill="url(#pvb)" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>' +
    '<ellipse cx="38" cy="38" rx="10" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 38 38)"/>' +
    '<ellipse cx="39.5" cy="55" rx="6" ry="7.6" fill="#141a3c"/><ellipse cx="60.5" cy="55" rx="6" ry="7.6" fill="#141a3c"/>' +
    '<circle cx="41.6" cy="52" r="2.4" fill="#fff"/><circle cx="62.6" cy="52" r="2.4" fill="#fff"/>' +
    '<circle cx="38" cy="58.5" r="1.1" fill="#fff"/><circle cx="59" cy="58.5" r="1.1" fill="#fff"/>' +
    '<ellipse cx="30" cy="66" rx="5" ry="3" fill="#ff7eb6" opacity=".75"/><ellipse cx="70" cy="66" rx="5" ry="3" fill="#ff7eb6" opacity=".75"/>' +
    '<path d="M44 67Q50 73.5 56 67" fill="none" stroke="#141a3c" stroke-width="2.6" stroke-linecap="round"/>';
  const svgUrl = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const pavi = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${PAVI}</svg>`;
  /* The mascot icon (256 × 256, same tile shape as app-icon.png): tile fade a → b, Pavi, the letters on a white badge. */
  function mascotIcon(letters, a = '#a993f0', b = '#5b3fc4') {
    const L = String(letters || '').trim().slice(0, 3).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const w = 40 + 22 * [...String(letters || '').trim().slice(0, 3)].length;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">' +
      `<defs><linearGradient id="kt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
      '<rect x="16" y="16" width="224" height="224" rx="50.4" fill="url(#kt)"/>' +
      '<g fill="#fff" opacity=".35"><circle cx="52" cy="62" r="4"/><circle cx="206" cy="52" r="3"/><circle cx="44" cy="178" r="2.5"/>' +
      '<path d="M200 112l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>' +
      `<svg x="38" y="26" width="168" height="168" viewBox="0 0 100 100">${PAVI}</svg>` +
      (L ? `<rect x="${226 - w}" y="178" width="${w}" height="46" rx="23" fill="#fff"/><text x="${226 - w / 2}" y="212" ` +
        `text-anchor="middle" font-family="-apple-system,'Segoe UI',system-ui,sans-serif" font-weight="800" font-size="32" fill="${b}">${L}</text>` : '') +
      '</svg>';
  }
  /* The app's letters, from the logo in the menu bar (or the Hub's data-applogo). */
  const letters = () => ((document.querySelector('.logo>span,[data-applogo]') || {}).textContent || '').trim();
  const MONO = 'ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,"DejaVu Sans Mono",monospace';

  /* Colors as [r, g, b]; the browser parses any CSS color via a canvas. */
  const pen = document.createElement('canvas').getContext('2d');
  function rgb(css) {
    pen.fillStyle = '#000'; pen.fillStyle = css || '#000';
    const v = pen.fillStyle;
    if (v[0] === '#') return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16));
    const m = v.match(/[\d.]+/g) || [0, 0, 0];
    return m.slice(0, 3).map(Number);
  }
  const hex = c => '#' + c.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  function color(spec, cs) {
    if (Array.isArray(spec)) return mix(color(spec[0], cs), color(spec[1], cs), spec[2]);
    if (spec === 'tile-a' || spec === 'tile-b') return rgb(cs.getPropertyValue('--' + spec).trim());
    if (spec.startsWith('--')) return rgb(cs.getPropertyValue(spec).trim());
    return rgb(spec);
  }
  /* The resolved logo of a theme: {a, b, fg, ring (or null), mono, original}. */
  function resolve(theme) {
    const r = RECIPES[theme] || APP_TILE, cs = getComputedStyle(document.documentElement);
    return {a: color(r.tile[0], cs), b: color(r.tile[1], cs), fg: color(r.fg, cs), ring: r.ring ? color(r.ring, cs) : null,
      mono: !!r.mono, original: !!r.original, mascot: !!r.mascot};
  }

  /* In the window: CSS variables + one style sheet for the logo elements. */
  const SEL = '.logo>span,.big-tile,[data-applogo]';
  const sheet = document.createElement('style');
  sheet.textContent = `${SEL.split(',').map(s => s + ':not(.no-applogo)').join(',')}{` +
    'background:linear-gradient(135deg,var(--logo-a,var(--tile-a)),var(--logo-b,var(--tile-b)))!important;' +
    'color:var(--logo-fg,#fff)!important;font-family:var(--logo-font,inherit)!important;' +
    'box-shadow:inset 0 0 0 max(1px,.09em) var(--logo-ring,transparent)!important}' +
    '.big-tile:not(.no-applogo){box-shadow:inset 0 0 0 .07em var(--logo-ring,transparent),0 12px 32px rgba(0,0,0,.3)!important}' +
    // With a mascot theme, Pavi peeks out of the big tile's lower right corner.
    '.applogo-mascot .big-tile:not(.no-applogo){position:relative;overflow:visible}' +
    `.applogo-mascot .big-tile:not(.no-applogo)::after{content:"";position:absolute;width:64%;height:64%;right:-28%;bottom:-22%;` +
    `background:url("${svgUrl(pavi())}") center/contain no-repeat;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))}`;
  document.head.appendChild(sheet);
  function applyCss(L) {
    const st = document.documentElement.style;
    st.setProperty('--logo-a', hex(L.a)); st.setProperty('--logo-b', hex(L.b)); st.setProperty('--logo-fg', hex(L.fg));
    st.setProperty('--logo-ring', L.ring ? hex(L.ring) : 'transparent');
    if (L.mono) st.setProperty('--logo-font', MONO); else st.removeProperty('--logo-font');
    document.documentElement.classList.toggle('applogo-mascot', L.mascot);
  }

  /* The icon picture: app-icon.png with its tile and its white parts recolored. The icons all share one design (a tile
     in the app's color, a white card and white letters), so "how white is a pixel" (its smallest channel) tells the
     foreground from the tile. Returns a canvas (size × size). */
  function paint(img, L, size) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, size, size);
    if (L.original) return c;
    const d = g.getImageData(0, 0, size, size), p = d.data;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      if (!p[i + 3]) continue;
      const w = Math.min(p[i], p[i + 1], p[i + 2]) / 255, t = Math.max(0, Math.min(1, (w - 0.3) / 0.55));
      const u = (x + y) / (2 * size), tile = mix(L.a, L.b, u), o = mix(tile, L.fg, t);
      p[i] = o[0]; p[i + 1] = o[1]; p[i + 2] = o[2];
    }
    g.putImageData(d, 0, 0);
    if (L.ring) {
      const m = size * 0.0625, lw = size * 0.025, w = size - 2 * m;
      g.strokeStyle = hex(L.ring); g.lineWidth = lw;
      g.beginPath(); g.roundRect(m + lw / 2, m + lw / 2, w - lw, w - lw, w * 0.225 - lw / 2); g.stroke();
    }
    return c;
  }
  const png = c => new Promise(ok => c.toBlob(b => b ? b.arrayBuffer().then(a => ok(new Uint8Array(a))) : ok(null), 'image/png'));

  /* The mascot icon as a canvas (an SVG picture without outside parts, so the canvas stays readable). */
  const mascotImages = {};
  function paintMascot(L, size) {
    const url = svgUrl(mascotIcon(letters(), hex(L.a), hex(L.b)));
    const img = mascotImages[url] || (mascotImages[url] = new Promise(ok => {
      const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url;
    }));
    return img.then(i => {
      if (!i) return null;
      const c = document.createElement('canvas'); c.width = c.height = size;
      c.getContext('2d').drawImage(i, 0, 0, size, size);
      return c;
    });
  }

  const icon = new Image();
  let iconReady = null, lastKey = '', seq = 0;
  async function applyIcon(L, key) {
    if (!invoke) return;
    if (L.mascot) {
      const mine = ++seq, c = await paintMascot(L, 256), bytes = c && await png(c);
      if (!bytes || mine !== seq) return;
      try { T.window.getCurrentWindow().setIcon(bytes).catch(() => {}); } catch (e) { /* no window API */ }
      invoke('set_dock_icon', {png: Array.from(bytes)}).catch(() => {});
      return;
    }
    if (!iconReady) iconReady = new Promise(ok => { icon.onload = () => ok(true); icon.onerror = () => ok(false); icon.src = 'app-icon.png'; });
    if (!(await iconReady)) return;
    const mine = ++seq, bytes = await png(paint(icon, L, 256));
    if (!bytes || mine !== seq) return;   // a newer theme came in meanwhile
    try { T.window.getCurrentWindow().setIcon(bytes).catch(() => {}); } catch (e) { /* no window API */ }
    // macOS Dock; an empty picture brings back the installed icon.
    invoke('set_dock_icon', {png: L.original ? [] : Array.from(bytes)}).catch(() => {});
  }

  function sync() {
    const theme = document.documentElement.dataset.theme || 'dark', L = resolve(theme);
    applyCss(L);
    const key = theme + JSON.stringify(L);
    if (key === lastKey) return;
    lastKey = key;
    applyIcon(L, key);
  }
  new MutationObserver(sync).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  sync();

  /* hasMascot(theme) → whether the theme shows Pavi; mascotUrl(letters, theme) → the mascot icon as an image URL (the
     Hub's app tiles); paviUrl() → Pavi alone. */
  const hasMascot = theme => !!(RECIPES[theme] || {}).mascot;
  function mascotUrl(lettersOf, theme = 'knowunity') {
    const L = resolve(theme);
    return svgUrl(mascotIcon(lettersOf, hex(L.a), hex(L.b)));
  }
  window.AppLogo = {RECIPES, resolve, paint, sync, hasMascot, mascotIcon, mascotUrl, paviUrl: () => svgUrl(pavi())};
})();
