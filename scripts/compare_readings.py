"""Compare the first reading (tx/) with the independent second reading (tx2/) of the sample leaves.
Writes work/<slug>/compare.json: per leaf, word counts and every point where the readings differ."""
import json, os, re, difflib, sys, unicodedata
def norm(s):
    s = unicodedata.normalize("NFD", s)
    return "".join(ch for ch in s if not unicodedata.combining(ch)).replace(" ", "").lower()
W = os.path.join(os.path.dirname(__file__), "..", "work", sys.argv[1] if len(sys.argv) > 1 else sys.exit("usage: python3 scripts/compare_readings.py <slug>"))
def words(p):
    d = json.load(open(p, encoding="utf8"))
    t = "\n".join((e.get("text") or "") for e in d.get("entries", []))
    t = re.sub(r"\[\?\]|\[illegible\]|\[blot\]|\[[^\]]*\]", " ", t)
    t = re.sub(r"~~.*?~~", " ", t, flags=re.S)          # struck text is compared separately; skip
    t = t.replace("^", " ").replace("_", " ")
    t = re.sub(r"[.,;:!\-—–'\"()]", " ", t)              # punctuation is not scored
    return t.split()
res = []; tot = 0; dif = 0; case = 0; sub = 0
for f in sorted(os.listdir(os.path.join(W, "tx2"))):
    a = words(os.path.join(W, "tx", f)); b = words(os.path.join(W, "tx2", f))
    sm = difflib.SequenceMatcher(None, [x.lower() for x in a], [x.lower() for x in b], autojunk=False)
    diffs = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            case += sum(1 for x, y in zip(a[i1:i2], b[j1:j2]) if x != y); continue
        diffs.append({"first": " ".join(a[i1:i2]), "second": " ".join(b[j1:j2]),
                      "before": " ".join(a[max(0, i1-5):i1]), "after": " ".join(a[i2:i2+5])})
    # "minor": the readings differ only in accents or in where words are divided
    for d in diffs: d["minor"] = norm(d["first"]) == norm(d["second"])
    n = sum(max(len(d["first"].split()), len(d["second"].split())) for d in diffs)
    ns = sum(max(len(d["first"].split()), len(d["second"].split())) for d in diffs if not d["minor"])
    res.append({"leaf": int(f[:4]), "words": len(a), "words2": len(b), "differing_words": n, "substantive_words": ns, "diffs": diffs})
    tot += len(a); dif += n; sub += ns
json.dump(res, open(os.path.join(W, "compare.json"), "w"), ensure_ascii=False, indent=1)
for r in res: print(r["leaf"], r["words"], r["words2"], r["differing_words"], f'{100*(1-r["differing_words"]/max(1,r["words"])):.1f}%')
print("total words", tot, "differing", dif, f"agreement {100*(1-dif/tot):.2f}%", "case-only differences", case)
print("leaving out differences of accent and word division only: differing", sub, f"agreement {100*(1-sub/tot):.2f}%")
