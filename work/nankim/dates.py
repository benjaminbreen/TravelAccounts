"""Set date_iso in work/nankim/tx from the day numbers the manuscript gives. The year 1745 is the editor's:
the text never writes it, but makes 31 October a Sunday. Run from the repository root after adjudication."""
import json, re, os
W = os.path.dirname(__file__)
month = 10
for n in range(34):
    p = os.path.join(W, "tx", f"{n:04d}.json"); d = json.load(open(p, encoding="utf8"))
    for e in d["entries"]:
        ms = e.get("date_ms") or ""
        if "Novembro" in ms: month = 11
        if "Dezembro" in ms: month = 12
        e["date_iso"] = None
        if n == 0 and "Setembro" in (e.get("text") or "")[:200]: e["date_iso"] = "1744-09-15"; continue
        if n == 1 and "Agosto" in ms: e["date_iso"] = "1745-08-24"; continue
        m = re.search(r"\d{1,2}", re.sub(r"\[|\]", "", ms)) if n >= 4 else None
        if m: e["date_iso"] = f"1745-{month:02d}-{int(m.group()):02d}"
    json.dump(d, open(p, "w", encoding="utf8"), ensure_ascii=False, indent=1)
