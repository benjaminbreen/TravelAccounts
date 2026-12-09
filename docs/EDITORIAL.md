# Editorial policy

Adopted 6 December 2026. The rules below apply to every account on the site. The last section records where an account does not yet follow them.

## 1. What the site publishes

- Manuscript accounts of journeys written between 1500 and 1900 for which no printed edition, transcription or translation of the full text has been found. Private journals and official papers that narrate a journey are both in scope.
- "Not found" is stated with its limits. Each introduction lists what was searched and what was not consulted.
- A machine transcription does not count as an edition. Its existence is stated.
- If an edition is found after an account is published, the account stays, and the edition is cited at the head of its introduction.
- A manuscript that is a copy or variant of a printed text is not published, even where its wording differs from the print. It is recorded in `candidates/register.json` with the printed text it belongs to.

## 2. Before any reading

- The edition check is finished and written up in `work/<slug>/research.md` before transcription begins.
- The check covers the holding library's record, the standard bibliographies for the field, full-text searches, and a comparison of the opening lines with any printed account of the same journey.
- Every statement in the research notes is labelled as opened, seen as a search extract only, or not opened.

## 3. The text

- The transcription is diplomatic. Spelling, capitals, punctuation and line breaks are kept. Nothing is modernised or corrected.
- Superscript letters are brought down to the line.
- Abbreviations are always expanded, with the letters supplied in square brackets inside the word: `q[ue]`, `S[ua]. Ex[celenci]a.`, `p[ar]a.`, `voorn[oemde]:`, `Cap[tain]`, `d[e]`. The letters the scribe wrote, and any abbreviation point or colon, stay as written. An abbreviation sign with no letter of its own (a tilde, a stroke, a loop) is replaced by the bracketed letters. The expansion follows the spelling the scribe uses when writing the word in full; if the scribe never does, a plain spelling of the period.
- `&` and numerals are not expanded. An abbreviation whose expansion is uncertain is left as written and followed by `[?]`.
- Deletions and insertions: `~~struck out~~`, `^inserted^`, `_underlined_`.
- Editorial marks, always in square brackets:
  - `[?]` after a doubtful letter or word
  - `[illegible]` for writing that is present and cannot be read
  - `[torn]`, `[hole]`, `[blot]` for physical loss
  - `[cut]` for text lost at the edge of the image
  - letters in brackets directly after the visible letters, `gekom[en]`, for a loss that can be supplied with confidence
- No word is supplied from sense alone without brackets.
- Names of people, places and ships, and words in non-European languages, are copied letter by letter. Their spelling is never normalised in the text.
- Names in the notes are matched to the text as if bracketed letters were not there, so a note's forms are written without brackets.

## 4. Translation

- Every text not in English carries a complete English translation.
- It is close and plain. No commentary is added inside it.
- Proper names keep the manuscript's spelling. At the first mention on each page the modern form follows in square brackets where the identification is secure: `Cantão [Canton]`, `Siriam [Syriam]`. A name that is not identified, or whose identification is doubtful, gets no bracket; the note says what is known.
- Doubt is marked `[?]`, lost text `[lost]`, and a word supplied across a gap goes in square brackets.

## 5. Reading and status

- Every account shows one of four labels: read once, sampled, read twice, collated.
- "Read twice" means two independent readings, compared word by word, with every difference of substance settled against the image by a third reading.
- Differences of accent and word division alone are not adjudicated, except in names. A difference that is only one reader expanding an abbreviation and the other not is a difference of convention.
- The measured accuracy of the first reading is published for each account, with the number of words and differences.
- "Collated" is reserved for a check by a person against the manuscript or its images. No collation is planned, and no account has this label.
- The readings are made from page images by Claude Fable 5.2, an AI model made by Anthropic, under the editor's direction. The About page and each account say so.

## 6. Notes

- Notes identify people, places, vessels, peoples, words and goods, in one to three factual sentences.
- A note is marked as checked only when it rests on a source that was opened. Other notes are shown as not checked.
- An unidentified name gets a note saying so. No coordinates are guessed for it.
- Places and people that occur in more than one account share an identifier (`docs/authority.md`), so the general index joins them.

## 7. Maps

- A place is put at the modern town identified with the name. Positions are approximate.
- An estimated position is drawn as a hollow circle, and the note says what the estimate rests on. A place that is not identified is not drawn.
- A route known only by its halts is drawn as a dashed line joining them, and the caption says that it does not trace the road or course.

## 8. Introductions

- Order: the manuscript; the date or the writer where either is in question; the journey; context; earlier use of the text; the text and its accuracy; the notes and maps; sources and what was checked.
- Every claim from a source is footnoted. A source known only through another is cited as not seen.
- Inferences are labelled as inferences.
- Where the manuscript contradicts the literature, the introduction says so and says what has not been read.
- Plain language. No hedging boilerplate and no rhetorical questions.

## 9. Images and rights

- Page images are loaded from the holding library. Only thumbnails are kept in the repository.
- Each account names the library, the shelfmark and the rights statement, and links to the library's own page for each image.
- Transcriptions, translations, notes, introductions and maps are released under CC BY-NC 4.0.

## 10. Corrections

- Corrections are made in place. The record of changes is the history of the repository; the site keeps no separate change log.

## Where the accounts stand

- **Rob Roy journal.** Read once, with 34 leaves read twice. Abbreviations are not yet expanded (rule 3). This is best done together with a second reading of the remaining leaves.
- **The Bishop of Nanking's journey.** Read twice. Abbreviations expanded and modern names added to the translation in December 2026, from the transcription without a further look at the images.
- **The wreck of the Constantia.** Read twice. Abbreviations expanded and modern names added to the translation in December 2026, from the transcription without a further look at the images. The final strokes for -e and -en, which the adjudication wrote out without brackets, are not yet bracketed; that needs the images.
- **Galland's voyage to the Levant.** Read twice. Struck-out text and marginal notes were not part of the word-by-word comparison. The later hands are not told apart. Two dates (the sailing from Cerigo and the arrival at Constantinople) are estimates.
- **An engineer in the Narragansett.** Read twice, by Claude Haiku 5.5 and Claude Sonnet 5.5, with the differences settled by Claude Opus; the notes were drafted by Claude Sonnet 5.5. Both readers sometimes normalised the writer's spelling, and where both did the comparison did not catch it. Abbreviations are not uniformly expanded (rule 3). "Johnny Frapau" (image 100) and "Johnny Crapaus" (image 167) are not reconciled. Most notes on foreign warships, mail steamers and merchant vessels are not checked.
