# Adjudicating two readings of the Rob Roy journal

Two readers transcribed the same manuscript leaves independently. `/Users/benbreen/Code/TravelAccounts/work/robroy/compare.json` lists, per leaf, every point where they differ: `first` (reading in tx/NNNN.json), `second` (reading in tx2/NNNN.json), with `before` / `after` context words from the first reading. An empty string means that reader has no word there.

For each of your leaves:

1. Open the page images yourself: `/Users/benbreen/Code/TravelAccounts/work/robroy/half/NNNNa.jpg` (top) and `NNNNb.jpg` (bottom). For small or faint writing, make an enlarged crop from the full page `/Users/benbreen/Code/TravelAccounts/work/robroy/img/NNNN.jpg` (1754 x 2400 px; e.g. with Python PIL, save crops under /private/tmp/claude-504/s/778240900511/scratchpad/adj/) and read that.
2. For every diff, find the place on the page and decide what the manuscript says. Judge from the image only, letter by letter; do not prefer either reader in advance and do not decide by what makes better sense.
3. Write `/Users/benbreen/Code/TravelAccounts/work/robroy/adjudicated/NNNN.json`: an array, one record per diff in the same order:
   `{"first": "...", "second": "...", "correct": "what the manuscript has", "verdict": "first" | "second" | "neither" | "equivalent" | "unreadable", "note": "optional"}`
   - `first` / `second`: that reading is right (the other wrong).
   - `neither`: both wrong; give the right reading in `correct`.
   - `equivalent`: the difference is only a convention, not a misreading: superscript letters written inline or not (Lat / Latd, Capt / Capn), `&` vs `and` only if the sign is ambiguous, a table column bar, word division, or a difference caused by one reader including struck-out or marginal text the other put elsewhere. Say which in `note`.
   - `unreadable`: the image does not allow a decision.
4. Then correct the first reading: edit `/Users/benbreen/Code/TravelAccounts/work/robroy/tx/NNNN.json` so that its `text` has the correct reading wherever the verdict is `second` or `neither` (keep everything else, keep valid JSON, keep the transcription conventions in `/Users/benbreen/Code/TravelAccounts/work/robroy/TRANSCRIBE.md`). Where the verdict is `unreadable`, mark the word with `[?]`. If the second reading has lat/lon numbers, dates or place_ms that differ and the image shows the first is wrong, fix those fields too.

Reply with counts per leaf of each verdict, and nothing else long.
