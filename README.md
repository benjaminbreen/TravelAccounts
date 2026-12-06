# Unprinted Voyages

Editions of manuscript travel accounts that have not been printed: each text transcribed in full, shown beside its page images, annotated and mapped. The site name is provisional.

The first text is the journal of William Bryant aboard the brig Rob Roy, the ship Mentor and the brig Lascar, 1821–1825 (Nantucket Historical Association, MS220 Log 212).

## Build

    npm install
    npm run dev      # local preview
    npm run build    # static site in dist/

The site is Astro, built to static files. `vercel.json` is set up for Vercel; set `SITE_URL` there if the address changes. Site name and credit are in `src/config.ts`.

## Layout

    texts/<slug>/            data the site reads, one folder per account
      meta.json              title, keeper, repository, sections (leaf ranges), image source
      introduction.md        the introduction; [^n] footnotes
      leaves.json            built: every leaf, entries as HTML with linked names
      entities.json          built: people, vessels, places, peoples, words, goods, with mentions
      route.json             built: dated positions, stops, coast itinerary
      maps.json              the maps to draw (world track, detail map) and their captions
      vocabulary.json        word lists, if the account has any
      entities.src.json      the notes as written (source for entities.json)
      route.src.json         stops, longitude anchors, days to leave out (source for route.json)
    public/scans/<slug>/     page images, NNNN.webp (1400 px) and NNNN-t.webp (360 px)
    work/<slug>/             working files: transcriptions (tx/), second readings (tx2/),
                             adjudications, notes, research notes. Large images are not committed.
    scripts/                 build scripts for the data
    src/                     the Astro site; pages under src/pages/[slug]/ serve every account

Maps are drawn at build time as SVG (`src/lib/maps.ts`) from `route.json` and Natural Earth coastlines.

## How the Rob Roy text was made

1. Page images from the Internet Archive item `ms220log212`, cut into overlapping half pages (`scripts/halves.py`).
2. Each leaf transcribed from the images to `work/robroy/tx/NNNN.json`, following `work/robroy/TRANSCRIBE.md`.
3. Thirty-four leaves read a second time (`tx2/`), compared word by word (`scripts/compare_readings.py`), and every difference settled against the image (`adjudicated/`, rules in `ADJUDICATE.md`). First-reading accuracy on the sample: 98.2 per cent (212 errors in 11,744 words).
4. Names indexed from the text (`mentions/`, `MENTIONS.md`) and notes written (`notes/`, `ANNOTATE.md`).
5. `python3 scripts/merge_notes.py` then `python3 scripts/build_robroy.py` write the files in `texts/robroy/`.

`work/robroy/research.md` records what was found about earlier use of the journal and about its keeper, and what could not be checked.

## Adding a second text

1. Choose a slug. Make `texts/<slug>/meta.json` on the pattern of `texts/robroy/meta.json` (sections are leaf ranges; `source.pageUrl` takes `{leaf}`).
2. Put page images in `public/scans/<slug>/` as `NNNN.webp` and `NNNN-t.webp`.
3. Produce `leaves.json`, `entities.json` and `route.json` in the same shape as the Rob Roy files. `scripts/build_robroy.py` can be copied and its `SLUG` changed if the transcription is kept in the same per-leaf JSON format; the format is described in `work/robroy/TRANSCRIBE.md`.
4. Write `introduction.md` and `maps.json`. Leave out `vocabulary.json` and `route.json` if the account has no word list or no positions; the pages that need them are skipped.
5. `npm run build`. The home page lists every folder in `texts/` that has a `meta.json`.
