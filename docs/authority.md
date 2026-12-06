# Shared ids for people, vessels and places

The site's general index (`/index`) joins records from different accounts. Two records are the same thing when they have the same `ref`, or, failing that, the same `type` and `id`.

- `ref` is an outside identifier: `wikidata:Q…` for people, vessels and places, `geonames:…` for places. Add one only when it has been confirmed; never guess.
- Where there is no outside identifier, reuse the `id` already in use on the site. Look it up in the general index or in `texts/*/entities.src.json` before making a new one.
- Ids are lower-case and hyphenated: places by their usual modern English name (`canton`, `honolulu`, `cape-of-good-hope`), people by surname and given name where known (`hunnewell-james`), vessels by name with the home port if the name is common (`mentor-boston`).
- An id that is only meaningful inside one account (an unidentified harbour, an unnamed chief's nickname) needs no special care; it will simply not join anything.
