-- Adds the people table (who signed in, and when) to a database made before 5 Dec 2026.
-- Who has signed in, and when (src/people.js). The list of who MAY sign in is the Cloudflare Access
-- policy itself; this only adds when each person was last seen, for People in admin.html.
CREATE TABLE IF NOT EXISTS people (
  email       TEXT PRIMARY KEY,
  first_seen  INTEGER NOT NULL,
  last_seen   INTEGER NOT NULL,
  last_via    TEXT                         -- site | mcp
);
