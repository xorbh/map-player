-- "Map by …" follows the maker's profile (README "Map makers", Credit and licence). Maps approved
-- before 5 Dec 2026 got a copy of the maker's name and picture; this marks those credits
-- (an animal or an uploaded picture, on a map that has a maker) so they follow the profile too.
-- A credit someone wrote by hand, with a picture from elsewhere, is left as it is.
--   npx wrangler d1 execute map-voices --remote --file migrations/0006-credit-follows-profile.sql

UPDATE maps SET contributor = json_set(contributor, '$.fromProfile', json('true'))
WHERE contributor IS NOT NULL
  AND id IN (SELECT map_id FROM map_authors WHERE role = 'maker')
  AND (json_extract(contributor, '$.photo') LIKE 'icons/twemoji/%' OR json_extract(contributor, '$.photo') LIKE 'pics/%');

UPDATE map_versions SET content = json_set(content, '$.contributor.fromProfile', json('true'))
WHERE status = 'live'
  AND map_id IN (SELECT id FROM maps WHERE json_extract(contributor, '$.fromProfile') = 1);
