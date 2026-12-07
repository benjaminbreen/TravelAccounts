# Brief: Antoine Galland, Voyage fait en Levant, 1679–1680

Munich, Bayerische Staatsbibliothek, Cod.gall. 727 and 728. 521 page images, numbered here 0000–0520. Leaves 0000–0208 are the volume that opens with the title page and the first letter (paginated 1–198); leaves 0209–0520 are the volume that opens with the third letter (paginated from 1 again, to about 300). French. The images are black-and-white scans from microfilm.

Antoine Galland (1646–1715) left France in 1679 on his third journey to the Levant and wrote an account of it as letters to the abbé de La Chambre. The first letter is dated at Milo, 1 November 1679, the third at Constantinople, 1 November 1680. The route runs by Malta, Milo, Chio, Smyrna, Mytilene and the Dardanelles to Constantinople. He describes islands, towns, antiquities, inscriptions, coins, the Greek church, natural curiosities and Turkish customs. This is his own fair copy, which he then revised for print.

## Hands

- Galland's hand: a clear upright italic, about 20 lines and 110 words to a page, page number centred at the top.
- Galland's corrections: words struck through and replacements written above the line or in the margin. Some pages are heavily revised.
- Later hands (editors of the eighteenth and early nineteenth centuries) also struck out and added words, wrote notes in the margins, and on some pages marked whole passages for deletion with a vertical or diagonal line. Some leaves are slips or sheets in a different, smaller, later hand, replacing a passage that had become hard to read.
- At the foot of almost every page, centred, is a small flourish that looks like "mebn" or "meln" with a long stroke. It is the paraph of a later reader, the same on every page. Do not transcribe it and do not call it a catchword.
- Library stamps ("K. B. Hof- u. Staats-Bibliothek München"): do not transcribe.

## How to transcribe

- One entry per page, with `"continued": true` when the page runs on from the one before. Start a new entry within a page only at the heading of a new letter or at a signature block. `kind`: `journal` for the pages of text, `title`, `list` (tables of contents), `notes` (leaves wholly in a later hand), `blank`, `cover`, `other`.
- `running_head`: the page number written at the top, otherwise empty.
- `date_ms` and `date_iso`: only when a date is written on the page (the date line of a letter, or a date in the text that fixes the day of the events on that page). Otherwise empty and null. No `courses`, `winds`, `lat`, `lon`.
- `place_ms`: the place in a letter's date line, or a place written as a heading or marginal title. Otherwise empty.
- Diplomatic transcription under TRANSCRIBE.md. In particular:
  - Keep `u` and `v` as written: this hand writes `vne`, `vn`, `auec`, `auoit`, `suiuante`, `decouurir`. Do not change `vne` to `une` or `auec` to `avec`. Keep `i` for `j` as written (`ie`, `iour`, `iamais`, `desia`); write `I` or `J` for the capital according to its shape, and if you cannot tell, `I`.
  - Keep old spellings exactly: `nuict`, `huict`, `estoit`, `desseichés`, `sçauoir`, `aujourd'huy`. Do not correct a slip of the pen (`soint` stays `soint`); mention it in `uncertain`.
  - Accents and diaeresis only where written. Do not add a cedilla, accent or apostrophe that is not there.
  - Long s is written as plain `s`.
  - Strokes that fill out the end of a line (a dash after the last word) are not transcribed. A hyphen or `=` that divides a word at a line end is kept as written; if the word is divided with no mark, add none.
  - Abbreviations are expanded in brackets: `M[onsieu]r.`, `S[ain]t.`, `q[ue]`, `v[ost]re`, `n[ost]re`, `p[ou]r`. Leave `&` and numerals.
  - Greek, Latin, Turkish and Arabic words, inscriptions, and names of people, places and ships: letter by letter, in the script written (Greek in Greek letters), with `[?]` after any doubtful letter. Inscriptions keep their lines and capitals. Arabic-script words: transcribe if you can read them, otherwise `[word in Arabic script]`.
