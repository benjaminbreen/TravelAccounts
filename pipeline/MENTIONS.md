# Indexing names in a transcription

The transcription of each leaf is a JSON file `work/<slug>/tx/NNNN.json` (fields: entries[].text, place_ms, date_iso, summary, uncertain; also running_head). You are given a range of leaves. Read every file in the range in full (the `text` of every entry, the margins and running heads) and list every named thing in it. Work from the transcription text only; do not open images.

Write one JSON file: `work/<slug>/mentions/<first>-<last>.json`, an array of records:

```json
{ "type": "person", "key": "neacoot", "forms": ["Neacoot", "Necoot", "Nacoot"], "leaves": [79, 87, 102],
  "what": "Chief at Tumgass; sleeps on board with his family (105); drunk on board (106); house warming (119)." }
```

- `type`: `person` (named individuals, including chiefs, captains, crew, people at home, authors quoted), `ship` (any named vessel), `place` (harbours, capes, islands, straits, towns, countries visited or sighted; not vague "the coast"), `people` (tribes and nations as named), `word` (any native or jargon word or phrase quoted in the prose, with its gloss if the writer gives one; also unexplained trade or local terms), `goods` (trade goods and commodities named, one record per kind of thing).
- `key`: a lower-case hyphenated id. Use an id from the seed list below when the thing is clearly the same; otherwise make a new one. If two spellings might or might not be the same thing, use one key and say so in `what`.
- `forms`: every distinct spelling exactly as it occurs in the `text` (copy from the file, keep capitals, commas and apostrophes, drop any trailing `[?]`). These strings are used to find the mentions, so they must be exact substrings of the text. Include possessives only if the bare form does not also occur.
- `leaves`: every leaf in your range where it occurs.
- `what`: one to three plain sentences on what the journal says about it, with leaf numbers in brackets. For a `word`, give the gloss or context. For a person, the role (chief of what place, master of what vessel, crew position).

Be complete: every vessel spoken or named, every person, every place name, every tribe, every quoted native word. Do not list ordinary nautical terms.

## Seed keys

Use the ids listed under "Seed keys" in `work/<slug>/brief.md` when the thing is clearly the same. Ids of people, vessels and places that also occur in other accounts on the site should match `docs/authority.md`.

When done, reply with a short list of anything puzzling (names that could not be told apart, likely misreadings in the transcription with leaf numbers). Do not paste the JSON into your reply.
