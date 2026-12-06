"""Build the site data for one account.

Reads   work/<slug>/tx/NNNN.json        leaf transcriptions (one file per leaf; format in pipeline/TRANSCRIBE.md)
        work/<slug>/adjudicated/        leaves read twice and corrected (only their presence is used)
        texts/<slug>/entities.src.json  the notes (written by scripts/merge_notes.py)
        texts/<slug>/route.src.json     stops, longitude anchors, fixes to drop (optional)
        texts/<slug>/meta.json          sections (leaf ranges)
        texts/<slug>/vocabulary.json    word lists (optional)
Writes  texts/<slug>/leaves.json, entities.json, route.json

Run from the repository root:  python3 scripts/build.py <slug>
"""
import json, os, re, html, datetime, sys

ROOT = os.path.join(os.path.dirname(__file__), "..")
SLUG = sys.argv[1] if len(sys.argv) > 1 else sys.exit("usage: python3 scripts/build.py <slug>")
TX = os.path.join(ROOT, "work", SLUG, "tx")
OUT = os.path.join(ROOT, "texts", SLUG)

def load(p, default=None):
    return json.load(open(p, encoding="utf8")) if os.path.exists(p) else default

meta = load(os.path.join(OUT, "meta.json"))
ents_src = load(os.path.join(OUT, "entities.src.json"), [])
route_src = load(os.path.join(OUT, "route.src.json"), {"stops": [], "anchors": [], "drop": []})
vocab = load(os.path.join(OUT, "vocabulary.json"), {"tables": []})

# ---------- text to HTML ----------
# Letters supplied by the editor inside or beside a word, q[ue], gekom[en]: an expanded abbreviation or a
# loss made good. They are shown in brackets, and names are matched as if the brackets were not there.
MARKS = {"torn", "hole", "blot", "cut", "lost", "illegible", "sic", "gutter", "catchword", "signature", "blank", "paraph"}
EXP = re.compile(r"(?:(?<=[^\W\d_])|(?=\[[^\W\d_]+\][^\W\d_]))\[([^\W\d_]+)\]")
GAP = "(?:\ue000[^\ue001]*\ue001)?"
def unexp(h):
    return re.sub("\ue000([^\ue001]*)\ue001", r'<span class="ex">[\1]</span>', h)
def strip_exp(t):
    return EXP.sub(lambda m: "" if m.group(1).lower() not in MARKS else m.group(0), t)
def markup(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"~~(.+?)~~", r"<del>\1</del>", t, flags=re.S)
    t = re.sub(r"\^(.+?)\^", r'<span class="ins">\1</span>', t, flags=re.S)
    t = re.sub(r"(?<![A-Za-z0-9])_(.+?)_(?![A-Za-z0-9])", r"<u>\1</u>", t)
    t = re.sub(r"\s?\[\?\]", '<span class="q" title="Doubtful reading">?</span>', t)
    t = EXP.sub(lambda m: "\ue000" + m.group(1) + "\ue001" if m.group(1).lower() not in MARKS else m.group(0), t)
    t = re.sub(r"\[([^\]<>]{1,120})\]", r'<span class="ed">[\1]</span>', t)
    return t

forms = []  # (form_html, id, type, leaf_ok)
for e in ents_src:
    for f in e.get("forms", []):
        forms.append((html.escape(f, quote=False), e))
forms.sort(key=lambda x: -len(x[0]))
form_re = None
if forms:
    alts = "|".join(GAP + GAP.join(re.escape(c) for c in f) + GAP for f, _ in forms)
    form_re = re.compile(r"(?<![A-Za-z])(" + alts + r")(?![a-z])")

def leaf_ok(e, leaf):
    r = e.get("leaves")
    return (not r) or any(a <= leaf <= b for a, b in r)

by_form = {}
for f, e in forms:
    by_form.setdefault(f, []).append(e)

def link_entities(h, leaf, found):
    if not form_re:
        return h
    parts = re.split(r"(<[^>]+>)", h)
    for i, part in enumerate(parts):
        if part.startswith("<"):
            continue
        def rep(m):
            for e in by_form.get(re.sub("\ue000[^\ue001]*\ue001", "", m.group(1)), []):
                if leaf_ok(e, leaf):
                    found.append(e["id"])
                    return f'<a class="ent t-{e["type"]}" href="#n-{e["id"]}" data-ent="{e["id"]}">{m.group(1)}</a>'
            return m.group(1)
        parts[i] = form_re.sub(rep, part)
    return "".join(parts)

