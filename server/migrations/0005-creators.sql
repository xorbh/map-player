-- Map makers (src/creators.js, README "Map makers"): profiles, who owns each map, news for them,
-- and how often each map is opened. Added 5 Dec 2026.
--   npx wrangler d1 execute map-voices --remote --file migrations/0005-creators.sql

CREATE TABLE IF NOT EXISTS profiles (
  email       TEXT PRIMARY KEY,
  handle      TEXT NOT NULL UNIQUE,        -- a short random id for the makers page, so emails stay private
  name        TEXT,                        -- the name on their maps and voice notes
  avatar      TEXT,                        -- an animal from AVATARS in src/creators.js
  photo       TEXT,                        -- 'pics/<id>.<ext>': their own photo, shown instead of the animal
  about       TEXT,
  updated_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS map_authors (
  map_id    TEXT NOT NULL,
  email     TEXT NOT NULL,
  role      TEXT NOT NULL DEFAULT 'coauthor',   -- maker | coauthor
  added_at  INTEGER NOT NULL,
  added_by  TEXT,
  PRIMARY KEY (map_id, email)
);
CREATE INDEX IF NOT EXISTS map_authors_by_email ON map_authors (email);

-- Maps approved before this: their writer is their maker.
INSERT OR IGNORE INTO map_authors (map_id, email, role, added_at, added_by)
  SELECT map_id, author, 'maker', COALESCE(reviewed_at, created_at), 'migration' FROM map_versions
  WHERE status = 'live' AND author LIKE '%@%';

CREATE TABLE IF NOT EXISTS notifications (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT NOT NULL,
  kind        TEXT NOT NULL,               -- approved | rejected | coauthor | note
  map_id      TEXT,
  version     INTEGER,
  text        TEXT NOT NULL,
  created_at  INTEGER NOT NULL,
  read_at     INTEGER
);
CREATE INDEX IF NOT EXISTS notifications_by_email ON notifications (email, read_at);

CREATE TABLE IF NOT EXISTS map_stats (
  map_id  TEXT NOT NULL,
  day     TEXT NOT NULL,                   -- 2026-12-05
  opens   INTEGER NOT NULL DEFAULT 0,      -- the map was opened
  ends    INTEGER NOT NULL DEFAULT 0,      -- someone reached its last step
  notes   INTEGER NOT NULL DEFAULT 0,      -- a voice note on it was played
  PRIMARY KEY (map_id, day)
);
