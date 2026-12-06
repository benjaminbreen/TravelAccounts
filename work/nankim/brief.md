# Brief: the Bishop of Nanking's journey

Biblioteca Nacional de Portugal, MSS. 258, n. 31 (https://purl.pt/37718). 34 page images, numbered here 0000–0033 (image 0000 is the first page of text; the manuscript's own page numbers are in the top corner). Portuguese, one cursive hand of the mid eighteenth century, heavily abbreviated. Some later leaves are torn or holed, with loss of text; image 0021 or thereabouts is a fragment. Some images may be blank versos.

"Breve Noticia da jornada que fes o Exmo Sr Bispo de Nankim desde a Cidade de Macáo atté o seu Bispado": a narrative, by an unnamed religious in his party, of the journey of D. Fr. Francisco de Santa Rosa de Viterbo, Franciscan, bishop of Nanking, from Macau by Canton and the rivers into his diocese, in disguise, while Christianity was proscribed in China. He reached Macau on 15 September 1744 and left in October 1745; the journey ended at Changshu on 19 December 1745. (The catalogue's "after 1742" is too early: the text makes 31 October a Sunday, which fits 1745, and the bishop was consecrated only in February 1743.)

## How to transcribe this manuscript

- It is continuous prose, not a log. Make one entry per paragraph of the manuscript (a new entry wherever the writer indents or starts a new paragraph; text running on from the previous page before the first new paragraph is an entry with `"continued": true`). `kind` is `journal` for text pages, `title` only if a page is nothing but a title, `blank` for blank pages.
- `date_ms` / `date_iso`: only if the paragraph itself gives a date (e.g. "aos 12 de Novembro"); the year of the journey is 1745. No `courses`, `winds`, `lat`, `lon`.
- `place_ms`: leave empty unless a place name is written in the margin.
- Diplomatic transcription: keep the spelling, capitals, accents, punctuation and ABBREVIATIONS exactly as written, with superscript letters brought down to the line (S. Exa, q̃ or q', pa, mto, Cide, grde, V. Rma). Write the abbreviation sign for "que" as `q̃`. Do not expand, modernise or correct. Keep the manuscript's word division as far as it is clear (the writer often runs words together: "aquestaõ", "selivrou"; keep them as written). Keep line breaks as `\n`. A word broken across lines stays broken, with the hyphen if written.
- Chinese place names, personal names and romanised Chinese words: letter by letter, with `[?]` on any doubtful letter. These matter most.
- Loss of text from tears or holes: `[torn]` or `[hole]` at the place, with what remains of the word. Do not supply lost words in the transcription.
- `translation`: REQUIRED for every entry. A complete, close, plain modern English translation of the paragraph (expand the abbreviations silently in translating; "S. Exa" is "His Excellency"). Keep proper names as the manuscript spells them. Where text is lost write `[lost]`; where you supply an obvious word across a gap put it in square brackets. Mark doubt with `[?]`. No commentary inside the translation.
- `summary`: one or two sentences in English on what the page says.

## Seed keys (for indexing)

People: bispo (the bishop, Francisco de Santa Rosa de Viterbo). Places: macau, canton, nanking.
