PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS form_submissions (
  id TEXT PRIMARY KEY,
  reference_id TEXT NOT NULL UNIQUE,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('contact', 'consultant_application')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  submitted_at TEXT NOT NULL,
  email_status TEXT NOT NULL DEFAULT 'pending',
  email_error TEXT
);

CREATE INDEX IF NOT EXISTS idx_form_submissions_type_date
  ON form_submissions (submission_type, submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_form_submissions_email
  ON form_submissions (email);

CREATE TABLE IF NOT EXISTS form_rate_limits (
  key_hash TEXT PRIMARY KEY,
  window_started_at INTEGER NOT NULL,
  request_count INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS runtime_cache (
  cache_key TEXT PRIMARY KEY,
  cache_value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
