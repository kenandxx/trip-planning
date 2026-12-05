/* Trip Nav — 标准导航布局（底部状态横条 + 左下可拖动圆球菜单）
 * 规则来源：LifeOS 03-Domains/ui-and-product-taste.md（标准导航布局、圆形按钮外观 2026-11-29、折叠屏悬浮入口 2026-12-04）
 * - 底部横条：4–5 个常用入口，带实时状态；最右「更多」打开全部页面菜单
 * - 左下圆球：品牌色渐变＋白边＋四格图标，点开弹出全部页面；可拖动、自动吸边、贴边半隐藏、透明度可调
 * - 两个菜单同时只开一个；✕ / 点外侧 / Esc 关闭；导航由 window.TRIP_NAV 一处配置生成
 * 共享模块：每个 trips 页面用 window.TRIP_NAV 配置后引入（见 skills/trip-page-builder/SKILL.md §1）。
 */
(function () {
  'use strict';
  const cfg = window.TRIP_NAV || {};
  const KEY = cfg.storageKey || 'trip_nav_fab_v1';
  const items = cfg.items || [];
  const dockIds = cfg.dock || items.slice(0, 4).map(i => i.id);
  const byId = Object.fromEntries(items.map(i => [i.id, i]));
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pref = { side: 'left', y: null, opacity: 1 };
  try { Object.assign(pref, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch (_) {} };

  const statusOf = it => {
    try { return it.status ? it.status() || null : null; } catch (_) { return null; }
  };

  const GRID_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>';
  const X_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';

  /* ---------- 底部横条 ---------- */
  const bar = document.createElement('nav');
  bar.className = 'tn-bar';
  bar.setAttribute('aria-label', '常用入口');
  bar.innerHTML = dockIds.map(id => {
    const it = byId[id];
    return `<a href="#${it.target}" data-id="${id}" class="tn-tab"><span class="tn-ico">${it.icon}</span><span class="tn-lbl">${it.short || it.label}</span><span class="tn-st"></span></a>`;
  }).join('') + '<button type="button" class="tn-tab tn-more" aria-haspopup="dialog" aria-expanded="false"><span class="tn-ico">⋯</span><span class="tn-lbl">更多</span><span class="tn-st"></span></button>';

  /* ---------- 全部页面菜单 ---------- */
  const scrim = document.createElement('div');
  scrim.className = 'tn-scrim';
  const menu = document.createElement('div');
  menu.className = 'tn-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', '全部页面');
  menu.innerHTML = `
    <div class="tn-menu-hd"><b>全部页面</b><button type="button" class="tn-close" aria-label="关闭">✕</button></div>
    <div class="tn-list">${items.map(it => `<a href="#${it.target}" data-id="${it.id}" class="tn-item"><span class="tn-ico">${it.icon}</span><span class="tn-name">${it.label}</span><span class="tn-st"></span></a>`).join('')}</div>
    <label class="tn-opa"><span>圆球透明度</span><input type="range" min="30" max="100" step="5" aria-label="圆球透明度"><output></output></label>
    <p class="tn-hint">圆球可拖动，松手自动吸到左/右边；贴边停留会半隐藏，点一下即弹出。</p>`;

  /* ---------- 左下圆球 ---------- */
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'tn-fab';
  fab.setAttribute('aria-label', '打开全部页面菜单');
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = `<span class="tn-fab-ico">${GRID_SVG}</span><span class="tn-dot" hidden></span>`;

  document.body.append(scrim, menu, bar, fab);
  document.body.classList.add('has-tn');

  const opa = menu.querySelector('.tn-opa input');
  const opaOut = menu.querySelector('.tn-opa output');
  const applyOpacity = () => {
    const v = Math.round((pref.opacity || 1) * 100);
    opa.value = v; opaOut.textContent = v + '%';
    fab.style.setProperty('--tn-opa', String(pref.opacity || 1));
  };
  opa.addEventListener('input', () => { pref.opacity = Number(opa.value) / 100; applyOpacity(); save(); });

  /* ---------- 布局：横条高度（含 copilot 状态条） ---------- */
  function layout() {
    const cp = document.getElementById('cp-dock');
    const cpH = cp && getComputedStyle(cp).display !== 'none' ? cp.offsetHeight : 0;
    bar.style.bottom = cpH + 'px';
    const total = cpH + bar.offsetHeight;
    document.documentElement.style.setProperty('--tn-bottom', total + 'px');
    placeFab();
  }

  /* ---------- 圆球位置：吸边 / 半隐藏 ---------- */
  const SIZE = 54, GAP = 12;
  let hidden = false, hideTimer = null;
  function bounds() {
    const bottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tn-bottom')) || 0;
    return { minY: 70, maxY: innerHeight - bottom - SIZE - GAP };
  }
  function placeFab(x) {
    const b = bounds();
    let y = pref.y == null ? b.maxY : Math.min(Math.max(pref.y, b.minY), b.maxY);
    if (x == null) {
      x = pref.side === 'right' ? innerWidth - SIZE - GAP : GAP;
      if (hidden) x = pref.side === 'right' ? innerWidth - SIZE / 2 : -SIZE / 2;
    }
    fab.style.transform = `translate(${x}px, ${y}px)`;
    fab.classList.toggle('tn-peek', hidden);
  }
  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { if (!isOpen()) { hidden = true; placeFab(); } }, 2500);
  }
  function reveal() { hidden = false; placeFab(); scheduleHide(); }

  /* ---------- 拖动 ---------- */
  let drag = null;
  fab.addEventListener('pointerdown', e => {
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
    fab.setPointerCapture(e.pointerId);
  });
  fab.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 8) return;
    if (!drag.moved) { drag.moved = true; fab.classList.add('tn-drag'); clearTimeout(hideTimer); hidden = false; closeMenu(); }
    const x = Math.min(Math.max(e.clientX - SIZE / 2, 0), innerWidth - SIZE);
    pref.y = e.clientY - SIZE / 2;
    placeFab(x);
  });
  const endDrag = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const moved = drag.moved;
    drag = null;
    fab.classList.remove('tn-drag');
    if (moved) {
      pref.side = e.clientX < innerWidth / 2 ? 'left' : 'right';
      const b = bounds();
      pref.y = Math.min(Math.max(pref.y, b.minY), b.maxY);
      save(); placeFab(); scheduleHide();
      fab.dataset.justDragged = '1';
      setTimeout(() => { delete fab.dataset.justDragged; }, 50);
    }
  };
  fab.addEventListener('pointerup', endDrag);
  fab.addEventListener('pointercancel', endDrag);
  fab.addEventListener('click', () => {
    if (fab.dataset.justDragged) return;
    if (hidden) { reveal(); return; }
    isOpen() ? closeMenu() : openMenu('fab');
  });

  /* ---------- 菜单开关（同时只开一个） ---------- */
  const more = bar.querySelector('.tn-more');
  let openedBy = null;
  const isOpen = () => menu.classList.contains('open');
  function openMenu(by) {
    openedBy = by;
    refresh();
    menu.classList.toggle('from-bar', by === 'bar');
    menu.classList.toggle('from-right', by === 'fab' && pref.side === 'right');
    menu.classList.add('open'); scrim.classList.add('open');
    fab.classList.toggle('open', by === 'fab');
    fab.innerHTML = (by === 'fab' ? X_SVG : GRID_SVG).replace('<svg', '<span class="tn-fab-ico"><svg') + '</span><span class="tn-dot" hidden></span>';
    fab.setAttribute('aria-expanded', String(by === 'fab'));
    more.setAttribute('aria-expanded', String(by === 'bar'));
    clearTimeout(hideTimer); hidden = false; placeFab();
    refreshDot();
  }
  function closeMenu() {
    if (!isOpen()) return;
    menu.classList.remove('open'); scrim.classList.remove('open'); fab.classList.remove('open');
    fab.innerHTML = `<span class="tn-fab-ico">${GRID_SVG}</span><span class="tn-dot" hidden></span>`;
    fab.setAttribute('aria-expanded', 'false'); more.setAttribute('aria-expanded', 'false');
    openedBy = null; refreshDot(); scheduleHide();
  }
  more.addEventListener('click', () => (isOpen() && openedBy === 'bar') ? closeMenu() : openMenu('bar'));
  scrim.addEventListener('click', closeMenu);
  menu.querySelector('.tn-close').addEventListener('click', closeMenu);
  menu.addEventListener('click', e => { if (e.target.closest('.tn-item')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- 实时状态 ---------- */
  function paint(el, st) {
    const box = el.querySelector('.tn-st');
    box.textContent = st ? st.text : '';
    box.className = 'tn-st' + (st && st.cls ? ' ' + st.cls : '');
    el.classList.toggle('done', !!(st && st.done));
  }
  function currentSection() {
    let cur = null;
    for (const it of items) {
      const s = document.getElementById(it.target);
      if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = it.id;
    }
    return cur;
  }
  function refreshDot() {
    const alert = items.some(it => { const s = statusOf(it); return s && (s.cls === 'warn' || s.cls === 'err'); });
    const dot = fab.querySelector('.tn-dot');
    if (dot) dot.hidden = !alert || fab.classList.contains('open');
  }
  function refresh() {
    const cur = currentSection();
    bar.querySelectorAll('.tn-tab[data-id]').forEach(a => { paint(a, statusOf(byId[a.dataset.id])); a.classList.toggle('cur', a.dataset.id === cur); });
    menu.querySelectorAll('.tn-item').forEach(a => { paint(a, statusOf(byId[a.dataset.id])); a.classList.toggle('cur', a.dataset.id === cur); });
    const hiddenCur = cur && !dockIds.includes(cur);
    more.classList.toggle('cur', !!hiddenCur);
    refreshDot();
  }

  applyOpacity();
  layout();
  refresh();
  scheduleHide();
  if (reduceMotion) document.body.classList.add('tn-reduce');
  addEventListener('resize', layout);
  addEventListener('scroll', () => requestAnimationFrame(refresh), { passive: true });
  document.addEventListener('change', refresh);
  setInterval(() => { layout(); refresh(); }, 3000);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(layout);
    ro.observe(bar);
    const watchCp = () => { const cp = document.getElementById('cp-dock'); if (cp) ro.observe(cp); else setTimeout(watchCp, 300); };
    watchCp();
  }
})();
