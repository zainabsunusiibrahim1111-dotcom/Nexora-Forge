PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS brain_runs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  project TEXT NOT NULL DEFAULT 'Personal',
  autonomy TEXT NOT NULL DEFAULT 'Collaborate',
  budget TEXT NOT NULL DEFAULT '₦0 · free-first',
  deadline TEXT,
  brief TEXT NOT NULL,
  plan_text TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'awaiting_approval',
  approved_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_brain_runs_updated ON brain_runs(updated_at DESC);

CREATE TABLE IF NOT EXISTS brain_tasks (
  id TEXT PRIMARY KEY,
  run_id TEXT NOT NULL REFERENCES brain_runs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  specialist TEXT NOT NULL DEFAULT 'Operations Manager',
  status TEXT NOT NULL DEFAULT 'blocked',
  position INTEGER NOT NULL DEFAULT 0,
  depends_on_json TEXT NOT NULL DEFAULT '[]',
  result_text TEXT,
  error_text TEXT,
  checkpoint_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_brain_tasks_run ON brain_tasks(run_id, position);

CREATE TABLE IF NOT EXISTS brain_events (
  id TEXT PRIMARY KEY,
  run_id TEXT NOT NULL REFERENCES brain_runs(id) ON DELETE CASCADE,
  task_id TEXT,
  event_type TEXT NOT NULL,
  detail_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_brain_events_run ON brain_events(run_id, created_at);
