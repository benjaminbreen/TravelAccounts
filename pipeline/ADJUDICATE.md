# Adjudicating two readings of the same leaves

Two readers transcribed the same manuscript leaves independently. `work/<slug>/compare.json` lists, per leaf, every point where they differ: `first` (reading in tx/NNNN.json), `second` (reading in tx2/NNNN.json), with `before` / `after` context words from the first reading. An empty string means that reader has no word there.

For each of your leaves:

1. Open the page images yourself: `work/<slug>/half/NNNNa.jpg` (top) and `NNNNb.jpg` (bottom). For small or faint writing, make an enlarged crop from the full page `work/<slug>/img/NNNN.jpg` (e.g. with Python PIL, save crops under a scratch folder) and read that.
2. For every diff, find the place on the page and decide what the manuscript says. Judge from the image only, letter by letter; do not prefer either reader in advance and do not decide by what makes better sense.
3. Write `work/<slug>/adjudicated/NNNN.json`: an array, one record per diff in the same order:
   `{"first": "...", "second": "...", "correct": "what the manuscript has", "verdict": "first" | "second" | "neither" | "equivalent" | "unreadable", "note": "optional"}`
   - `first` / `second`: that reading is right (the other wrong).
   - `neither`: both wrong; give the right reading in `correct`.
   - `equivalent`: the difference is only a convention, not a misreading: superscript letters written inline or not (Lat / Latd, Capt / Capn), `&` vs `and` only if the sign is ambiguous, a table column bar, word division, or a difference caused by one reader including struck-out or marginal text the other put elsewhere. Say which in `note`.
   - `unreadable`: the image does not allow a decision.
4. Then correct the first reading: edit `work/<slug>/tx/NNNN.json` so that its `text` has the correct reading wherever the verdict is `second` or `neither` (keep everything else, keep valid JSON, keep the transcription conventions in `pipeline/TRANSCRIBE.md`). Where the verdict is `unreadable`, mark the word with `[?]`. If the second reading has lat/lon numbers, dates or place_ms that differ and the image shows the first is wrong, fix those fields too.

Reply with counts per leaf of each verdict, and nothing else long.

## Differences of accent and word division

`compare.json` marks a difference `"minor": true` when the two readings are the same letters and differ only in accents, tildes or where words are divided. In a hand that runs words together and scatters its accents these are many. Unless your brief says otherwise, do not adjudicate them one by one: leave the first reading as it stands and write no record for them, EXCEPT where the word is a proper name or a word in a non-European language, which you settle like any other difference. Your `adjudicated/NNNN.json` then has one record per non-minor difference (and per minor difference in a name), in order.

## Translations

If the leaf carries a `translation` and a corrected reading changes the sense, correct the translation of that entry too.