def to_html(text, leaf, found):
    lines = (text or "").split("\n")
    out = []
    for ln in markup("\n".join(lines)).split("\n"):
        out.append(f'<span class="ln">{unexp(link_entities(ln, leaf, found))}</span>')
    return "".join(out)

# ---------- leaves ----------
def section_of(leaf):
    for s in meta["sections"]:
        if s["from"] <= leaf <= s["to"]:
            return s["id"]
    return ""

def vessel_of(leaf):
    for s in meta["sections"]:
        if s["from"] <= leaf <= s["to"]:
            return s.get("vessel", "robroy")
    return "robroy"

leaves = []
mentions = {}  # id -> list
track = []
for n in range(meta["leaves"]):
    p = os.path.join(TX, f"{n:04d}.json")
    d = load(p)
    vt = [t for t in vocab.get("tables", []) if any(r["leaf"] == n for r in t["entries"])]
    if d is None and not vt:
        leaves.append({"leaf": n, "kind": "blank", "head": "", "summary": "", "section": section_of(n), "entries": []})
        continue
    if d is None:
        d = {"kind": "vocabulary", "running_head": "", "entries": [], "summary": vocab.get("leaf_summaries", {}).get(str(n), "")}
    entries = []
    place = ""
    for i, e in enumerate(d.get("entries", [])):
        found = []
        eid = f"e{i+1}"
        txt = e.get("text") or ""
        place = (e.get("place_ms") or "").replace("\n", " ").strip() or place
        ent = {
            "id": eid, "date_ms": (e.get("date_ms") or "").replace("\n", " "), "date_iso": e.get("date_iso"),
            "place_ms": (e.get("place_ms") or "").replace("\n", " ").strip(), "continued": bool(e.get("continued")),
            "html": to_html(txt, n, found), "lat": e.get("lat"), "lon": e.get("lon"),
        }
        if e.get("translation"):
            ent["html_en"] = "".join(f"<p>{unexp(markup(x))}</p>" for x in re.split(r"\n\s*\n", e["translation"].strip()))
        link_entities(html.escape(ent["place_ms"], quote=False), n, found)  # names in the margin count as mentions
        mg = e.get("margin")
        if isinstance(mg, list): mg = "; ".join(str(x) for x in mg)
        for k, v in (("courses", e.get("courses")), ("winds", e.get("winds"))):
            if v:
                ent[k] = [unexp(markup(str(x))) for x in (v if isinstance(v, list) else [v])]
        if mg:
            ent["margin"] = to_html(str(mg), n, found)
        seen = []
        for f in found:
            if f not in seen: seen.append(f)
        ent["ents"] = seen
        for f in seen:
            mentions.setdefault(f, []).append({"leaf": n, "entry": eid, "date": e.get("date_iso")})
        entries.append(ent)
        if isinstance(e.get("lat"), (int, float)) and e.get("date_iso"):
            track.append({"d": e["date_iso"], "lat": e["lat"], "lon": e.get("lon") if isinstance(e.get("lon"), (int, float)) else None,
                          "leaf": n, "entry": eid, "vessel": vessel_of(n)})
    dates = sorted(x["date_iso"] for x in entries if x["date_iso"])
    places = []
    for x in entries:
        if x["place_ms"] and x["place_ms"] not in places: places.append(x["place_ms"])
    leaf = {
        "leaf": n, "kind": d.get("kind", "other"), "head": d.get("running_head") or "", "summary": d.get("summary") or "",
        "section": section_of(n), "entries": entries, "uncertain": d.get("uncertain") or "",
        "first": dates[0] if dates else None, "last": dates[-1] if dates else None,
        "place": re.sub(r"\[\?\]|~~.*?~~", "", "; ".join(places[:2])).strip()[:60],
        "readings": 2 if os.path.exists(os.path.join(ROOT, "work", SLUG, "adjudicated", f"{n:04d}.json")) else 1,
    }
    if vt:
        leaf["kind"] = "vocabulary"
        leaf["vocab"] = [{"id": t["id"], "title": t["title"], "href": t["href"],
                          "rows": [r for r in t["entries"] if r["leaf"] == n]} for t in vt]
    leaves.append(leaf)

