-- Support requests table (PostgreSQL).
-- The API also creates this table automatically on first use if it doesn't exist.
CREATE TABLE IF NOT EXISTS support_requests (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  printer_type TEXT NOT NULL,
  printer_model TEXT,
  issue_type TEXT NOT NULL,
  issue_description TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New'
);

CREATE INDEX IF NOT EXISTS support_requests_created_at_idx ON support_requests (created_at DESC);
