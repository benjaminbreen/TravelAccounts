# Brief: Henry W. Fitch's journal aboard the USS Narragansett

New Bedford Whaling Museum (Old Dartmouth Historical Society), ODHS 472; Internet Archive
`narragansettscre00narr`; 192 images (leaves 0000-0191). English, one hand, brown ink, clear. No translation.

Kept from 14 November 1859 to 11 August 1861 by Henry W. Fitch of Fairhaven, Massachusetts (born 1833
according to the catalogue), an assistant engineer in the screw sloop Narragansett on her first cruise:
Boston, Norfolk, Rio de Janeiro, Santa Catarina, the Straits of Magellan (Borja Bay; canoe people met in
July 1860), Valparaiso, Callao, Pisco, Guayaquil, Panama, Acapulco, with the Pacific Squadron. These facts
are from the catalogue entry and one page read (image 57) and are to be checked against the text.

Kinds of page: prose journal with a running head naming the place and the month in the left margin. Covers
and blank leaves at each end. Record the running head in `running_head` and the margin month and day in
`date_ms`. There are no ruled log columns on the page seen.

Names of people met ashore, place names and any words of other languages: copy letter by letter and do not
correct to the modern spelling. The writer spells Patagonia "Pantagonia"; keep his spellings.

Reading plan: first reading (`tx/`) and an independent second reading (`tx2/`) by two different smaller
models, compared by `scripts/compare_readings.py`; differences settled against the image by a stronger
reader. The introduction must say which model made each reading.

## Readings made (8 Dec 2026)

First reading `tx/`: Claude Haiku 5.5, 16 agents of 12 leaves. Second reading `tx2/`: Claude Sonnet 5.5, 16 agents
of 12 leaves, without sight of the first. `compare.json` was written with the method of
`scripts/compare_readings.py`, except that letters supplied in square brackets inside a word were dropped
before comparing (Cap[tain] counts as Cap), because the readers did not expand abbreviations alike. Do not
rerun `scripts/compare_readings.py` for this account: it would overwrite `compare.json`.

For adjudicators: differences in bracketed expansions are not listed and need no record. Leave the expansions
in `tx/` as they are. Many leaves of the scan are tight at the right edge, and a few line-end letters are missing
from the image; mark such a word `[clipped]` and give the verdict `unreadable` if the letters at issue are not
in the image.

## After adjudication (8 Dec 2026)

Adjudicator: Claude Opus, 16 agents of 12 leaves, each difference settled from the image. 880 records: second
reading right 523, first right 143, neither 75, equivalent 103, unreadable 36. `scripts/accuracy.py` gives the
first reading wrong in 696 of 48,344 words (98.56 per cent).

Known limit. Both readers tend to write the standard spelling where Fitch has his own (langauge, fastend,
Govenor, asend, Yankes) and to write -ing where he writes -ig. Where both did so there was no difference to
adjudicate. On the ten lines of leaf 0055 checked by the editor's own reading, three such words stood
uncorrected after adjudication. The text is therefore sound for sense, names and figures where the readings
were compared, and is not yet a diplomatic text in spelling. A further pass by a stronger reader over every
leaf would be needed for that.

Rule adopted: his -ig for -ing is written -i[n]g. Applied so far only on leaves 0055, 0114, 0115 and 0146.

Still to revise: `summary` and `uncertain` fields on some leaves describe readings since corrected (noted for
0144-0155). Leaf 0146: the dance is read "Hama[?] Quake" (the zamacueca); the first capital is doubtful. The
nickname for the French is read "Johnny Frapau" on 0100 and "Johnny Crapaus" on 0167 by different
adjudicators and has not been reconciled.

Word-list search (for Wordes of Their Language): none. On 17 July 1860 at St Nicholas Bay in the Straits
(leaves 0055-0057) Fitch writes that "no interpreter was in either party, and we had no one who undstood the
langauge", and records no words. Other non-English words in the journal are Spanish, French and Latin terms
in English prose (Cheche, Cholos, fandangoes, senoritas, Callaboose).
