---
name: trip-page-builder
description: Build or change a trip web page under trips/YYYY-MM-DD-<slug>/ in kenandxx/trip-planning — mandatory standard navigation (bottom status bar + left draggable, edge-snapping, half-hiding, opacity-adjustable floating ball via copilot/trip-nav.{js,css}), section architecture, 390px mobile QA and PR rules. Use together with japan-self-drive-trip-planner, which owns the trip content.
---
# Trip Page Builder (how to build a trip page)

`skills/japan-self-drive-trip-planner/SKILL.md` decides **what** goes into the plan. This Skill decides **how** the page is built.

**Preferences vs implementation.** The owner's UI *preferences* (what they want) live only in `.context/PERSONAL_CONTEXT.md` → ui section (source: LifeOS `03-Domains/ui-and-product-taste.md`). Read it every time; it wins over this Skill and over any existing page when they conflict (newer global rule > this Skill > existing page). This Skill only explains how to implement those preferences in this repository. If PERSONAL_CONTEXT has a ui rule newer than this Skill covers, implement it anyway and update this Skill in the same PR.

## 1. Standard Navigation (mandatory on every trip page)
Use the shared module — never hand-write nav markup per page:
```html
<link rel="stylesheet" href="../../copilot/trip-nav.css?v=1">
...
<script>window.TRIP_NAV = { storageKey:'trip_<date>_<slug>_nav', dock:['copilot','plan','drive','food'], items:[ {id, target:'<section id>', icon, label, short, status(){ return {text, cls:'ok|warn|err', done} }} ] };</script>
<script src="../../copilot/trip-nav.js?v=1"></script>
```
- `items` = **all** page sections (feeds the floating-ball menu). `dock` = the 4 most-used ids for the bottom status bar; the 5th slot is always 「更多」 (opens the same all-pages menu). Each dock entry should return a live `status()` (Ahead/Behind from `#cp-dock-badge`, next stop/time, meal window, checklist x/y …).
- The module provides: bottom status bar stacked above the Co-Pilot `.cp-dock`; a 54px brand-gradient ball with white border and 4-square icon at bottom-left, opening the all-pages menu (✕ / outside tap / Esc closes; only one menu open at a time; icon turns ✕ when open; yellow dot when any status is warn/err); **drag → auto-snap to the left/right edge → half-hidden after 2.5 s idle, one tap reveals**; opacity slider (30–100 %) in the menu; side/position/opacity saved in `localStorage`; ≥ 44px targets; `safe-area-inset-bottom`; `prefers-reduced-motion`.
- Do **not** add a top sticky chip nav. Hide the bar and ball on timer/focus screens.
- The owner's main device is a foldable iPhone: verify at 390px (folded) and ~720px (unfolded).

## 1b. Pre-PR UI gate
- [ ] Re-read PERSONAL_CONTEXT ui section and tick every rule against the page.
- [ ] `bash scripts/validate-trip-project.sh` passes (it fails any non-legacy trip page without `copilot/trip-nav.js` + `window.TRIP_NAV`).

## 1c. Travel page palette (owner choice 2026-12-05, travel pages only)
New trip pages use palette "B 晴空青绿" by default. It does not apply to other projects.
- Light `:root`: `--paper:#f0fbfb;--card:#fbffff;--card2:#dcf4f1;--line:#bfe6e2;--accent:#0891b2;--indigo:#0e7490;--ok:#0d9488;--soft:#47706e;--tn-brand1:#06b6d4;--tn-brand2:#22c55e` (keep `--ink`, `--warn`, `--err`).
- Dark (`prefers-color-scheme:dark`): `--paper:#0d1717;--card:#132222;--card2:#1a2e2e;--line:#244040;--accent:#22d3ee;--indigo:#5eead4;--ok:#2dd4bf;--soft:#8fb5b2`.
- `.hero` background: `linear-gradient(135deg,#0ea5e9,#14b8a6 55%,#84cc16)`; `<meta name="theme-color">` and manifest `theme_color`: `#0ea5e9`.
- The nav ball's open state reads `--tn-brand1/--tn-brand2`, so every page must define them.

