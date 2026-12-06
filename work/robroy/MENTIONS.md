# Indexing names in the Rob Roy journal transcription

The transcription of each leaf is a JSON file `/Users/benbreen/Code/TravelAccounts/work/robroy/tx/NNNN.json` (fields: entries[].text, place_ms, date_iso, summary, uncertain; also running_head). You are given a range of leaves. Read every file in the range in full (the `text` of every entry, the margins and running heads) and list every named thing in it. Work from the transcription text only; do not open images.

Write one JSON file: `/Users/benbreen/Code/TravelAccounts/work/robroy/mentions/<first>-<last>.json`, an array of records:

```json
{ "type": "person", "key": "neacoot", "forms": ["Neacoot", "Necoot", "Nacoot"], "leaves": [79, 87, 102],
  "what": "Chief at Tumgass; sleeps on board with his family (105); drunk on board (106); house warming (119)." }
```

- `type`: `person` (named individuals, including chiefs, captains, crew, people at home, authors quoted), `ship` (any named vessel), `place` (harbours, capes, islands, straits, towns, countries visited or sighted; not vague "the coast"), `people` (tribes and nations as named: "Stickene tribe", "Cocklane Indians", "Kanackers"), `word` (any native or jargon word or phrase quoted in the prose, with its gloss if the writer gives one; also unexplained trade terms such as "Snow Tow", "squagen", "Sharger", "black skins", "primes"), `goods` (trade goods and furs named: muskets, molasses, rum, woolens, land furs, sea otter tails, potatoes, sandalwood ... one record per kind of thing).
- `key`: a lower-case hyphenated id. Use an id from the seed list below when the thing is clearly the same; otherwise make a new one. If two spellings might or might not be the same thing, use one key and say so in `what`.
- `forms`: every distinct spelling exactly as it occurs in the `text` (copy from the file, keep capitals, commas and apostrophes, drop any trailing `[?]`). These strings are used to find the mentions, so they must be exact substrings of the text. Include possessives only if the bare form does not also occur.
- `leaves`: every leaf in your range where it occurs.
- `what`: one to three plain sentences on what the journal says about it, with leaf numbers in brackets. For a `word`, give the gloss or context. For a person, the role (chief of what place, master of what vessel, crew position).

Be complete: every vessel spoken or named, every person, every place name, every tribe, every quoted native word. Do not list ordinary nautical terms.

## Seed keys

People: cross (Capt Daniel Cross, master of the Rob Roy), dier (Thomas Dier, first officer), lampher (second mate), newell (Capt George Newell, Mentor), harris (Capt James Harris, Lascar), clark (Capt Clark, Sultan), martain (Capt Martin/Martain, Hamilton), grimes (Capt Grimes, Owhyhee), stetson (Capt Stetson, Frederick), barker (Capt Barker, Volunteer), hunnewell (James Hunnewell), sturgis-canton (Mr Sturgis at Macao/Canton), neacoot (chief at Tumgass), shakes (Stikine chief), sebassa (chief Sebastiers / Shebashers), cowell (Kaigani chief, pilot and interpreter: Cowell / Coywett / Cogwett), douglass (Kaigani chief), jones (chief at Tumgass), edenshaw (North Island chief: U,den,so / Idenso), easter-connor (Skidegate chief), cockax (Nass chief: Coxax / Cockax), liholiho (the King of the Sandwich Islands), kalanimoku (Mr Pitt).

Vessels: rob-roy, mentor, lascar, hamilton, sultan, owhyhee, frederick, volunteer, arab, pearl, cleopatras-barge, paragon, thaddeus, tartar, becket, ann, otter.

Places: boston, falkland-islands, cape-horn, hawaii-island (Owhyhee the island), oahu (Woahoo), honolulu, kawaihae (Toeaigh), kauai (Attoii), maui, kaigani (Kigarnee, incl. Tattas Key harbour as separate key tattas-key), cape-muzon, north-island, forrester-island, tongass (Tumgass / Tumgarse), cocklanes, clemencitty (Clemel Ceede / Clemell Citty), nass, pearl-harbour, sebassa-harbour (Sebastiers / Shebashers as a place), canal-de-principe, skidegate, cumshewa, masset, point-rose, neacoon, cape-murry, point-percy, bonilla-island, dundas-island, zayas-island (Ewas / Esaas), stephens-island, browns-passage, clarence-strait, stikine, henegar, warrens-island, coo-you, affleck-canal, cake, hudson-hoo (Hoodson Hoo), ellicanoo (Ellicanoo / Clacanoo / Clecanoo), chatham-strait, port-conclusion, cape-ommaney, hazy-islands, cape-addington, chucknahoo (Chucknehoo / Char,sena), casarn, point-grindall, clickass, newettee, queen-charlotte-islands, agragan, guam, wake-island, bashee-islands, macao, lintin, whampoa, canton, bocca-tigris, banca-strait, sunda-strait, anger, java-head, cape-of-good-hope, algoa-bay, rio-de-janeiro, cape-cod.

Peoples: kigarnee-people, cocklane-people, stickene-people, nass-people, sebassa-people, henegar-people, coo-you-people, cake-people, hudson-hoo-people, chilkat-people, skidegate-people, cumshewa-people, masset-people, newettee-people, kanackers (Sandwich Islanders).

When done, reply with a short list of anything puzzling (names that could not be told apart, likely misreadings in the transcription with leaf numbers). Do not paste the JSON into your reply.
