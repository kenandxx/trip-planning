# HANDOFF.md — Trip Planning

> This file is a project status log, not a rulebook. Follow `AGENTS.md`, the Japan Self-Drive Trip Planner Skill, and the central LifeOS AI Handoff Protocol.

## Current state
- Repository: `kenandxx/trip-planning`
- Architecture: multi-trip static site; each trip is isolated under `trips/YYYY-MM-<slug>/`.
- Shared runtime: `copilot/trip-copilot.js`, `copilot/trip-copilot.css`, and root `sw.js`.
- Public context: `.context/PERSONAL_CONTEXT.md` contains approved PUBLIC-SAFE domain guidance only.
- Default branch: `main`; changes should be developed on task-specific branches and proposed through PRs.
- Canonical Skills: `skills/japan-self-drive-trip-planner/SKILL.md` (plan content) and `skills/trip-page-builder/SKILL.md` (page build + mandatory standard navigation, added 2026-12-05); `.agents/skills/` is a generated mirror maintained by `scripts/sync-skills.sh` (now mirrors every skill).
- Shared standard navigation module: `copilot/trip-nav.{js,css}` (bottom status bar + left draggable, edge-snapping, half-hiding, opacity-adjustable floating ball), configured per page with `window.TRIP_NAV`.

## Completed baseline
- LifeOS v2.0 documentation alignment merged through PR #4 in `kenandxx/ob-life-hub`.
- Trip Planning public-context documentation alignment merged through PR #10.
- The central AI Handoff Protocol v1.0 is merged in LifeOS PR #5.
- Trip Planning adopted the protocol through PR #11; the central link and project-level references are now live.

## Verification evidence
- No application/runtime behavior was changed by the handoff pilot.
- LifeOS GitHub Actions validation passed on PR #5 head `c310793`: Python unit tests, shell syntax, and registry TOML validation.
- Trip Planning changes were documentation-only; no browser or physical iPhone QA was required or performed.
- PR #13 (`chatgpt/skill-single-source-pr-ci`) merged; GitHub Actions runs #1 and #2 passed, including run #2 on commit `57d58094d20c0fea883e178531de3f290bd71180`.
- For future code changes, record exact local test commands, GitHub Actions CI results, browser/Playwright viewport and flows, physical-device checks (if performed), and Pages deployment status separately.
- Do not describe a local browser emulation as physical iPhone QA.

## Open issues / risks
- The Skill is maintained in one canonical source and copied to the `.agents/skills/` runtime path; CI detects drift. Contributors must edit the canonical file, then run `bash scripts/sync-skills.sh`.
- Existing path-specific QA workflows remain specialized; the new generic PR CI is a baseline validator, not a replacement for trip-specific browser/device QA.
- Preserve the privacy boundary: never write private LifeOS notes or personal identifiers into this public repository.