json.dump(leaves, open(os.path.join(OUT, "leaves.json"), "w", encoding="utf8"), ensure_ascii=False)

# ---------- entities ----------
ents = []
for e in ents_src:
    x = {k: v for k, v in e.items() if k != "leaves"}
    x["mentions"] = mentions.get(e["id"], [])
    ents.append(x)
json.dump(ents, open(os.path.join(OUT, "entities.json"), "w", encoding="utf8"), ensure_ascii=False)

# ---------- route ----------
drop = set(route_src.get("drop", []))
fix_over = route_src.get("fix", {})   # "YYYY-MM-DD": {"lat":..,"lon":..}
cp = route_src.get("coast_period")
track = [t for t in track if t["d"] not in drop and not (cp and cp[0] <= t["d"] <= cp[1])]
for x in route_src.get("extra", []):
    track.append(dict(x, entry="e1", port=True))
for t in track:
    if t["d"] in fix_over: t.update(fix_over[t["d"]])
track.sort(key=lambda t: t["d"])
day = lambda s: datetime.date.fromisoformat(s).toordinal()
# Days with a latitude but no longitude: the longitude is interpolated in time between the nearest
# longitudes on either side (those written in the journal, plus the editor's anchors).
known = [(day(t["d"]), t["lon"]) for t in track if t["lon"] is not None]
known += [(day(a["d"]), a["lon"]) for a in route_src.get("anchors", [])]
known.sort()
def unwrap(a, b):
    while b - a > 180: b -= 360
    while b - a < -180: b += 360
    return b
out_track = []
for t in track:
    est = False
    if t["lon"] is None:
        dd = day(t["d"])
        before = [k for k in known if k[0] <= dd]
        after = [k for k in known if k[0] >= dd]
        if not before or not after: continue
        (d0, l0), (d1, l1) = before[-1], after[0]
        if d1 - d0 > 45: continue
        l1 = unwrap(l0, l1)
        lon = l0 if d1 == d0 else l0 + (l1 - l0) * (dd - d0) / (d1 - d0)
        lon = (lon + 540) % 360 - 180
        t = dict(t, lon=round(lon, 2)); est = True
    dt = datetime.date.fromisoformat(t["d"])
    lab = f'{dt.day} {dt.strftime("%b")} {dt.year} · {abs(t["lat"]):.2f}°{"N" if t["lat"]>=0 else "S"} {abs(t["lon"]):.2f}°{"E" if t["lon"]>=0 else "W"}' + (" (longitude estimated)" if est else "")
    out_track.append(dict(t, est=est, label=t.get("label") or lab))

# flag implausible jumps so they can be reviewed
for a, b in zip(out_track, out_track[1:]):
    dd = day(b["d"]) - day(a["d"])
    if 0 < dd <= 3 and a["vessel"] == b["vessel"]:
        dl = abs(unwrap(a["lon"], b["lon"]) - a["lon"]); dlat = abs(a["lat"] - b["lat"])
        if dlat > 4.5 * dd or dl > 7 * dd:
            print("jump", a["d"], a["lat"], a["lon"], "->", b["d"], b["lat"], b["lon"], "leaf", b["leaf"], file=sys.stderr)

ent_by = {e["id"]: e for e in ents}
stops = []
for s in route_src.get("stops", []):
    e = ent_by.get(s["id"], {})
    ms = e.get("mentions", [])
    stops.append({"id": s["id"], "name": s.get("name") or e.get("name", s["id"]), "modern": s.get("modern") or e.get("modern", ""),
                  "lat": s.get("lat", e.get("lat")), "lon": s.get("lon", e.get("lon")), "leaf": s.get("leaf") or (ms[0]["leaf"] if ms else 0),
                  "dates": s.get("dates", ""), "note": s.get("note", ""), "region": s.get("region", ""), "est": bool(s.get("est")), "visits": len({m["leaf"] for m in ms})})
json.dump({"track": out_track, "stops": stops, "itinerary": route_src.get("itinerary", [])},
          open(os.path.join(OUT, "route.json"), "w", encoding="utf8"), ensure_ascii=False)
words = sum(len(re.sub(r"<[^>]+>", " ", e["html"]).split()) for l in leaves for e in l["entries"])
print(f"{len(leaves)} leaves, {words} words, {len(ents)} entities, {len(out_track)} fixes, {len(stops)} stops")
