# Writing the notes for an edition

Read `work/<slug>/brief.md` first for the context of the manuscript and the editor's working identifications.

`work/<slug>/mentions_merged.json` lists every named thing found in the transcription: `type`, `key`, `forms` (spellings in the text), `leaves`, `what` (what the journal says, from several indexers, with leaf numbers). The transcriptions are in `work/<slug>/tx/NNNN.json` — open them when you need the context. If `work/<slug>/research.md` exists, read it.

You are given one slice of that list (by type). For it, write `work/<slug>/notes/<slice>.json`: an array of entity records

```json
{ "id": "neacoot", "type": "person", "name": "Neacoot", "forms": ["Neacoot", "Necoot", "Nacoot"],
  "modern": "", "lat": null, "lon": null, "approx": false,
  "note": "Chief at Tongass, whom the writer calls head chief at Cocklanes. ...",
  "sources": ["Gibson, <i>Otter Skins, Boston Ships, and China Goods</i> (1992), p. 000"], "checked": false }
```

Rules

1. Consolidate. Merge records that are the same thing under different keys; drop records that are not names (generic "the Captain", "the Ship", "U S A", oceans in running heads, unnamed persons, descriptive phrases). Keep every real named person, vessel, place, people, quoted word and kind of trade good. If two things might be the same, keep one record and say so.
2. `name`: the heading for the index. For people and vessels use the usual modern spelling of the name if known (with a native-language form in brackets where known), otherwise the manuscript's commonest spelling. For places use the manuscript's commonest spelling as `name` and the present-day name in `modern` (e.g. name "Kigarnee", modern "Kaigani, Dall Island, Alaska").
3. `forms`: the spellings to be linked in the text. Exact substrings of the transcription, case-sensitive. No form may contain a line break, `[?]`, `^` or `~~`; if a name is split across lines give the distinctive part. Leave out forms that would match the wrong thing elsewhere (bare "Cross", "Boston" as a sailor, "the Capt", "the Ship", "Stephens", "China" inside "China Sea" is fine since longer forms win). Where one spelling is used for two things (Owhyhee island and brig; Sebastiers chief and harbour; Nass place and people; Kigarnee place and people) give the form to ONE record (the place, or for Owhyhee the brig) and mention the other use in its note; for Owhyhee the island use `"leaves": [[54,55],[175,175]]` (inclusive leaf ranges where its forms apply) and likewise wherever a form means something else on particular leaves.
4. `note`: at most about 60 words, plain declarative sentences, no hedging filler, no leaf numbers (the site lists the leaves itself). Say who or what it is and what the journal says of it; then the identification with the present-day name. Where an identification is uncertain say "probably" or "perhaps" once and why; where none was found, end with "Not identified." Do not pad. Do not write "the journal mentions"; just state it.
5. `sources`: published sources or reference works you actually used for the identification (author, short title, year, page if seen; or a stable URL such as a GNIS / BC Geographical Names / Dictionary of Canadian Biography / Hawaiian Mission Houses page). HTML `<i>` for titles is allowed. Never invent a citation or a page number. If you rely on general knowledge you could not verify online, give no source and set `"checked": false`; set `"checked": true` only when you opened a source that supports the identification.
6. Places: give `lat` / `lon` in decimal degrees (west and south negative) whenever the place can be located, with `"approx": true` if it is only roughly placed. Harbours on the Northwest Coast matter most: locate them as closely as the journal's own descriptions (bearings, latitudes, neighbouring points) and the literature allow.
7. Do not send email, create accounts, or get past bot checks. If a site blocks you, use another.

The editor's working identifications in the brief are to be checked and corrected, not taken on trust. Cite standard references only for what you have seen in them.

Add `"ref"` to a record when you have confirmed an outside identifier for it: `wikidata:Q…` for people, vessels and places, or `geonames:…` for places. Never guess an identifier.

Reply with a short summary: how many records, how many identified with a checked source, and the main open problems.