## 2026-12-05 — Standard navigation enforced
- Cause of the miss on the 12/05 Kawagoe page: the nav rule was in AGENTS.md §5 but the Skill (declared owner of UI) only required the Co-Pilot dock, §5 allowed "preserve existing UI", and no checklist/CI gate existed.
- Fix: Skill split (content vs page builder), PERSONAL_CONTEXT ui declared the single source of UI preferences with priority newer-global > Skill > page, §3 UI gate, CI navigation check with a shrinking legacy list, template prompts point to the page-builder Skill.
- Kawagoe page: top chip nav replaced by the shared standard navigation; 390px horizontal overflow (Co-Pilot grid at 406–422px) fixed in `copilot/trip-copilot.css`.
- Verification: `bash scripts/validate-trip-project.sh` passed locally (negative test: removing a legacy entry fails CI as expected). Playwright (Chromium, file://) at 390×844 and 720×860: scrollWidth == innerWidth, no console errors, menu opens from ball and 「更多」 (one at a time), Esc/outside tap close, drag snaps to the right edge and persists, idle ball half-hides. No physical foldable-iPhone QA and no GitHub Pages check yet.
- Palette (owner, 2026-12-05): Kawagoe page switched to "B 晴空青绿" (travel pages only; recorded in `skills/trip-page-builder/SKILL.md` §1c); nav open-state ball now uses `--tn-brand1/2`.

## 2026-12-05 — Travel hub (`hub/`)
- Added root `index.html` + `hub/data.js` + `hub/photos.js`: card wall (all 12 trips, newest first, year filter), 12-month calendar (click a coloured day to open the trip), 24 half-month "期待" ideas (each ≤~90 min drive, easy walking). Standard nav + palette B. Skill §4 and CI (`validate-trip-project.sh`) require every trip to be registered in `hub/data.js`.
- Owner approved (2026-12-05): hub is the site root `index.html` (data in `hub/`). Izu Day 1 moved to `trips/2026-11-23-izu-day1/` (index, img, og-cover, posters; og meta URLs updated). Old root URL now shows the hub, so old WeChat shares of the root point to the hub; Izu Day 1 is one tap away. The Izu Day 1 page is added to `scripts/nav-legacy-pages.txt` (previously unchecked at root); upgrade it to standard nav when touched.
- Verification: validate script passed; Playwright (Chromium, file://) 390 and 720 px: scrollWidth == width, no console errors, 13 trip cards, 24 idea cards, calendar day click opens the trip link. No physical iPhone QA, no Pages check.
- 期待 photos: 22 of 24 spots use Wikimedia Commons CC/PD photos (licence checked via the Commons API from the owner's browser on 2026-12-05), hot-linked through `Special:FilePath` with credit links in `hub/photos.js`; 07b and 10b have no photo yet; some are same-place/same-kind stand-ins (e.g. 02b is a Shinjuku Gyoen cherry photo, 07a a Chiba lotus photo). Optional: `scripts/fetch-spot-photos.py` downloads them locally. Gaps: drive minutes are estimates; no map yet; Kawagoe/Inage have no cover photo.

## Next steps
- [ ] Find photos for 期待 07b / 10b; optionally localize photos with `scripts/fetch-spot-photos.py`.
- [ ] 待升级: standard navigation (PERSONAL_CONTEXT ui, 2026-11-29 / 2026-12-04) on every page in `scripts/nav-legacy-pages.txt`; upgrade each when it is next touched and delete its line.
- [ ] Physical foldable-iPhone check of the Kawagoe nav (drag, half-hide, opacity) after Pages deploy.
- [x] LifeOS AI Handoff Protocol merged (PR #5).
- [x] Trip Planning pilot merged (PR #11).
- [x] Add a canonical Skill source and generated mirror sync/check script.
- [x] Add generic pull-request validation workflow.
- [x] Merge PR #13 for canonical Skill sync and generic CI after CI passed.
- [x] Apply the Protocol on the 2026-11-29 Kameyama itinerary update and record planning sources and assumptions.
- [ ] Verify GitHub Pages deployment and test on a physical iPhone before relying on it for navigation.

## Work log
| Date (JST) | Contributor | Change | Reference |
|---|---|---|---|
| 2026-11-28 | ChatGPT | Initial project handoff log and AI Handoff pilot integration | PR #11 |
| 2026-11-28 | ChatGPT | Recorded merge status and LifeOS validation evidence | PR #12 |
| 2026-11-28 | ChatGPT | Added Skill single-source sync and generic CI; PR CI passed | [PR #13](https://github.com/kenandxx/trip-planning/pull/13), [run #46100804571](https://github.com/kenandxx/trip-planning/actions/runs/46100804571) |

| 2026-11-28 | ChatGPT | Created 11/29 Kameyama trip page with revised Sunday timing and source-backed risk notes | PR pending |

| 2026-11-28 | ChatGPT | Enlarged the 11/29 page's sticky horizontal navigation touch targets to 48px minimum height and added a numbered five-step execution flow before the Co-Pilot | UX follow-up PR pending |
| 2026-11-28 | Claude | AGENTS.md: chat-only plans must follow the reading order; added rule-ownership table, planning checklist gate, and owner exclusions for 池袋 night plans | PR pending |
| 2026-11-28 | Claude | Created 11/28 池袋 night page (ミルキーパイ→Jewels, copilot GPS/Ahead-Behind/target times; Smart・チョコメロ excluded). Train times reuse 11/26 weekday values and are marked unverified for 土休日. Verified locally with headless Chromium at 400px (no console errors, no horizontal scroll); no physical iPhone QA or Pages check. | PR pending |
| 2026-11-28 | Claude | Skill description now covers train-based and night-out plans; AGENTS.md §0 points every plan to the shared Skill directly (no vendor-specific skill folders) | PR pending |
| 2026-11-28 | Claude | AGENTS.md: standing authorization to read ob-life-hub 01-Daily for planning, only via the firewall-filtered `scripts/read_daily_notes.py` | PR pending |
| 2026-12-05 | Gemini | Created 12/05 Kawagoe 10:00 departure trip page (`trips/2026-12-05-kawagoe-autumn/`) with Live Co-Pilot v3.0, Pre-Flight 2-Lock Gate, 3 Saturday-open restaurants, and `1.20×` timeline | `gemini/2026-12-05-kawagoe-autumn` |
| 2026-12-05 | Claude | Added trips/2026-12-05-inage-seaside (稲毛海浜公園 海边轻松半日; standard nav, palette B, Co-Pilot, .ics double alarms). validate passed; Playwright 390/760px scrollWidth==viewport, no console errors. Root index/trips index not updated; not pushed. | local commit |
