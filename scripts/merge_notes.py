import unicodedata
"""Merge the note files in work/<slug>/notes/ into texts/<slug>/entities.src.json.
If work/<slug>/itinerary.json exists, also add its stops and itinerary to texts/<slug>/route.src.json.

Run from the repository root:  python3 scripts/merge_notes.py <slug>
Then run scripts/build.py <slug>.
"""
import json, glob, os, re, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
SLUG = sys.argv[1] if len(sys.argv) > 1 else sys.exit("usage: python3 scripts/merge_notes.py <slug>")
W = os.path.join(ROOT, "work", SLUG); OUT = os.path.join(ROOT, "texts", SLUG)

lines = set()
for f in glob.glob(os.path.join(W, "tx", "*.json")):
    d = json.load(open(f, encoding="utf8"))
    for e in d.get("entries", []):
        mg = e.get("margin"); mg = "; ".join(map(str, mg)) if isinstance(mg, list) else (mg or "")
        for t in (e.get("text") or "", str(mg), e.get("place_ms") or ""):
            lines.update(t.split("\n"))
blob = "\n".join(lines)
# names are matched as if bracketed expansions and supplied letters (q[ue], gekom[en]) were not there
_MARKS = {"torn", "hole", "blot", "cut", "lost", "illegible", "sic", "gutter", "catchword", "signature", "blank", "paraph"}
blob += "\n" + re.sub(r"(?:(?<=[^\W\d_])|(?=\[[^\W\d_]+\][^\W\d_]))\[([^\W\d_]+)\]", lambda m: "" if m.group(1).lower() not in _MARKS else m.group(0), blob)

ents, seen = [], {}
for f in sorted(glob.glob(os.path.join(W, "notes", "*.json"))):
    for e in json.load(open(f, encoding="utf8")):
        e["id"] = re.sub(r"[^a-z0-9-]+", "-", e["id"].lower()).strip("-")
        if e["id"] in seen:
            if seen[e["id"]]["type"] == e["type"]:
                print("duplicate id, merged forms:", e["id"], file=sys.stderr)
                seen[e["id"]]["forms"] += [x for x in e.get("forms", []) if x not in seen[e["id"]]["forms"]]
                continue
            e["id"] += "-" + e["type"]
        good = []
        for fm in e.get("forms", []):
            orig = fm
            if fm and fm not in blob:
                # a sign inside the word may since have been replaced by bracketed letters
                alt = unicodedata.normalize("NFC", re.sub(r"(?<=\w)[:~\u0303](?=\w|$)", "", unicodedata.normalize("NFD", fm).replace("\u0303", "")))
                alt2 = re.sub(r"(?<=\w):(?=\w)", "", fm)
                fm = next((x for x in (alt2, alt) if x in blob), fm)
            if not fm or "\n" in fm or "[?]" in fm or "^" in fm or "~~" in fm or len(orig) < 3 or fm not in blob:
                print("form dropped:", e["id"], repr(fm), file=sys.stderr); continue
            good.append(fm)
        e["forms"] = good
        e.pop("split_form", None)
        seen[e["id"]] = e; ents.append(e)

# one spelling, one record: the first record to claim a form keeps it unless leaf ranges separate them
owner = {}
for e in ents:
    for fm in list(e["forms"]):
        o = owner.get(fm)
        if o and not (o.get("leaves") or e.get("leaves")):
            print(f"form {fm!r} claimed by {o['id']} and {e['id']}; kept for {o['id']}", file=sys.stderr)
            e["forms"].remove(fm)
        else:
            owner.setdefault(fm, e)
json.dump(ents, open(os.path.join(OUT, "entities.src.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)

ipath = os.path.join(W, "itinerary.json")
have, itin = set(), []
if os.path.exists(ipath):
    # route: coast stops are the places the itinerary names
    rp = os.path.join(OUT, "route.src.json")
    r = json.load(open(rp, encoding="utf8")) if os.path.exists(rp) else {"stops": [], "anchors": [], "drop": []}
    itin = json.load(open(ipath, encoding="utf8"))
    alias = json.load(open(os.path.join(W, "stop_alias.json"), encoding="utf8")) if os.path.exists(os.path.join(W, "stop_alias.json")) else {}
    by = {e["id"]: e for e in ents}
    r["stops"] = [s for s in r["stops"] if s.get("region") != "coast"]
    have = set()
    for x in itin:
        x["stop"] = alias.get(x["stop"], x["stop"])
        x.update({"five-fathom-hole": {"name": "5 fathom Hole"}, "departure": {"name": "Departure from the coast"}}.get(x["stop"], {}))
        e = by.get(x["stop"])
        if x["stop"] in have: continue
        if not e or e.get("lat") is None:
            print("itinerary stop without a located place:", x["stop"], file=sys.stderr); continue
        have.add(x["stop"])
        r["stops"].append({"id": e["id"], "region": "coast", "leaf": x.get("leaf"), "est": bool(x.get("est") or e.get("approx"))})
    r["itinerary"] = itin
    json.dump(r, open(os.path.join(OUT, "route.src.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)

print(len(ents), "entities;", len(have), "itinerary stops;", len(itin), "itinerary records")
