# Expanding abbreviations and adding modern names

A pass over leaves that are already transcribed, to bring them into line with `docs/EDITORIAL.md` rules 3 and 4. It is done from the transcription; do not re-read the images and do not change any reading.

For each leaf `work/<slug>/tx/NNNN.json` in your range, edit only these fields of each entry: `text`, `margin`, `place_ms`, `date_ms` (abbreviations) and `translation` (modern names).

## Abbreviations (`text`, `margin`, `place_ms`, `date_ms`)

- Expand every abbreviation by inserting the missing letters in square brackets inside the word. Keep every letter, point, colon and apostrophe the transcription has, in the same order: `S. Exa.` becomes `S[ua]. Ex[celenci]a.`, `pa.` becomes `p[ar]a.`, `mto.` becomes `m[ui]to.`, `Cide.` becomes `Cid[ad]e.`, `voorn:` becomes `voorn[oemde]:`, `Comp:` becomes `Comp[agnie]:`, `d'heer` stays (an elision, not an abbreviation), `E:` becomes `E[dele]:`.
- The only characters you may remove are abbreviation signs that are not letters: the tilde of `q̃` (write `q[ue]`), and a tilde standing for an omitted m or n (`hũa` stays as written: there the tilde is part of the spelling; expand only where a word is actually shortened).
- Use the spelling the same scribe uses when writing the word in full elsewhere in the text; otherwise a plain spelling of the period. Make the expansion agree in number and gender with the context.
- Leave `&`, `&a.`, `&c` and numerals as they are. Do not expand inside editorial brackets or touch `[?]`, `[torn]`, `[hole]`, `[cut]`, `[illegible]`, `[catchword]` and letters already supplied in brackets.
- Names: expand titles and common first-name abbreviations (`Fr.` → `Fr[ei].`, `P:r` → `P[iete]r`, `C:s` → `C[orneli]s`) only where the expansion is certain from the text itself; otherwise leave them.
- If you are not sure what an abbreviation stands for, leave it exactly as it is.
- Do not change line breaks, spacing, capitals, accents or anything else.

## Modern names (`translation`)

- At the first mention on each leaf of a place or person whose identification is secure, put the modern form in square brackets after the manuscript's spelling: `Cháu xèu fũ [Shaozhou]`. Take identifications from `texts/<slug>/entities.src.json`; a record marked `approx` or whose note says the identification is doubtful or not made gets no bracket. Use a short form of the modern name (the town, not the province and characters).
- Later mentions on the same leaf get no bracket. Remove brackets already present on later mentions, and correct any existing bracket that disagrees with the notes.
- Do not otherwise change the translation.

Keep every file valid JSON. When done, reply with the number of expansions per leaf and a list of abbreviations you left unexpanded because you were unsure.
