-- Run once on a database made before pictures could be added by web address (5 Dec 2026; schema.sql
-- already has the table for a new database). From server/:
--   npx wrangler d1 execute map-voices --local --persist-to .wrangler/state --file migrations/0002-pictures.sql
--   npx wrangler d1 execute map-voices --remote --file migrations/0002-pictures.sql
-- Pictures added by web address (src/pictures.js). The file is in R2 at pics/<id>.<ext>; maps use it
-- as image: 'pics/<id>.<ext>'. Pending until the owner approves a map that uses it, then live (open to all).
CREATE TABLE IF NOT EXISTS pictures (
  id        TEXT PRIMARY KEY,              -- the start of the file's sha256
  ext       TEXT NOT NULL,                 -- jpg, png, webp or gif
  bytes     INTEGER NOT NULL,
  width     INTEGER,
  height    INTEGER,
  source    TEXT NOT NULL,                 -- the address it was added from
  title     TEXT,
  credit    TEXT,
  link      TEXT,
  added_by  TEXT NOT NULL,                 -- the email of who added it
  added_at  INTEGER NOT NULL,
  status    TEXT NOT NULL DEFAULT 'pending',   -- pending | live
  live_at   INTEGER
);
CREATE INDEX IF NOT EXISTS pictures_by_adder ON pictures (added_by, status);
