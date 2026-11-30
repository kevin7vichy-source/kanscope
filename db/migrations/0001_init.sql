-- KanScope phase 1 schema. Apply with: pnpm db:migrate

CREATE TABLE IF NOT EXISTS schema_migrations (
  id TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  last_login_at TIMESTAMPTZ
);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX sessions_expires_at_idx ON sessions (expires_at);
CREATE INDEX sessions_admin_id_idx ON sessions (admin_id);

CREATE TABLE submissions (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('lead', 'visit')),
  locale TEXT NOT NULL,
  source_page TEXT NOT NULL DEFAULT '',
  services TEXT[] NOT NULL DEFAULT '{}',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  interest TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  visit_date DATE,
  time_slot TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'processed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX submissions_created_at_idx ON submissions (created_at DESC);
CREATE INDEX submissions_type_status_idx ON submissions (type, status);

CREATE TABLE site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  test_mode BOOLEAN NOT NULL DEFAULT TRUE,
  official_pricing_mode TEXT NOT NULL DEFAULT 'unset'
    CHECK (official_pricing_mode IN ('unset', 'amounts', 'enquiry')),
  site_url TEXT NOT NULL DEFAULT '',
  test_phone TEXT NOT NULL DEFAULT '',
  test_email TEXT NOT NULL DEFAULT '',
  test_whatsapp TEXT NOT NULL DEFAULT '',
  test_address_zh_hk TEXT NOT NULL DEFAULT '',
  test_address_sc TEXT NOT NULL DEFAULT '',
  test_address_en TEXT NOT NULL DEFAULT '',
  test_hours_zh_hk TEXT NOT NULL DEFAULT '',
  test_hours_sc TEXT NOT NULL DEFAULT '',
  test_hours_en TEXT NOT NULL DEFAULT '',
  official_phone TEXT NOT NULL DEFAULT '',
  official_email TEXT NOT NULL DEFAULT '',
  official_whatsapp TEXT NOT NULL DEFAULT '',
  official_address_zh_hk TEXT NOT NULL DEFAULT '',
  official_address_sc TEXT NOT NULL DEFAULT '',
  official_address_en TEXT NOT NULL DEFAULT '',
  official_hours_zh_hk TEXT NOT NULL DEFAULT '',
  official_hours_sc TEXT NOT NULL DEFAULT '',
  official_hours_en TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE prices (
  id SERIAL PRIMARY KEY,
  key TEXT NOT NULL,
  content_set TEXT NOT NULL CHECK (content_set IN ('test', 'official')),
  amount TEXT NOT NULL DEFAULT '',
  unit_zh_hk TEXT NOT NULL DEFAULT '',
  unit_sc TEXT NOT NULL DEFAULT '',
  unit_en TEXT NOT NULL DEFAULT '',
  UNIQUE (key, content_set)
);

CREATE TABLE page_copies (
  id SERIAL PRIMARY KEY,
  page_key TEXT NOT NULL,
  content_set TEXT NOT NULL CHECK (content_set IN ('test', 'official')),
  locale TEXT NOT NULL CHECK (locale IN ('zh-HK', 'sc', 'en')),
  title TEXT NOT NULL DEFAULT '',
  lead TEXT NOT NULL DEFAULT '',
  UNIQUE (page_key, content_set, locale)
);

CREATE TABLE centres (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL,
  content_set TEXT NOT NULL CHECK (content_set IN ('test', 'official')),
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort INTEGER NOT NULL DEFAULT 0,
  name_zh_hk TEXT NOT NULL DEFAULT '',
  name_sc TEXT NOT NULL DEFAULT '',
  name_en TEXT NOT NULL DEFAULT '',
  area_zh_hk TEXT NOT NULL DEFAULT '',
  area_sc TEXT NOT NULL DEFAULT '',
  area_en TEXT NOT NULL DEFAULT '',
  address_zh_hk TEXT NOT NULL DEFAULT '',
  address_sc TEXT NOT NULL DEFAULT '',
  address_en TEXT NOT NULL DEFAULT '',
  summary_zh_hk TEXT NOT NULL DEFAULT '',
  summary_sc TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  offers JSONB NOT NULL DEFAULT '[]'::jsonb,
  rooms JSONB NOT NULL DEFAULT '[]'::jsonb,
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE (slug, content_set)
);

CREATE TABLE faqs (
  id SERIAL PRIMARY KEY,
  topic TEXT NOT NULL,
  content_set TEXT NOT NULL CHECK (content_set IN ('test', 'official')),
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort INTEGER NOT NULL DEFAULT 0,
  q_zh_hk TEXT NOT NULL DEFAULT '',
  q_sc TEXT NOT NULL DEFAULT '',
  q_en TEXT NOT NULL DEFAULT '',
  a_zh_hk TEXT NOT NULL DEFAULT '',
  a_sc TEXT NOT NULL DEFAULT '',
  a_en TEXT NOT NULL DEFAULT ''
);

CREATE INDEX faqs_topic_sort_idx ON faqs (topic, sort, id);

CREATE TABLE insights (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL,
  content_set TEXT NOT NULL CHECK (content_set IN ('test', 'official')),
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort INTEGER NOT NULL DEFAULT 0,
  published_on DATE,
  title_zh_hk TEXT NOT NULL DEFAULT '',
  title_sc TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  summary_zh_hk TEXT NOT NULL DEFAULT '',
  summary_sc TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  body JSONB NOT NULL DEFAULT '[]'::jsonb,
  image TEXT NOT NULL DEFAULT '',
  UNIQUE (slug, content_set)
);

CREATE TABLE media (
  id SERIAL PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  mime TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  alt TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  purpose TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX audit_logs_created_at_idx ON audit_logs (created_at DESC);
