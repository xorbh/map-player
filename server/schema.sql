-- The voice server's database (Cloudflare D1). The recordings themselves are in R2;
-- this keeps who may record, and what each recording is about.
--   npx wrangler d1 execute map-voices --remote --file=schema.sql

-- An invite is a link you give one person. Only a hash of its secret is kept here.
CREATE TABLE IF NOT EXISTS invites (
  id          TEXT PRIMARY KEY,            -- short id shown on the admin page
  token_hash  TEXT NOT NULL UNIQUE,        -- SHA-256 of the secret in the link
  name        TEXT NOT NULL,               -- credited on their recordings ("Narrated by …")
  maps        TEXT NOT NULL,               -- JSON list of map ids they may record on, or ["*"]
  can_record  INTEGER NOT NULL DEFAULT 1,
  family      INTEGER NOT NULL DEFAULT 0,  -- may hear family-only recordings
  expires_at  INTEGER,                     -- ms since 1970; NULL = never
  revoked     INTEGER NOT NULL DEFAULT 0,
  created_at  INTEGER NOT NULL
);

-- A recording about one thing on one map:
--   target  step:3 (the third step, or step:<id> if the step has an id), marker:Mocha, card:mocha
CREATE TABLE IF NOT EXISTS clips (
  id           TEXT PRIMARY KEY,
  map          TEXT NOT NULL,
  target       TEXT NOT NULL,
  target_label TEXT,                       -- what it was about when recorded, for the admin page
  by_name      TEXT NOT NULL,
  invite_id    TEXT,                       -- the invite, or access:<email> for someone signed in;
                                           -- NULL when you recorded it with the admin key
  lang         TEXT,
  duration     REAL,
  trim_start   REAL,                       -- seconds of quiet to skip at the start (measured in the browser);
  trim_end     REAL,                       -- where the speaking ends; NULL = play to the end
  gain         REAL,                       -- play this much louder or softer, so notes sound alike; NULL = as recorded
  auto         INTEGER NOT NULL DEFAULT 1, -- a step's note plays by itself when the step opens; 0 = only when asked
  source       TEXT,                       -- where it comes from when that is not one person (sources.id), e.g. a podcast
  mime         TEXT NOT NULL,
  bytes        INTEGER NOT NULL,
  status       TEXT NOT NULL DEFAULT 'pending',  -- pending | approved
  family_only  INTEGER NOT NULL DEFAULT 0,
  note         TEXT,
  created_at   INTEGER NOT NULL,
  reviewed_at  INTEGER
);
CREATE INDEX IF NOT EXISTS clips_by_map ON clips (map, status);
CREATE INDEX IF NOT EXISTS clips_by_invite ON clips (invite_id);

-- A source is who a recording comes from when it isn't one person: a podcast, a museum, a radio
-- programme. Its recordings show its icon and link to it, and the list of maps can be narrowed
-- to the maps that have them. The icon is kept in R2 (sources/<id>), like the audio: not in the repo.
CREATE TABLE IF NOT EXISTS sources (
  id         TEXT PRIMARY KEY,             -- short name used in addresses: takaro
  name       TEXT NOT NULL,                -- shown on the maps: Takaro
  link       TEXT,                         -- their website
  icon_mime  TEXT,                         -- NULL = no icon yet
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS clips_by_source ON clips (source, map);
