#!/usr/bin/env python3
"""Fetch properly licensed photos for hub/data.js spots from Wikimedia Commons.
Run where api/upload.wikimedia.org is reachable:  python3 scripts/fetch-spot-photos.py [--force]
Writes hub/img/spots/<id>.jpg and hub/photos.js (credit + license + source URL for each photo).
Only CC / public-domain files are accepted; photos need a credit line, which the hub page shows."""
import json, re, sys, urllib.parse, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
UA = {"User-Agent": "trip-planning-hub/1.0 (static site photo fetch)"}
API = "https://commons.wikimedia.org/w/api.php"
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()
def api(**p):
    return json.loads(get(API + "?" + urllib.parse.urlencode({**p, "format": "json"})))
src = (ROOT / "hub/data.js").read_text(encoding="utf-8")
# parse spots via node-free regex: id and q fields
spots = [{"id": m.group(1), "q": m.group(2)} for m in re.finditer(r"id:'(\w+)'.*?q:'([^']*)'", src)]
out_js = ROOT / "hub/photos.js"
cur = {}
m = re.search(r"HUB_PHOTOS\s*=\s*(\{.*\});", out_js.read_text(encoding="utf-8"), re.S)
if m: cur = json.loads(m.group(1))
force = "--force" in sys.argv
(ROOT / "hub/img/spots").mkdir(parents=True, exist_ok=True)
for s in spots:
    if s["id"] in cur and not force: continue
    r = api(action="query", generator="search", gsrsearch=s["q"] + " filetype:bitmap", gsrnamespace=6, gsrlimit=8,
            prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=800)
    pages = sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    for p in pages:
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        lic = md.get("LicenseShortName", {}).get("value", "")
        if not re.match(r"(CC|Public domain|PD)", lic, re.I) or ii.get("width", 0) < ii.get("height", 1): continue
        author = re.sub(r"<[^>]+>", "", md.get("Artist", {}).get("value", "unknown")).strip()[:60]
        dest = ROOT / f"hub/img/spots/{s['id']}.jpg"
        dest.write_bytes(get(ii["thumburl"]))
        cur[s["id"]] = {"file": f"img/spots/{s['id']}.jpg", "credit": "© " + author, "license": lic, "url": ii["descriptionurl"]}
        print("OK", s["id"], p["title"], lic); break
    else:
        print("NO MATCH", s["id"], s["q"])
out_js.write_text("/* 由 scripts/fetch-spot-photos.py 生成：{spotId:{file,credit,license,url}}。 */\nwindow.HUB_PHOTOS = "
                  + json.dumps(cur, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
