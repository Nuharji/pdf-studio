/* Settings shared by all Studio apps (the same file in every app; Rust: shared.rs): theme, language and the work
   folder in <config dir>/Studio/shared.json. Studio Hub edits them; every app takes them over at start and whenever
   its window gets the focus, and passes its own theme / language changes on — so all apps look and speak alike.
   Shared.init({apply(s)}) → applies the shared values (s.theme, s.lang); Shared.push({theme, lang}) after a change.
   The layout (Adobe, Eigenes, Modern, CLI, Fokus, Gespiegelt, Proton, Knowunity, 3D (Beta); layouts.css) is shared as well, but this file applies it itself:
   Shared.layoutPicker() gives the settings section, Shared.setLayout(name) changes it.
   Own look per app: Shared.init({app: 'md', apply}) names the app. When shared.json has an entry apps.<app> (theme, layout,
   layoutCustom), the app uses it instead of the shared values (missing keys still follow the hub) and keeps its own theme /
   layout changes there. Shared.scopePicker() gives the switch „Wie im Studio Hub / Nur für diese App“; the hub edits the
   entries of all apps with Shared.apps and Shared.setApp(id, entry|null). The language is always shared. */
(() => {
  'use strict';
  const invoke = window.__TAURI__ ? window.__TAURI__.core.invoke : null;
  let known = {}, raw = {}, hooks = null, APP = '';   // known: the values this app uses; raw: shared.json itself
  const SCOPED = ['theme', 'layout', 'layoutCustom'];
  const ownOf = (s, id) => id && s.apps && s.apps[id] && typeof s.apps[id] === 'object' ? s.apps[id] : null;
  const effective = s => {
    const o = ownOf(s, APP), e = {...s};
    if (o) for (const k of SCOPED) if (o[k] !== undefined) e[k] = o[k];
    return e;
  };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  /* A layout is a set of options; Adobe is the plain set, Eigenes is whatever the user chose. The first four options
     build the window (layouts.css): where the menu bar sits (top, bottom, a sidebar on the left, a floating pill at the
     bottom), whether menu and options share one bar, where the options bar sits, where the tool rail sits (left, right,
     a bar below the work area, or floating at the left edge until you point at it). The others only restyle it. */
  const OPTS = {menu: ['top', 'bottom', 'side', 'pill'], bars: ['split', 'merged'], opt: ['top', 'bottom'],
    tools: ['left', 'right', 'bottom', 'float'], dock: ['right', 'left'], density: ['compact', 'normal', 'comfortable'],
    corners: ['theme', 'sharp', 'medium', 'round', 'pill'], float: ['off', 'on'], status: ['on', 'off'], font: ['theme', 'mono']};
  const BASE = {menu: 'top', bars: 'split', opt: 'top', tools: 'left', dock: 'right', density: 'normal', corners: 'theme', float: 'off', status: 'on', font: 'theme'};
  const LAYOUTS = {adobe: BASE, custom: {...BASE, dock: 'left', density: 'compact', corners: 'medium'},
    // Modern: one bar for menu and options, the work area and panels as floating cards, the tools as a dock below.
    modern: {...BASE, bars: 'merged', tools: 'bottom', density: 'comfortable', corners: 'round', float: 'on'},
    // CLI: like a terminal with tmux — the menu is the status line at the bottom, the options bar a prompt on top;
    // monospace font, square, compact and flat (layouts.css), with any theme (best with the CLI theme).
    cli: {...BASE, menu: 'bottom', density: 'compact', corners: 'sharp', font: 'mono'},
    // Fokus: only one slim bar, no status bar, no lines; the tool rail waits at the left edge until you point at it.
    focus: {...BASE, bars: 'merged', tools: 'float', density: 'comfortable', corners: 'medium', status: 'off'},
    // Gespiegelt: Adobe upside down and mirrored — options bar below the work area, panels left, tool rail right.
    mirror: {...BASE, opt: 'bottom', dock: 'left', tools: 'right'},
    // Proton: like Proton Mail — a sidebar on the left with logo, the big action button and the menus as a list; the
    // work area a rounded sheet beside it, panels on the left, roomy, no status bar (layouts.css).
    proton: {...BASE, menu: 'side', dock: 'left', density: 'comfortable', corners: 'medium', status: 'off'},
    // Knowunity: like the Knowunity app — the menus as a floating pill tab bar at the bottom, everything else as big
    // rounded cards, pill buttons with a ledge, bold headings (layouts.css), no status bar; best with the Knowunity theme.
    knowunity: {...BASE, menu: 'pill', density: 'comfortable', corners: 'pill', float: 'on', status: 'off'},
    // 3D (Beta): the app as the physical thing it would be (room3d.js; apps without one look like Adobe).
    room: BASE};
  const LABELS = {
    en: {heading: 'Layout', hint: 'How the window is arranged. Works with every theme and applies to all Studio apps.', adobe: 'Adobe', custom: 'Custom', modern: 'Modern', cli: 'CLI', focus: 'Focus', mirror: 'Mirrored', proton: 'Proton', knowunity: 'Knowunity', room: '3D (Beta)', soon: 'Not in this app yet — it looks like Adobe here.',
      menu: 'Menu bar', bars: 'Menu and options', opt: 'Options bar', dock: 'Panels', tools: 'Tool rail', density: 'Density', corners: 'Corners', float: 'Floating panels', status: 'Status bar', font: 'Font', mono: 'Monospace',
      scope: 'Theme and layout', follow: 'Like Studio Hub', own: 'Only for this app',
      scopeHint: 'Like Studio Hub: this app looks like all the others and follows changes in the hub. Only for this app: theme and layout chosen here stay with this app.',
      top: 'Top', bottom: 'Bottom', side: 'Sidebar', pill: 'Pill', split: 'Two bars', merged: 'One bar', floatV: 'Floating',
      right: 'Right', left: 'Left', compact: 'Compact', normal: 'Normal', comfortable: 'Roomy', theme: 'Like the theme', sharp: 'Sharp', medium: 'Medium', round: 'Round', on: 'On', off: 'Off'},
    de: {heading: 'Layout', hint: 'Wie das Fenster aufgebaut ist. Passt zu jedem Design und gilt für alle Studio-Apps.', adobe: 'Adobe', custom: 'Eigenes', modern: 'Modern', cli: 'CLI', focus: 'Fokus', mirror: 'Gespiegelt', proton: 'Proton', knowunity: 'Knowunity', room: '3D (Beta)', soon: 'In dieser App noch nicht — hier sieht es aus wie Adobe.',
      menu: 'Menüleiste', bars: 'Menü und Optionen', opt: 'Optionsleiste', dock: 'Seitenleiste', tools: 'Werkzeugleiste', density: 'Dichte', corners: 'Ecken', float: 'Schwebende Flächen', status: 'Statusleiste', font: 'Schrift', mono: 'Monospace',
      scope: 'Design und Layout', follow: 'Wie im Studio Hub', own: 'Nur für diese App',
      scopeHint: 'Wie im Studio Hub: Diese App sieht aus wie alle anderen und folgt Änderungen im Hub. Nur für diese App: Design und Layout, die du hier wählst, gelten nur für diese App.',
      top: 'Oben', bottom: 'Unten', side: 'Seitenleiste', pill: 'Pille', split: 'Zwei Leisten', merged: 'Eine Leiste', floatV: 'Schwebend',
      right: 'Rechts', left: 'Links', compact: 'Kompakt', normal: 'Normal', comfortable: 'Großzügig', theme: 'Wie das Design', sharp: 'Eckig', medium: 'Mittel', round: 'Rund', on: 'An', off: 'Aus'}
  };
  // The label of an option value (the tool rail's „float“ is not the option „float“ = floating panels).
  const V = (k, v) => L(v === 'float' ? 'floatV' : v);
  const L = k => (LABELS[(document.documentElement.lang || '').slice(0, 2)] || LABELS.en)[k];
  const CACHE = 'studio.layout';
  let layoutKey = '';
  const layoutName = s => LAYOUTS[s.layout] ? s.layout : 'adobe';
  const layoutOptions = (name, s) => {
    const o = {...LAYOUTS[name], ...(name === 'custom' ? s.layoutCustom : null)};
    for (const k of Object.keys(OPTS)) if (!OPTS[k].includes(o[k])) o[k] = LAYOUTS[name][k];
    return o;
  };
  /* The window grid of a layout (body of the apps with menu bar, options bar, .main and status bar): rows, columns and
     named areas, top to bottom. Menu and options share a row when both sit on the same side and „One bar“ is chosen. */
  function gridOf(o) {
    const side = o.menu === 'side', mPos = side ? 'side' : o.menu === 'top' ? 'top' : 'bottom';
    const merged = o.bars === 'merged' && o.menu !== 'pill' && mPos === o.opt;
    const M = o.menu === 'pill' ? 'calc(var(--l-menu) + 22px)' : 'var(--l-menu)', rows = [];
    if (merged && mPos === 'top') rows.push(['menu opt', 'var(--l-opt)']);
    if (!merged && mPos === 'top') rows.push(['menu menu', M]);
    if (!merged && o.opt === 'top') rows.push(['opt opt', 'var(--l-opt)']);
    rows.push(['main main', 'minmax(0,1fr)']);
    if (!merged && o.opt === 'bottom') rows.push(['opt opt', 'var(--l-opt)']);
    if (!merged && mPos === 'bottom') rows.push(['menu menu', M]);
    if (merged && mPos === 'bottom') rows.push(['menu opt', 'var(--l-opt)']);
    if (o.status === 'on') rows.push(['status status', 'var(--l-status)']);
    return {areas: rows.map(r => `"${side ? 'menu ' + r[0].split(' ')[1] : r[0]}"`).join(' '), rows: rows.map(r => r[1]).join(' '),
      cols: (side ? 'var(--l-side)' : merged ? 'auto' : '0px') + ' minmax(0,1fr)'};
  }
  function applyLayout(s) {
    const name = layoutName(s), o = layoutOptions(name, s), key = name + JSON.stringify(o);
    if (key === layoutKey) return;
    const first = !layoutKey, root = document.documentElement;
    layoutKey = key;
    root.dataset.layout = name;
    for (const k of Object.keys(OPTS)) {
      if (o[k] === BASE[k]) root.removeAttribute('data-l-' + k); else root.setAttribute('data-l-' + k, o[k]);
    }
    root.toggleAttribute('data-l-flex', o.dock !== BASE.dock || o.tools !== BASE.tools || o.float !== BASE.float);
    // Every layout but Adobe places the bars itself (Adobe keeps each app's own grid).
    const g = name === 'adobe' || name === 'room' ? null : gridOf(o);
    root.toggleAttribute('data-l-grid', !!g);
    for (const k of ['areas', 'rows', 'cols']) if (g) root.style.setProperty('--l-' + k, g[k]); else root.style.removeProperty('--l-' + k);
    try { localStorage.setItem(CACHE, JSON.stringify({layout: name, layoutCustom: s.layoutCustom})); } catch (e) {}
    if (first) return;
    // The bars and the content area changed size without a window resize.
    if (window.AutoHide && AutoHide.on) { AutoHide.set(false); AutoHide.set(true); }
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
  /* The small picture of a layout in the picker: the same structure as the window, drawn with a few boxes. */
  function layoutMock(name) {
    if (name === 'room') return `<div class="lo-mock r3d"><div class="lo-3d"><i></i><i></i><i></i></div></div>`;
    const o = layoutOptions(name, known), side = o.menu === 'side', mPos = side ? 'side' : o.menu === 'top' ? 'top' : 'bottom';
    const merged = o.bars === 'merged' && o.menu !== 'pill' && mPos === o.opt;
    const M = o.menu === 'pill' ? '<b class="pl"></b>' : '<b></b>', U = '<u></u>';
    let top = '', bot = '';
    if (merged) { if (mPos === 'top') top = `<s>${M}${U}</s>`; else bot = `<s>${M}${U}</s>`; }
    else {
      if (mPos === 'top') top += M;
      if (o.opt === 'top') top += U; else bot += U;
      if (mPos === 'bottom') bot += M;
    }
    if (o.status === 'on') bot += '<u class="st"></u>';
    const tb = o.tools === 'bottom';
    const row = `<div class="lo-row">${tb ? '' : '<i class="r"></i>'}<i class="c">${o.font === 'mono' ? '&gt;_' : ''}</i><i class="d"></i></div>${tb ? '<i class="tb"></i>' : ''}`;
    const cls = [o.tools === 'right' && 'tr', o.tools === 'float' && 'tf', o.dock === 'left' && 'dl', o.float === 'on' && 'fl',
      o.font === 'mono' && 'mo', side && 'sd', o.corners === 'pill' && 'rp', name === 'focus' && 'fo', name === 'proton' && 'pr',
      name === 'knowunity' && 'kn', name === 'cli' && 'cl'].filter(Boolean).join(' ');
    const inner = top + `<div class="lo-work">${row}</div>` + bot;
    return `<div class="lo-mock ${cls}">${side ? `<b class="sb"></b><div class="lo-col">${inner}</div>` : inner}</div>`;
  }
  function layoutPicker() {
    const cur = layoutName(known), o = layoutOptions('custom', known);
    // 3D (Beta) only where the app has a room (room3d.js) — or while it is chosen (e.g. in the hub for all apps)
    const names = Object.keys(LAYOUTS).filter(n => n !== 'room' || roomReady() || cur === 'room');
    return `<div class="lo-picker"><div class="lo-grid">` + names.map(n =>
      `<button class="lo-card${n === cur ? ' active' : ''}" data-layout-pick="${n}"${n === 'room' && !roomReady() ? ` title="${L('soon')}"` : ''}>${layoutMock(n)}<div class="lo-name">${L(n)}<span>${n === cur ? '&#10003;' : ''}</span></div></button>`).join('') + `</div>` +
      (cur !== 'custom' ? '' : `<div class="lo-opts">` + Object.keys(OPTS).map(k =>
        `<span>${L(k)}</span><div class="lo-seg">` + OPTS[k].map(v =>
          `<button class="${o[k] === v ? 'active' : ''}" data-layout-opt="${k}" data-layout-val="${v}">${V(k, v)}</button>`).join('') + `</div>`).join('') + `</div>`) + `</div>`;
  }
  // The hub has no room of its own for the other apps; an app shows the 3D layout only once it has one (room3d.js).
  const roomReady = () => !!(window.Room3D && window.Room3D.ready);
  function changeLayout(patch) {
    push(patch);
    applyLayout(known);
    document.querySelectorAll('.lo-picker').forEach(el => { el.outerHTML = layoutPicker(); });
  }
  /* The switch between the hub's look and an own look for this app. */
  function scopePicker() {
    if (!APP || !invoke) return '';
    const own = !!ownOf(raw, APP);
    return `<div class="sc-picker"><h3>${L('scope')}</h3><div class="lo-seg">` + ['follow', 'own'].map(v =>
      `<button class="${(v === 'own') === own ? 'active' : ''}" data-scope-pick="${v}">${L(v)}</button>`).join('') +
      `</div><p class="hint">${L('scopeHint')}</p></div>`;
  }
  function setOwn(on) {
    if (!APP || !invoke || !!ownOf(raw, APP) === on) return;
    let entry = null;
    if (on) {
      entry = {theme: known.theme || document.documentElement.dataset.theme, layout: layoutName(known)};
      if (known.layoutCustom) entry.layoutCustom = known.layoutCustom;
    }
    send({apps: {[APP]: entry}});
    refresh();
  }
  /* The hub: own looks of the other apps (an entry with theme / layout / layoutCustom; null = like the hub). */
  function setApp(id, entry) {
    if (!invoke || !/^[a-z]{2,8}$/.test(id)) return;
    send({apps: {[id]: entry && Object.keys(entry).length ? entry : null}});
    if (id === APP) refresh();
  }
  /* Writes a patch (apps entries are replaced whole) and keeps raw / known up to date at once. */
  function send(p) {
    const r = {...raw};
    for (const k of Object.keys(p)) {
      if (k === 'apps') {
        const a = {...(r.apps || {})};
        for (const id of Object.keys(p.apps)) { if (p.apps[id] === null) delete a[id]; else a[id] = p.apps[id]; }
        r.apps = a;
      } else if (p[k] === null) delete r[k]; else r[k] = p[k];
    }
    raw = r; known = effective(raw);
    invoke('shared_set', {patch: p}).then(s => { raw = s; known = effective(s); }).catch(() => {});
  }
  /* After the scope changed: apply the values this app now uses and update the settings on screen. */
  function refresh() {
    applyLayout(known);
    if (hooks) hooks.apply(known);
    const th = known.theme || document.documentElement.dataset.theme;
    document.querySelectorAll('[data-theme-pick]').forEach(b => {
      const on = b.dataset.themePick === th, mark = b.querySelector('.theme-name span');
      b.classList.toggle('active', on);
      if (mark) mark.innerHTML = on ? '&#10003;' : '';
    });
    document.querySelectorAll('.lo-picker').forEach(el => { el.outerHTML = layoutPicker(); });
    document.querySelectorAll('.sc-picker').forEach(el => { el.outerHTML = scopePicker(); });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-layout-pick],[data-layout-opt],[data-scope-pick]');
    if (!b) return;
    if (b.dataset.scopePick) setOwn(b.dataset.scopePick === 'own');
    else if (b.dataset.layoutPick) changeLayout({layout: b.dataset.layoutPick});
    else changeLayout({layoutCustom: {...layoutOptions('custom', known), [b.dataset.layoutOpt]: b.dataset.layoutVal}});
  });
  try { known = JSON.parse(localStorage.getItem(CACHE)) || {}; } catch (e) {}
  applyLayout(known);

  async function pull() {
    if (!invoke || !hooks) return known;
    const s = await invoke('shared_get').catch(() => null);
    if (!s) return known;
    raw = s;
    const e = effective(s);
    applyLayout(e);
    if (same(e, known)) return known;
    known = e; hooks.apply(e);
    return known;
  }
  /* Passes this app's changes on: to the shared values, or — with an own look — theme and layout to apps.<app>. */
  function push(patch) {
    if (!invoke || !hooks) return;   // before init the shared values are not known yet (and they win)
    const changed = Object.keys(patch).filter(k => patch[k] !== undefined && !same(known[k], patch[k]));
    if (!changed.length) return;
    const p = {}, own = ownOf(raw, APP);
    let mine = null;
    for (const k of changed) {
      if (own && SCOPED.includes(k)) (mine = mine || {...own})[k] = patch[k];
      else p[k] = patch[k];
    }
    if (mine) p.apps = {[APP]: mine};
    send(p);
  }
  window.addEventListener('focus', () => { pull(); });
  window.Shared = {init(h) { hooks = h; if (h.app) APP = h.app; return pull(); }, push, pull, get values() { return known; },
    scopePicker, setApp, get apps() { return {...(raw.apps || {})}; }, get own() { return !!ownOf(raw, APP); },
    layoutPicker, layoutHeading: () => `<h3>${L('heading')}</h3><p class="hint">${L('hint')}</p>` + layoutPicker(),
    layoutNames: () => Object.keys(LAYOUTS).map(id => ({id, label: L(id)})), layoutLabel: () => L('heading'),
    get layout() { return layoutName(known); }, setLayout: name => changeLayout({layout: name})};
})();
