-- Run once on a database made before people could ask to make maps (5 Dec 2026; schema.sql already
-- has the table for a new database). From server/:
--   npx wrangler d1 execute map-voices --local --persist-to .wrangler/state --file migrations/0003-access-requests.sql
--   npx wrangler d1 execute map-voices --remote --file migrations/0003-access-requests.sql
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
