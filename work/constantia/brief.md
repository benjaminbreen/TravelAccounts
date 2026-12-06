# Brief: the wreck of the Constantia

Nationaal Archief, The Hague, VOC archive 1.04.02, inv. 2559, fol. 1422–1457 (scans 0845–0914 of the inventory). 70 page images, numbered here 0000–0069 (image 0000 is fol. 1422 recto). Dutch, clerks' copies made at Colombo in early 1742 in neat eighteenth-century secretary-italic hands; the folio number is written in the top right corner of each recto. Faint show-through from the other side of the leaf is visible on many pages: do not transcribe it.

Contents, as far as known before reading:

- 0000–0015: "Waar en Waaragtig Relaas van 't Jagt Constantia gedestineert van Batavia over Malacca naar Pegu en in de bogt van Pegu voor Martivaan verongelukt": a dated relation beginning 9 June 1741 at Batavia.
- 0016–0062: "Journaal off Dag Register der voornaamste voorvallen sedert 't verongelucken van 't Jagt Constantia": a day-by-day journal from September 1741 of the 23 survivors, who include two ambassadors of the King of Kandy (Candia) bound for Pegu, at Syriam (Siriam) and Pegu, and their passage out by Madras.
- 0063–0069: copies of accounts (expenses in ticals, presents given by the Kandyan envoy to the ruler of Pegu), a roll of the men saved, and a translated attestation.

The dates run from June 1741 to early 1742. Some pages may be blank.

## How to transcribe this manuscript

- The pages have a left margin holding the date ("Den 9: Junij 1741", "Den 19: do", "Maandag den 11: September") and the text to its right. Make one entry per dated paragraph: the marginal or heading date goes in `date_ms`, your reading of it in `date_iso` ("do" / "dito" repeats the month above; take the year from the nearest stated year). Text that runs on from the previous page before the first new date is an entry with `"continued": true`. Undated paragraphs are their own entries only where the writer clearly starts a new section (a heading, a signature block); otherwise keep them with the dated entry they belong to.
- `kind`: `journal` for narrative and journal pages, `title` for a page that is only a title, `accounts` for accounts, `list` for the roll of men, `blank` for blank pages, `other` for attestations and letters. No `courses`, `winds`, `lat`, `lon` unless a position is actually written; if a latitude is written, keep it in the text and also give `lat_ms`.
- `running_head`: the folio number if one is written on the page, otherwise empty.
- `place_ms`: leave empty unless a place name is written in the margin.
- Diplomatic transcription: keep spelling, capitals, punctuation and abbreviations exactly as written, with superscript letters brought down to the line (E:, Comp:, d'heer, voorn:, ambass:). Do not expand, modernise or correct. Keep the manuscript's line breaks as `\n`. Words divided at a line end are marked in this hand with a double comma or `=`; write them as `"` at the end of the line and, if written, at the start of the next (e.g. `ge"\n"sand`), as they appear. Catchwords at the foot of a page: put on their own last line as `[catchword] word`.
- The writing has long s, and u is written with a stroke over it (ú, ŭ): write plain `s` and plain `u`. Write `ij` or `y` as the page has it (dotted = `ij`, undotted = `y`).
- Personal names, ship names, place names, titles and words from Burmese, Mon, Sinhala, Malay, Portuguese or other languages: letter by letter, with `[?]` after any doubtful letter. These matter most.
- Numbers, sums of money and weights: exactly as written. In accounts use ` | ` between columns.
- `translation`: REQUIRED for every entry with text. A complete, close, plain modern English translation, in paragraphs separated by a blank line (no manuscript line breaks). Expand abbreviations silently in translating. Keep proper names as the manuscript spells them. Mark doubt with `[?]`; supply an obvious missing word in square brackets. No commentary inside the translation. Translate VOC terms plainly (gezaghebber = commander; stuurman = mate; opperhoofd = chief; sjahbandar keep as written).
- `summary`: one or two sentences in English on what the page says.
- `uncertain`: doubtful readings and anything odd about the page. Do not state guesses about history here.

## Seed keys (for indexing)

Ships: constantia. Places: batavia, malacca, pegu, syriam, martaban, madras, colombo, kandy. People: van-schaik (Cornelis van Schaik, commander).

## For adjudicators

- Final strokes: this hand often ends a word with a flourish that stands for a final `e` or `en` (d' / de, wild / wilde, soud / soude, kond / konde, meed / meede, waare / waaren). The edition writes the letters out (`de`, `wilde`, `soude`). Where two readings differ only in whether that stroke was written out, the verdict is `equivalent`; make sure `tx/` has the written-out form. If no stroke is there at all, the shorter form stands and the verdict goes to the reader who has it.
- Line ends lost in the gutter on left-hand pages: the edition gives the letters that can be supplied with confidence in square brackets directly after the visible letters (`gekom[en]`), and `[cut]` where they cannot be supplied. Replace `[gutter]`, `[cut off]` and similar marks in `tx/` with this form. A difference that is only one reader supplying such letters and the other not is `equivalent`.
- Column bars (`|`) and the line-division mark (`„` or `"`) are conventions: `equivalent`; do not change `tx/` for them.
- `soude` / `sonde`, `hij` / `sij`, `niet` / `met`, `dog` / `Edog`: real differences; decide from the letters.
- The English ship's name (leaves 14, 56, 64 and the roll at the end) has been read several ways ("brax bourn berrij", "braq boiren bervij", "brax Couron berrij"). Make a large crop of each occurrence in your range and give your letter-by-letter reading in your reply.
