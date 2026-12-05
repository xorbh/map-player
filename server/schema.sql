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

-- ---------------------------------------------------------------------------
-- Maps (README, "Maps on the server"). The maps themselves, kept here instead of as files in
-- scenarios/. A map is split into rows: the map, its steps, its pictures and the places it adds.
-- A field gets its own column when it is of the column's kind (a title that is text); anything
-- else stays in the row's JSON (settings, body, extra), so a map comes back exactly as it went in.
-- server/src/maps.js does the splitting and the putting back together; tools/maps-d1.mjs loads
-- the maps in from the files. Every change is also kept whole in map_versions.

CREATE TABLE IF NOT EXISTS maps (
  id           TEXT PRIMARY KEY,           -- the map's id, as in the address: #coffee/seven-beans
  position     INTEGER NOT NULL,           -- order in the list of maps
  status       TEXT NOT NULL DEFAULT 'live',  -- live | hidden (kept, but not on the list or the site)
  title        TEXT,
  group_name   TEXT,                       -- the map's  group  in the list of maps
  description  TEXT,
  color        TEXT,
  projection   TEXT,
  cover        TEXT,
  contributor  TEXT,                       -- JSON: { name, photo }
  settings     TEXT NOT NULL DEFAULT '{}', -- JSON: every other field of the map (center, view, starter, …)
  version      INTEGER NOT NULL,           -- the map_versions row that is live
  content_hash TEXT NOT NULL,              -- SHA-256 of that version's content and places, to see what changed
  updated_at   INTEGER NOT NULL,           -- ms since 1970
  updated_by   TEXT
);
CREATE INDEX IF NOT EXISTS maps_in_order ON maps (status, position);

CREATE TABLE IF NOT EXISTS map_steps (
  map_id     TEXT NOT NULL,
  position   INTEGER NOT NULL,             -- 0 for the first step
  id         TEXT NOT NULL,                -- the step's id: #coffee/seven-beans
  title      TEXT,
  caption    TEXT,
  notes      TEXT,
  year,                                    -- the step's own  year , a number or text (no type: SQLite keeps either)
  year_text  TEXT,                         -- the year the step shows, carried over from the steps before (for searching)
  year_from  INTEGER,                      -- the years it is about, as the player matches them for Meanwhile;
  year_to    INTEGER,                      --   negative is BCE, NULL = not dated
  body       TEXT NOT NULL DEFAULT '{}',   -- JSON: every other field of the step (view, markers, arrows, …)
  PRIMARY KEY (map_id, position),
  UNIQUE (map_id, id)
);
CREATE INDEX IF NOT EXISTS map_steps_by_year ON map_steps (year_from, year_to);

-- The pictures in a map's  media  list.
CREATE TABLE IF NOT EXISTS map_media (
  map_id    TEXT NOT NULL,
  key       TEXT NOT NULL,                 -- the name steps and markers use: media: ['coffee-plant']
  position  INTEGER NOT NULL,
  image     TEXT,
  title     TEXT,
  caption   TEXT,
  credit    TEXT,
  link      TEXT,
  extra     TEXT NOT NULL DEFAULT '{}',    -- JSON: any other field
  PRIMARY KEY (map_id, key)
);

-- Places a map adds (Atlas.addPlaces), on top of the built-in ones in js/places.js. When two maps
-- add the same name, the later map in the list wins, as it did with the files.
CREATE TABLE IF NOT EXISTS map_places (
  map_id    TEXT NOT NULL,
  name      TEXT NOT NULL,
  position  INTEGER NOT NULL,
  lon       REAL NOT NULL,
  lat       REAL NOT NULL,
  PRIMARY KEY (map_id, name)
);

-- "Meanwhile" links between steps of different maps (they were scenarios/links.js).
CREATE TABLE IF NOT EXISTS map_links (
  position  INTEGER PRIMARY KEY,
  a         TEXT NOT NULL,                 -- 'map-id/step-id'
  b         TEXT NOT NULL,
  note      TEXT,
  extra     TEXT NOT NULL DEFAULT '{}'     -- JSON: noteB and anything else
);

-- Every version of every map, whole, as it was saved: history, undo, and (later) drafts that
-- wait for approval before they go live.
CREATE TABLE IF NOT EXISTS map_versions (
  map_id      TEXT NOT NULL,
  version     INTEGER NOT NULL,            -- 1, 2, 3 … for each map
  status      TEXT NOT NULL,               -- live | retired (was live) | draft | submitted | rejected
  content     TEXT NOT NULL,               -- JSON: the whole map, as Atlas.addScenario takes it
  places      TEXT NOT NULL DEFAULT '{}',  -- JSON: the places it adds, { name: [lon, lat] }
  author      TEXT,
  note        TEXT,                        -- where it came from or what changed
  created_at  INTEGER NOT NULL,
  reviewed_at INTEGER,
  -- Writing maps on the server (src/map-drafts.js). Added 5 Dec 2026: migrations/0001-map-review.sql
  -- adds them to a database made before then.
  updated_at   INTEGER,                    -- last change to a draft
  base_version INTEGER,                    -- the live version when the draft was started, to see if it fell behind
  problems     TEXT,                       -- JSON: { errors: [ … ], warnings: [ … ] } from the last check
  review_note  TEXT,                       -- why it was turned down, or a word on approving it
  reviewed_by  TEXT,
  PRIMARY KEY (map_id, version)
);
CREATE INDEX IF NOT EXISTS map_versions_by_status ON map_versions (status, map_id);
CREATE INDEX IF NOT EXISTS map_versions_by_author ON map_versions (author, status);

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

-- People asking to make maps (make.html; src/access-requests.js). The owner adds the email to the
-- Cloudflare Access policy by hand and marks the ask added; turning one down deletes it.
CREATE TABLE IF NOT EXISTS access_requests (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  about       TEXT,                        -- who they are, in their words
  from_hash   TEXT,                        -- a hash of where the ask came from, to slow down floods
  created_at  INTEGER NOT NULL,
  status      TEXT NOT NULL DEFAULT 'waiting',   -- waiting | added
  decided_at  INTEGER,
  decided_by  TEXT
);
CREATE INDEX IF NOT EXISTS access_requests_by_status ON access_requests (status, created_at);
CREATE INDEX IF NOT EXISTS access_requests_by_email ON access_requests (email, status);

-- Who has signed in, and when (src/people.js). The list of who MAY sign in is the Cloudflare Access
-- policy itself; this only adds when each person was last seen, for People in admin.html.
CREATE TABLE IF NOT EXISTS people (
  email       TEXT PRIMARY KEY,
  first_seen  INTEGER NOT NULL,
  last_seen   INTEGER NOT NULL,
  last_via    TEXT                         -- site | mcp
);

-- Map makers (src/creators.js): profiles, who owns each map (its maker and co-authors), news for
-- them, and how often each map is opened. migrations/0005-creators.sql adds them to an older database.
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

-- Small facts about the maps as a whole, such as the hash of the Meanwhile links.
CREATE TABLE IF NOT EXISTS site_meta (
  key    TEXT PRIMARY KEY,
  value  TEXT
);
