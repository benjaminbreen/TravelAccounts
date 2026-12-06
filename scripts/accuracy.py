"""First-reading accuracy for one account, from the adjudicated sample.
Run from the repository root:  python3 scripts/accuracy.py <slug>"""
import json, glob, os, sys, collections
W = os.path.join(os.path.dirname(__file__), "..", "work", sys.argv[1] if len(sys.argv) > 1 else sys.exit("usage: python3 scripts/accuracy.py <slug>"))
c = {x["leaf"]: x for x in json.load(open(os.path.join(W, "compare.json"), encoding="utf8"))}
tot = collections.Counter(); words = err = 0
for f in sorted(glob.glob(os.path.join(W, "adjudicated", "*.json"))):
    n = int(os.path.basename(f)[:4]); words += c[n]["words"]
    for d in json.load(open(f, encoding="utf8")):
        tot[d["verdict"]] += 1
        if d["verdict"] in ("second", "neither"):
            err += max(len((d.get("first") or "").split()), len((d.get("correct") or "").split()), 1)
print(f"{len(tot) and sum(tot.values())} differences on {len(c)} leaves: {dict(tot)}")
print(f"first reading wrong in {err} of {words} words: accuracy {100 * (1 - err / max(words, 1)):.2f} per cent")
