"""Fetch the page images of one account and prepare them for reading.

Reads   texts/<slug>/meta.json   "leaves" and "source.image", a URL template with {leaf} (0-based page
                                 number), {leaf4} (the same, four digits), {page6} (1-based, six digits), {id} (the entry for the leaf in "source.ids", for
                                 libraries that give each page its own identifier) and {w} (width in pixels)
Writes  work/<slug>/img/NNNN.jpg         full pages, 1800 px wide (not committed)
        work/<slug>/half/NNNNa.jpg, b    overlapping top and bottom halves for transcription (not committed)
        public/scans/<slug>/NNNN-t.webp  thumbnails, 360 px wide (committed; the site loads full pages
                                         from the holding library)

Run from the repository root:  python3 scripts/fetch.py <slug> [--from N] [--to N]
Needs Pillow. Polite: one request at a time, with a pause.
"""
import json, os, sys, time, urllib.request
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
if len(sys.argv) < 2: sys.exit("usage: python3 scripts/fetch.py <slug> [--from N] [--to N]")
slug = sys.argv[1]
arg = lambda k, d: int(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
meta = json.load(open(os.path.join(ROOT, "texts", slug, "meta.json"), encoding="utf8"))
tpl = meta["source"]["image"]
first = arg("--from", 0); last = arg("--to", meta["leaves"] - 1)
dirs = {k: os.path.join(ROOT, *p) for k, p in {"img": ("work", slug, "img"), "half": ("work", slug, "half"), "th": ("public", "scans", slug)}.items()}
for d in dirs.values(): os.makedirs(d, exist_ok=True)

for n in range(first, last + 1):
    name = f"{n:04d}"
    full = os.path.join(dirs["img"], name + ".jpg")
    if not os.path.exists(full):
        url = tpl.replace("{id}", (meta["source"].get("ids") or [""] * (n + 1))[n]).replace("{page6}", f"{n + 1:06d}").replace("{leaf4}", name).replace("{leaf}", str(n)).replace("{w}", "1800")
        req = urllib.request.Request(url, headers={"User-Agent": "travel-accounts-edition/0.1"})
        for attempt in range(4):
            try:
                with urllib.request.urlopen(req, timeout=120) as r, open(full, "wb") as f: f.write(r.read())
                break
            except Exception as e:
                print(name, "retry", e, file=sys.stderr); time.sleep(5 * (attempt + 1))
        else:
            print(name, "FAILED", file=sys.stderr); continue
        time.sleep(0.5)
    im = Image.open(full).convert("RGB"); w, h = im.size
    im.crop((0, 0, w, int(h * 0.54))).save(os.path.join(dirs["half"], name + "a.jpg"), quality=88)
    im.crop((0, int(h * 0.46), w, h)).save(os.path.join(dirs["half"], name + "b.jpg"), quality=88)
    th = os.path.join(dirs["th"], name + "-t.webp")
    if not os.path.exists(th):
        im.resize((360, round(h * 360 / w))).save(th, quality=72)
    print(name, w, h)
