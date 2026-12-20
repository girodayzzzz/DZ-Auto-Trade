-- Dedicated CRM_DB database only. No checkout or vehicle tables.
CREATE TABLE IF NOT EXISTS parts_cases (
  id TEXT PRIMARY KEY NOT NULL,
  version INTEGER NOT NULL DEFAULT 1 CHECK(version >= 1),
  customer TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  vehicle TEXT NOT NULL DEFAULT '',
  vin TEXT NOT NULL DEFAULT '',
  part TEXT NOT NULL,
  supplier TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL CHECK(status IN ('new','sourcing','quoted','confirmed','ordered','completed','lost')),
  purchase_cents INTEGER CHECK(purchase_cents >= 0),
  other_cents INTEGER NOT NULL DEFAULT 0 CHECK(other_cents >= 0),
  sale_cents INTEGER CHECK(sale_cents >= 0),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  completed_at TEXT,
  history TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS parts_cases_updated ON parts_cases(updated_at DESC, id);
CREATE INDEX IF NOT EXISTS parts_cases_status ON parts_cases(status, completed_at);
