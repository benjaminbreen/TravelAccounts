# From manuscript to edition

The steps for adding an account. `<slug>` is its folder name. Scripts run from the repository root. The reading steps are done by AI agents following the instruction files in `pipeline/`; each agent is given a range of leaves and the path of the instruction file.

## 0. Check that it is unprinted

Before anything else, search for an existing edition, transcription or translation, and for scholars who have quoted the manuscript. Record what was searched, what was found and what could not be checked in `work/<slug>/research.md`. If a full edition exists, stop and note it in `candidates/register.json`.

## 1. Set up

1. `texts/<slug>/meta.json`, on the pattern of `texts/robroy/meta.json`. Required: `slug`, `title`, `short`, `keeper`, `dates`, `years`, `repository`, `shelfmark`, `language`, `kind`, `regions`, `summary`, `cover`, `leaves`, `reading`, `source` (`name`, `url`, `pageUrl`, `image`, `rights`), `sections`, `facts`. Set `"translated": true` for a text that will carry an English translation.
2. `work/<slug>/brief.md`: what the manuscript is, language and hand, kinds of page, whether to translate, seed ids, working identifications.
3. `python3 scripts/fetch.py <slug>` downloads the pages, cuts the half-page images and writes the thumbnails.

## 2. First reading

Agents, about eight leaves each, follow `pipeline/TRANSCRIBE.md` and write `work/<slug>/tx/NNNN.json`. For a text not in English they also write the `translation` of each entry.

## 3. Second reading and adjudication

1. Choose the leaves to read twice: every leaf for the status "read twice", or a spread sample of at least one leaf in eight for "sampled". Agents who have not seen the first reading write `work/<slug>/tx2/NNNN.json`.
2. `python3 scripts/compare_readings.py <slug>` writes `work/<slug>/compare.json` and prints the rate of agreement.
   Run it once, before adjudication. Adjudication corrects `tx/`, so a later run would overwrite `compare.json` with a comparison against the corrected text.
3. Agents follow `pipeline/ADJUDICATE.md`: they settle each difference against the image, write `work/<slug>/adjudicated/NNNN.json` and correct `tx/`.
4. `python3 scripts/accuracy.py <slug>` prints the first-reading accuracy: words wrong in the first reading (verdicts "second" and "neither") over words examined. Put the figure in the introduction and in `meta.json` (`accuracy`).

## 4. Names and notes

1. Agents follow `pipeline/MENTIONS.md` over ranges of about thirty leaves and write `work/<slug>/mentions/`. Merge the files into `work/<slug>/mentions_merged.json` by `type` and `key`.
2. Agents follow `pipeline/ANNOTATE.md`, one per type of entity, and write `work/<slug>/notes/*.json`. Ids of things that occur in other accounts must match `docs/authority.md`.
3. For a voyage with stays in port, an agent lists the anchorages in `work/<slug>/itinerary.json` (`d`, `to`, `stop`, `leaf`, `vessel`, `text`).
4. `python3 scripts/merge_notes.py <slug>`.

## 5. Build and write

1. `texts/<slug>/route.src.json` (optional): `extra` port points, `anchors` for longitudes, `drop` for bad fixes, world `stops`. `texts/<slug>/maps.json`: the maps to draw.
2. `python3 scripts/build.py <slug>` writes `leaves.json`, `entities.json`, `route.json`.
3. `texts/<slug>/introduction.md`: manuscript and custody, author, the journey, context, the text and its accuracy, sources and what was checked.
4. `npm run build`, look at the pages, commit.

## Reading status

`meta.json` `reading` is one of:

- `once`: every leaf read once from the images.
- `sampled`: read once; a sample read twice and corrected, with a measured accuracy.
- `twice`: every leaf read twice and the differences settled.
- `collated`: checked against the manuscript or its images by a person.

The site shows this on the home page, the account page and each leaf. A leaf with a file in `adjudicated/` is shown as read twice.

## Colour

Each account has its own accent colour: `color` (light theme) and `colorDark` (dark theme) in `meta.json`. It colours the account's line on the home map and the links and marks on its own pages. Choose a hue well apart from those in use (blue, cinnabar, ochre and plum so far) and dark enough to read as text on the page background. An account without one uses the site's default.
