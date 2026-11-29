-- Local SQLite Database Schema
-- Privacy Guarantee: Stored purely on-device. No telemetry, no remote transmission.

CREATE TABLE IF NOT EXISTS expenses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL,
  notes TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS budgets (
  category TEXT PRIMARY KEY,
  monthly_limit REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS medications (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL,
  schedule_times TEXT NOT NULL, -- JSON array of times ['08:00', '20:00']
  instructions TEXT,
  active INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS dose_records (
  id TEXT PRIMARY KEY,
  medication_id TEXT NOT NULL,
  medication_name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  scheduled_time TEXT NOT NULL,
  action_time INTEGER NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('taken', 'skipped')),
  note TEXT,
  FOREIGN KEY (medication_id) REFERENCES medications(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
CREATE INDEX IF NOT EXISTS idx_dose_records_scheduled ON dose_records(scheduled_time);
