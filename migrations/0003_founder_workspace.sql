PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS founder_workspaces (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'business',
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS founder_projects (
  id TEXT PRIMARY KEY,
  workspace_id TEXT REFERENCES founder_workspaces(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_founder_projects_updated ON founder_projects(updated_at DESC);
CREATE TABLE IF NOT EXISTS founder_tasks (
  id TEXT PRIMARY KEY,
  workspace_id TEXT REFERENCES founder_workspaces(id) ON DELETE SET NULL,
  project_id TEXT REFERENCES founder_projects(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'todo' CHECK(status IN ('todo','in_progress','blocked','done','cancelled')),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high','urgent')),
  due_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_founder_tasks_updated ON founder_tasks(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_founder_tasks_workspace ON founder_tasks(workspace_id,status);

INSERT OR IGNORE INTO founder_workspaces (id,slug,name,category,description,sort_order,created_at,updated_at)
VALUES
('workspace-nexora','nexora','Nexora','business','AI, software and automation business',10,datetime('now'),datetime('now')),
('workspace-lissafi','lissafi','Lissafi','business','Payments, reconciliation and fraud-detection platform',20,datetime('now'),datetime('now')),
('workspace-publishing','author-publishing','Author & Publishing','publishing','Books, editorial work and Amazon KDP publishing',30,datetime('now'),datetime('now')),
('workspace-personal','personal','Personal','personal','Private founder planning and personal tasks',40,datetime('now'),datetime('now'));
