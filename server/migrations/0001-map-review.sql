-- Run once on a database made before 5 Dec 2026, when maps could first be written on the server
-- (schema.sql already has these columns for a new database). From server/:
--   npx wrangler d1 execute map-voices --local --persist-to .wrangler/state --file migrations/0001-map-review.sql
--   npx wrangler d1 execute map-voices --remote --file migrations/0001-map-review.sql
ALTER TABLE map_versions ADD COLUMN updated_at INTEGER;
ALTER TABLE map_versions ADD COLUMN base_version INTEGER;
ALTER TABLE map_versions ADD COLUMN problems TEXT;
ALTER TABLE map_versions ADD COLUMN review_note TEXT;
ALTER TABLE map_versions ADD COLUMN reviewed_by TEXT;
CREATE INDEX IF NOT EXISTS map_versions_by_author ON map_versions (author, status);