- Corrections. The text you give is everything on the page in Galland's hand, with the changes marked:
  - a struck word or passage: `~~text~~`; if it cannot be read under the strokes, `~~[illegible]~~`. Try to read struck text: it is the first state of the work.
  - words written above the line or in the margin to be inserted: `^text^` at the place they belong.
  - a passage marked for deletion by a long vertical or diagonal line through it, with the words themselves still clear: transcribe it normally and say in `uncertain` which lines are so marked.
  - corrections and insertions that are clearly in a later hand (different ink weight, smaller cursive, a different letter shape): mark them the same way and list them in `uncertain` as "later hand: ...". If you cannot tell whose a correction is, say nothing about the hand.
  - notes in the margin that are comments or instructions and not part of the text: put them in `margin`, in order, separated by `\n`, with "[later hand]" before any that are not Galland's.
- Catchwords: where a real catchword stands at the foot on the right (a word that the next page repeats), put it on its own last line as `[catchword] word`.
- `translation`: required for every entry with text. Close, plain, complete modern English in paragraphs. Translate the final state of the text: leave out struck words and include insertions. Keep proper names as the manuscript spells them (`Pline`, `Metelin`, `Chio`), with the modern form in square brackets at the first mention on the page where it is certain: `Metelin [Mytilene]`. Give Greek and Latin quotations in the original followed by an English version in square brackets. Mark doubt with `[?]`.
- `summary`: one or two plain sentences on what the page says. `uncertain`: doubtful readings, later hands, marked passages, anything odd. Do not put guesses about history there.

## Seed keys (for indexing)

People: galland, la-chambre, guilleragues. Places: malta, milos, chios, smyrna, mytilene, constantinople.

## For adjudicators

The two readings were made independently under the rules above. Most differences will be of four kinds. Settle each against the image.

- `u`/`v` and `i`/`j`: Galland writes `vne`, `vn`, `auec`, `auoit`, `ie`, `iour`. Where one reading has `une` or `avec` and the other `vne` or `auec`, look at the letter; in Galland's own hand the old form is nearly always right. The later hand spells with `v` inside words (`arrivée`, `suivis`, `pouvoir`), so in its insertions the modern form can be right.
- Line-end strokes: a long dash after the last word of a line is a filler and is left out. A short `-` or `=` joined to a divided word is kept. Do not count a filler as a difference of substance.
- The paraph at the foot of the page (looks like "mebn" or "meln") is never transcribed, and is not a catchword. It is sometimes repeated under a marginal addition. Real catchwords occur in the second volume (leaves 0209 onward); a word at the foot right counts as a catchword only if the next page begins with it. You may open the top half of the next leaf to check this and nothing else.
- Corrections. Where the readings disagree on whether a word is struck, on the reading of a struck word, or on where an insertion belongs, decide from the image. Keep the struck first state wherever it can be read; use `~~[illegible]~~` only when neither reading can be confirmed. An insertion goes where its caret or sign puts it; with no sign, directly after the struck words it replaces. A passage cancelled by long vertical or diagonal lines, with the words still clear, is transcribed without strike marks and described in `uncertain`.
- Whose hand: say "later hand" in `uncertain` only where the ink, size and letter forms clearly differ from Galland's. Where the readers disagree about the hand and the image does not settle it, describe the ink and say nothing of the hand.
- Names and foreign words are settled letter by letter, with `[?]` kept where the image does not decide. Forms the readers have reported, none of them to be normalised: `Karauokyri` / `Carauokyri` (the fifth letter may be n), `Benier` or `Besnier`, `Marotti` (or `Marossi`), `Iselysiens`, `Soruagi`, `Eglen`, `Foggia`, `Agnousès`, `Vandam`, `Ciurani`. Greek stays in Greek letters; ligatures are written out in ordinary letters.
- Page numbers are given as written, even where wrong (`182` for 282, `288`–`292` for 188–192).
- Dates: `date_ms` is what the page says. `date_iso` is set only where the day and month are written on the page in Galland's hand or follow directly from his text; the year may be supplied from the letter. A month written in the margin by a later hand is recorded in `margin` and does not by itself fix `date_iso`; leave `date_iso` null in that case and say so in `uncertain`. The chronology will be settled for the whole text afterwards.
- The first reading's `translation` and `summary` are kept. Change the translation only where an adjudicated reading changes the sense.
- Drop any stray empty keys (`margin_note`, `note`) from the output.
