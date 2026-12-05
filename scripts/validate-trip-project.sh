#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
bash scripts/sync-skills.sh --check
echo "Checking shell script syntax..."
while IFS= read -r -d '' file; do bash -n "$file"; done < <(find scripts -type f -name '*.sh' -print0)
echo "Checking trip HTML, manifests, and shared JavaScript..."
python3 - <<'PY'
from html.parser import HTMLParser
from pathlib import Path
import json

class TolerantHTMLParser(HTMLParser):
    pass

trip_dirs = sorted(p for p in Path("trips").iterdir() if p.is_dir() and p.name != "template")
if not trip_dirs:
    raise SystemExit("No trip directories found")
for trip in trip_dirs:
    html = trip / "index.html"
    if not html.is_file():
        raise SystemExit(f"Missing trip page: {html}")
    parser = TolerantHTMLParser()
    parser.feed(html.read_text(encoding="utf-8"))
    parser.close()
    manifest = trip / "manifest.webmanifest"
    if manifest.exists():
        json.loads(manifest.read_text(encoding="utf-8"))
print(f"Validated {len(trip_dirs)} trip page(s) and all present web manifests.")

# Standard navigation gate (owner UI rule; see skills/trip-page-builder/SKILL.md §1).
legacy = {
    line.strip()
    for line in Path("scripts/nav-legacy-pages.txt").read_text(encoding="utf-8").splitlines()
    if line.strip() and not line.startswith("#")
}
missing = []
for trip in trip_dirs:
    if trip.name in legacy:
        continue
    text = (trip / "index.html").read_text(encoding="utf-8")
    for needle in ("copilot/trip-nav.js", "copilot/trip-nav.css", "window.TRIP_NAV"):
        if needle not in text:
            missing.append(f"{trip}/index.html: missing {needle}")
stale = sorted(legacy - {t.name for t in trip_dirs})
if stale:
    missing.append("scripts/nav-legacy-pages.txt lists unknown trip(s): " + ", ".join(stale))
if missing:
    raise SystemExit("Standard navigation check failed (bottom status bar + left floating ball required):\n  " + "\n  ".join(missing))
print(f"Standard navigation present on {len(trip_dirs) - len(legacy)} non-legacy trip page(s); {len(legacy)} legacy page(s) pending upgrade.")

# Hub registration gate: every trip directory must be listed in hub/data.js (skills/trip-page-builder/SKILL.md §4).
hub = Path("hub/data.js").read_text(encoding="utf-8")
unreg = [t.name for t in trip_dirs if ("slug:'" + t.name + "'") not in hub]
if unreg:
    raise SystemExit("hub/data.js is missing trip(s): " + ", ".join(unreg) + " (add an entry; see trip-page-builder Skill section 4)")
print("Hub lists all trip pages.")
PY
if compgen -G "copilot/*.js" > /dev/null; then
  for file in copilot/*.js; do node --check "$file"; done
fi
echo "Trip Planning validation passed."
