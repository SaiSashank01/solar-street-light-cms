-- Supabase / PostgreSQL Schema for Solar Street Light Community Management System
-- Community Service Project: Bhogapuram Village, Eluru, Andhra Pradesh

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Admin', 'Student', 'Community Member')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS surveys (
  id TEXT PRIMARY KEY,
  resident_name TEXT DEFAULT '',
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  age_group TEXT NOT NULL,
  gender TEXT DEFAULT '',
  village_area TEXT NOT NULL,
  satisfied TEXT NOT NULL,
  all_working TEXT NOT NULL,
  insufficient_lighting TEXT NOT NULL,
  power_interruptions TEXT NOT NULL,
  night_safety TEXT NOT NULL,
  solar_aware TEXT NOT NULL,
  solar_support TEXT NOT NULL,
  suggestions TEXT DEFAULT '',
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS street_lights (
  id TEXT PRIMARY KEY,
  light_code TEXT NOT NULL UNIQUE,
  location TEXT NOT NULL,
  village_name TEXT NOT NULL DEFAULT 'Bhogapuram',
  light_type TEXT NOT NULL CHECK (light_type IN ('Solar', 'Conventional')),
  working_status TEXT NOT NULL CHECK (working_status IN ('Working', 'Damaged', 'Under Maintenance', 'Proposed')),
  installation_date TEXT DEFAULT '',
  battery_status TEXT DEFAULT 'N/A',
  maintenance_status TEXT NOT NULL DEFAULT 'Up to Date',
  description TEXT DEFAULT '',
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS complaints (
  id TEXT PRIMARY KEY,
  reporter_name TEXT DEFAULT '',
  location TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  photo_url TEXT DEFAULT '',
  report_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Resolved')),
  priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Urgent', 'High', 'Medium', 'Low')),
  resolution_remarks TEXT DEFAULT '',
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  reported_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS locations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  village_name TEXT NOT NULL DEFAULT 'Bhogapuram',
  condition TEXT NOT NULL CHECK (condition IN ('Existing Working', 'Non-Working', 'Poorly Illuminated', 'Proposed Solar')),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  verified_by TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS activities (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  activity_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Planned', 'In Progress', 'Completed')),
  lead_member TEXT DEFAULT '',
  description TEXT DEFAULT '',
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