## 2. Full Page Deliverables & Section Architecture
Build a cohesive, mobile-first (390px+), dark-mode-ready web app (`index.html`) + PWA manifest + WeChat share kit:
1. **Hero**: Trip date, weather/sunset/anchor badges. Section jumps go through the standard navigation in §1 — **no top sticky chip nav**.
   - **`🌦️ 推荐理由` card (Global Rule §0)**: season / weather / day / driver fit / rejected alternatives, with sources.
2. **Section 0 — 行中实时进度护航 ＆ 晚点自动重排副驾台 (`#copilot`)**: Powered by `TripCopilot.init(...)` + sticky bottom `.cp-dock`.
3. **Section 1 — 沿途绝景 / 20分钟彩蛋 ＆ SA/PA 名物**: Real photos (with tap-to-zoom lightbox), priority tags (`核心` vs `可选弹性`), toll/cash tips, downhill advice.
4. **Section 2 — 新手逐段一键导航 ＆ 老司机 Drive 要点**: Sequential relay cards, `1秒选线核对`, JCT lane mnemonics, zero-mountain backup, WeChat copy button.
5. **Section 3 — 精选餐厅 3 选 1**: 3 cards × (3 real photos + 3 real reviews + exact `L.O.` badge + parking + driving/walking nav + `tel:` button).
6. **Section 4 — 交互式行程时间轴模拟器 (`#sim`)**: Presets, departure/pickup slider, traffic/pace selector, optional-spot toggles (synced with `TripCopilot` `onApplyPlan`), KPI cards, horizontal Gantt bar with sunset/deadline lines, and leg-by-leg timetable.
7. **Section 5 — 官方高速拥堵预测 ＆ 风险避坑矩阵**: Hourly congestion chart + High/Medium risk cards.
8. **Section 6 — 行前协同清单**: Persisted in `localStorage` with a unique trip-scoped key.
9. **WeChat Share Assets**:
   - `og-cover.png` (1200×630) with cache-busting `?v=...`.
   - Versioned high-DPI vertical summary poster PNG (440px logical width @ 2.5x, new filename on every edit e.g. `poster_v2.png`).

---

## 3. Multi-Trip Monorepo & Verification Checklist
1. **Monorepo Structure (`kenandxx/trip-planning`)**:
   - Root `/` is the travel hub (`index.html` + `hub/data.js`, see §4); never put a trip page there.
   - Shared Co-Pilot runtime lives at `/copilot/trip-copilot.{css,js}`, `/copilot/icon-{192,512}.png`, and `/sw.js`.
   - Create each new trip under `trips/YYYY-MM-<slug>/` (`brief.md`, `index.html`, `manifest.webmanifest`, `img/`, `og-cover.png`, `poster_*.png`) and update `trips/index.html` + `README.md`.
2. **Playwright Mobile QA (390×844) Before Finishing**:
   - Zero JS console/page errors and zero horizontal overflow (`scrollWidth <= innerWidth`), including when Co-Pilot replan cards, folds, and urgent modals are open!
   - Test Pre-Flight Gate, 1-tap delay replay scenario (verifying 3 Re-Plan options & `L.O.` guard render and sync with Gantt simulator), `.ics` calendar builder, and AI emergency prompt preview.
   - Finish on a task-specific branch and open a PR to `main`; do not push directly to `main` or merge without explicit owner approval. Verify GitHub Actions CI, browser QA, physical iPhone QA, and GitHub Pages deployment as separate evidence.

## 4. Travel hub registration (mandatory for every new trip)
The travel overview is root `index.html` (card wall, year calendar, half-month "期待" ideas) and reads one data file, `hub/data.js`.
- When you add a trip page, add one entry to `HUB_DATA.trips`: `dir` (path from the site root, e.g. `trips/<slug>/`), `slug` (the folder name), `date` (`YYYY-MM-DD`; add `end` for multi-day), `title`, `place`, `cover` (site-root-relative path of a real photo from the trip's `img/`, or `''`), `emoji`, one-to-two-sentence `summary` in zh-CN, and `status` (`done` | `planned` | `idea`).
- `bash scripts/validate-trip-project.sh` fails if a `trips/` folder has no `slug` entry in `hub/data.js`.
- "期待" photos must be properly licensed (Wikimedia Commons via `python3 scripts/fetch-spot-photos.py`, which records credit and license in `hub/photos.js`); never hotlink or copy unlicensed images. Every spot must be within about 90 min one-way by car from 滝不動駅 and easy to walk.
- The hub reuses the standard navigation (§1) and palette B (§1c).
