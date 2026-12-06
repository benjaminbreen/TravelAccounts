# Unprinted Voyages

Editions of manuscript travel accounts that have not been printed. Each text is transcribed in full, shown beside its page images, annotated and mapped. The site name is provisional.

## Texts

**The Rob Roy journal, 1821–1825.** William Bryant's journal aboard the brig Rob Roy, the ship Mentor and the brig Lascar: Boston to Hawaiʻi by Cape Horn, three seasons in the sea otter trade on the Northwest Coast, then home by Agrihan, Canton, the Sunda Strait and Rio de Janeiro. Nantucket Historical Association, MS220 Log 212; images at [archive.org/details/ms220log212](https://archive.org/details/ms220log212).

- 242 leaves, about 67,000 words, transcribed diplomatically with facing page images
- an introduction on the manuscript, its keeper, the voyage and the trade, with a list of what was and was not checked
- 480 notes on people, vessels, places, peoples, native words and trade goods
- a voyage map drawn from 338 dated positions, and a map of the Northwest Coast with an itinerary of 87 anchorages
- the three word lists on leaves 68–72 (Haida trade language, Tlingit, Nahwitti), edited in full at [Wordes of Their Language](https://wordsoftheirlanguage.vercel.app/t/robroy_haida)

No earlier transcription or edition of the journal was found.

## Status of the text

The transcription was read from the page images by Claude, an AI model made by Anthropic, under the editor's direction. No person has yet collated it against the manuscript.

Every leaf was read once. Thirty-four leaves (11,744 words) were read a second time independently, the two readings were compared word by word, and each difference was settled against the image. By that test the first reading was wrong in 212 words, an accuracy of 98.2 per cent. The 34 sampled leaves are corrected; the others are not. Names of places and people are the words most often misread.

Of the 480 notes, 216 rest on a source that was opened. The rest are marked on the site as not checked or not identified. Several Northwest Coast harbours are placed only approximately.

## Build

    npm install
    npm run dev      # local preview
    npm run build    # static site in dist/

The site is built with Astro to static files and is set up for Vercel (`vercel.json`). The site name and credit are in `src/config.ts`; the site address is in `astro.config.mjs`.

## Layout

    texts/<slug>/            data the site reads, one folder per account
      meta.json              title, keeper, repository, sections (leaf ranges), image source
      introduction.md        the introduction; [^n] footnotes
      leaves.json            built: every leaf, entries as HTML with linked names
      entities.json          built: the notes, with the leaves where each name occurs
      route.json             built: dated positions, stops, coast itinerary
      maps.json              the maps to draw and their captions
      vocabulary.json        word lists, if the account has any
      entities.src.json      the notes as written (source for entities.json)
      route.src.json         stops, longitude anchors, days to leave out (source for route.json)
    public/scans/<slug>/     page images, NNNN.webp (1400 px) and NNNN-t.webp (360 px)
    work/<slug>/             working files: transcriptions, second readings, adjudications,
                             notes, research notes. Large source images are not committed.
    scripts/                 build scripts for the data
    src/                     the Astro site; pages under src/pages/[slug]/ serve every account

Maps are drawn at build time as SVG (`src/lib/maps.ts`) from `route.json` and Natural Earth coastlines.

## How the Rob Roy text was made

1. Page images from the Internet Archive, cut into overlapping half pages (`scripts/halves.py`).
2. Each leaf transcribed to `work/robroy/tx/NNNN.json`, following `work/robroy/TRANSCRIBE.md`.
3. Thirty-four leaves read a second time (`tx2/`), compared (`scripts/compare_readings.py`), and every difference settled against the image (`adjudicated/`, rules in `ADJUDICATE.md`).
4. Names indexed from the text (`mentions/`, `MENTIONS.md`) and notes written (`notes/`, `ANNOTATE.md`).
5. `python3 scripts/merge_notes.py`, then `python3 scripts/build_robroy.py`, write the files in `texts/robroy/`.

`work/robroy/research.md` records what was found about earlier use of the journal and about its keeper, and what could not be checked.

## Adding a text

1. Choose a slug. Make `texts/<slug>/meta.json` on the pattern of `texts/robroy/meta.json`. Sections are leaf ranges; `source.pageUrl` takes `{leaf}`.
2. Put page images in `public/scans/<slug>/` as `NNNN.webp` and `NNNN-t.webp`.
3. Produce `leaves.json`, `entities.json` and `route.json` in the same shape as the Rob Roy files. `scripts/build_robroy.py` can be copied with its `SLUG` changed if the transcription is kept in the same per-leaf JSON format.
4. Write `introduction.md` and `maps.json`. An account with no `vocabulary.json` or no dated positions gets no vocabulary or map page.
5. `npm run build`. The home page lists every folder in `texts/` that has a `meta.json`.

## Credits and rights

Made by Benjamin Breen. Page images of the Rob Roy journal are from the Nantucket Historical Association's digitisation, published on the Internet Archive with a public domain mark.
