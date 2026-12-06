# Transcribing a manuscript leaf by leaf

Paths below are relative to the repository root; `<slug>` is the account's folder name. Read `work/<slug>/brief.md` first: it says what the manuscript is, its language and hand, the kinds of page it has, and anything particular to it.

## Images

Each leaf NNNN (four digits, counted from 0000) has two overlapping half-page images:

- `work/<slug>/half/NNNNa.jpg` (top 54%)
- `work/<slug>/half/NNNNb.jpg` (bottom 54%)

The halves overlap by a few lines; do not transcribe the overlapping lines twice. Open both with the Read tool. You must read every image yourself and transcribe what is written. Never guess, summarise, paraphrase or fill in from expectation. Do not delegate to other agents. If a word cannot be read, write `[illegible]`; if a reading is doubtful write the word followed by `[?]`. Work one leaf at a time: read both halves, write that leaf's file, then move to the next. Do not batch several leaves from memory.

## Transcription rules (diplomatic)

- Keep spelling, capitals and punctuation as written. Bring superscript letters down to the line. Keep `&`. Do not correct or modernise.
- Expand every abbreviation, putting the letters you supply in square brackets inside the word and keeping the letters and any point or colon the scribe wrote: `q[ue]`, `S[ua]. Ex[celenci]a.`, `voorn[oemde]:`, `Cap[tain]`, `Sep[tember]`. A sign with no letter of its own (tilde, stroke, loop) is replaced by the bracketed letters. Follow the scribe's own spelling of the word where it is written in full elsewhere. Do not expand `&` or numerals. If the expansion is uncertain, leave the abbreviation as written and add `[?]`. See `docs/EDITORIAL.md`.
- Keep the manuscript's line breaks inside an entry as `\n` in the JSON string. A word broken across lines stays broken as written.
- Struck-through text: `~~text~~`. Text inserted above the line: `^text^`. Underlined: `_text_`.
- Editorial additions only in square brackets: `[illegible]`, `[?]`, `[blot]`, `[torn]`, `[sketch of ...]`.
- Place names, personal names, ship names and native words: copy letter by letter exactly as spelled. These matter most. If unsure of a letter, mark `[?]`.
- Numbers, latitudes and longitudes: copy exactly as written (e.g. `Lat Obs 27.48 N`, `Long 151.20 W`).

## What to record for each kind of page

Sea-log pages have ruled columns (H, K, F, Courses, Winds) and a wide remarks column, usually two or three days to a page. Do NOT transcribe the hourly H / K / F (hour, knots, fathoms) number columns. Do record the Courses and Winds columns for each day as short lists in order from top to bottom, and anything written sideways or in the margin (e.g. `Trades`, `137 M`). Transcribe the remarks in full, including "days out" notes and the latitude/longitude lines.

Journal pages (on the coast, in port) have a left margin with place name, month and day numbers, and prose entries. One entry per day. The margin place name goes in `place_ms` and applies to following entries until a new one is written (carry it forward within your leaf; if a leaf opens without one, leave `place_ms` empty).

Other pages (title pages, covers, labels, lists, accounts, tables, poems, notes): transcribe everything as a single entry or several, keeping layout with `\n`; for tables use ` | ` between columns.

Blank pages: `"kind": "blank"`, empty entries.

## Output: one JSON file per leaf

Write `work/<slug>/tx/NNNN.json` (valid JSON, UTF-8):

```json
{
  "leaf": 12,
  "kind": "sea-log",
  "running_head": "the running head, if any",
  "entries": [
    {
      "continued": false,
      "date_ms": "Tuesday Sept 4th 1821",
      "date_iso": "1821-09-04",
      "place_ms": "",
      "courses": ["S by W", "S", "South", "S by W"],
      "winds": ["E by S", "N N E", "N E Trades"],
      "margin": "137 M",
      "text": "Begins Gentle breezes all sail out\nMiddle part pleasant at 8 A M took in the Lower\nS. S.\nEnds Pleasant\nthis day the Cook lost my Silver spoon overboard ^very carelessly^ cost 20/\n20 ds from Boston",
      "lat_ms": "Lat Obs 27.48 N",
      "lon_ms": "",
      "lat": 27.8,
      "lon": null
    }
  ],
  "uncertain": "notes on doubtful readings, damage, anything odd on the page",
  "summary": "one or two plain sentences on what the page says: where the ship is, what happens, people and ships named"
}
```

- `translation` (only for manuscripts not in English, when the brief asks for it): a plain modern English translation of the entry's `text`, complete and close, in paragraphs separated by a blank line (no manuscript line breaks). Keep names as the manuscript spells them; put the modern form in square brackets at first mention on a leaf if it is certain. Mark doubt with `[?]`. Do not summarise or omit.
- `kind`: one of `sea-log`, `journal`, `title`, `cover`, `list`, `accounts`, `vocabulary`, `verse`, `notes`, `blank`, `other`.
- `continued`: true when the entry carries on from the previous leaf (text at the top of a page before the first date).
- `date_iso`: your reading of the date as YYYY-MM-DD, using the running head / nearby entries for the year and month; null if not datable. `date_ms` is the date exactly as written (may be just `13` or `14th`).
- `lat`, `lon`: decimal degrees as numbers (south and west negative), converted from degrees.minutes as written (27.48 N = 27 + 48/60 = 27.8). Use the observed value where both observed and dead-reckoning values are given. null if none on the page for that day.
- `courses`, `winds`, `margin`: omit or leave empty on journal pages that have no such columns.
- The lat/long lines should ALSO remain in `text` where they are written.

When all your leaves are written, reply with a short report: the leaf range, one line per leaf (kind, dates covered, anything notable), and how legible the pages were. Do not paste the transcriptions into your reply.
