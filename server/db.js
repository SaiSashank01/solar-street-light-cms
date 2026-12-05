import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(uploadsDir, { recursive: true });

const dbPath = path.join(dataDir, 'csp.db');
export const db = new DatabaseSync(dbPath);
export { uploadsDir };

db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('Admin', 'Student', 'Community Member')),
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS surveys (
      id TEXT PRIMARY KEY,
      resident_name TEXT DEFAULT '',
      is_anonymous INTEGER NOT NULL DEFAULT 0,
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
      is_demo INTEGER NOT NULL DEFAULT 0,
      submitted_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL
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
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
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
      is_demo INTEGER NOT NULL DEFAULT 0,
      reported_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS locations (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      village_name TEXT NOT NULL DEFAULT 'Bhogapuram',
      condition TEXT NOT NULL CHECK (condition IN ('Existing Working', 'Non-Working', 'Poorly Illuminated', 'Proposed Solar')),
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      verified_by TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      activity_date TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('Planned', 'In Progress', 'Completed')),
      lead_member TEXT DEFAULT '',
      description TEXT DEFAULT '',
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  seedDefaultUsers();
}

function seedDefaultUsers() {
  const countRow = db.prepare('SELECT COUNT(*) AS count FROM users').get();
  if (countRow.count > 0) return;

  const now = new Date().toISOString();
  const insertUser = db.prepare(`
    INSERT INTO users (id, name, email, password_hash, role, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const accounts = [
    ['CSP Admin (Bhogapuram)', 'admin@bhogapuram-solar.edu', 'Admin@123', 'Admin'],
    ['P. Sai Sashank (Student)', 'student@rce.edu', 'Student@123', 'Student'],
    ['Bhogapuram Resident', 'resident@bhogapuram.in', 'Resident@123', 'Community Member'],
  ];

  for (const [name, email, plainPassword, role] of accounts) {
    const hash = bcrypt.hashSync(plainPassword, 10);
    insertUser.run(crypto.randomUUID(), name, email, hash, role, now);
  }
}

export function loadDemoDataset() {
  clearDemoDataset();

  const now = new Date().toISOString();
  const insertSurvey = db.prepare(`
    INSERT INTO surveys (
      id, resident_name, is_anonymous, age_group, gender, village_area,
      satisfied, all_working, insufficient_lighting, power_interruptions,
      night_safety, solar_aware, solar_support, suggestions, is_demo, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);

  const demoSurveys = [
    ['[DEMO] Resident A', 0, '31-45', 'Female', 'Main Road Junction (Demo)', 'No', 'No', 'Yes', 'Yes', 'Unsafe', 'Yes', 'Strongly Support', '[DEMO] Sample entry for viva walkthrough: Frequent evening outages near bus stop.', '2026-05-28T10:15:00.000Z'],
    ['', 1, '18-30', 'Male', 'School Road (Demo)', 'No', 'No', 'Yes', 'Yes', 'Unsafe', 'Yes', 'Strongly Support', '[DEMO] Sample entry: Need automatic dusk-to-dawn solar LED near school.', '2026-05-29T14:20:00.000Z'],
    ['[DEMO] Resident C', 0, '46-60', 'Male', 'Temple Street (Demo)', 'Unsure', 'No', 'Yes', 'Yes', 'Neutral', 'No', 'Support', '[DEMO] Sample entry: Existing conventional bulb flickers after rain.', '2026-05-30T09:45:00.000Z'],
    ['', 1, '18-30', 'Female', 'Panchayat Office Lane (Demo)', 'Yes', 'Yes', 'No', 'No', 'Safe', 'Yes', 'Strongly Support', '[DEMO] Sample entry: Existing light works well, solar backup recommended.', '2026-06-01T17:10:00.000Z'],
    ['[DEMO] Resident E', 0, '60+', 'Male', 'Canal Bund Road (Demo)', 'No', 'No', 'Yes', 'Yes', 'Very Unsafe', 'No', 'Support', '[DEMO] Sample entry: Dark stretch makes night walking difficult for elders.', '2026-06-02T11:30:00.000Z'],
  ];

  for (const s of demoSurveys) {
    insertSurvey.run(crypto.randomUUID(), ...s);
  }

  const insertLight = db.prepare(`
    INSERT INTO street_lights (
      id, light_code, location, village_name, light_type, working_status,
      installation_date, battery_status, maintenance_status, description, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  const demoLights = [
    ['DEMO-SL-01', 'Panchayat Office Entrance (Demo)', 'Bhogapuram', 'Solar', 'Working', '2025-11-12', 'Good', 'Up to Date', '[DEMO] 24W Solar LED unit with lithium battery pack.'],
    ['DEMO-SL-02', 'Main Road Bus Shelter (Demo)', 'Bhogapuram', 'Conventional', 'Damaged', '2022-04-18', 'N/A', 'Pending', '[DEMO] Conventional fixture damaged; candidate for solar retrofit.'],
    ['DEMO-SL-03', 'ZPHS School Cross (Demo)', 'Bhogapuram', 'Solar', 'Under Maintenance', '2024-08-05', 'Fair', 'Scheduled', '[DEMO] Charge controller inspection scheduled.'],
    ['DEMO-SL-04', 'Canal Bund Corner (Demo)', 'Bhogapuram', 'Solar', 'Proposed', '', 'N/A', 'Pending', '[DEMO] Proposed new solar LED pole for dark stretch.'],
  ];

  for (const l of demoLights) {
    insertLight.run(crypto.randomUUID(), ...l, now, now);
  }

  const insertComplaint = db.prepare(`
    INSERT INTO complaints (
      id, reporter_name, location, category, description, photo_url,
      report_date, status, priority, resolution_remarks, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, '', ?, ?, ?, ?, 1, ?, ?)
  `);

  const demoComplaints = [
    ['[DEMO] Community Volunteer', 'Main Road Bus Shelter (Demo)', 'Damaged Street Light', '[DEMO] Lamp housing cracked and non-functional after storm.', '2026-05-30', 'Pending', 'Urgent', ''],
    ['Anonymous', 'Canal Bund Corner (Demo)', 'Insufficient Brightness', '[DEMO] Stretch remains unlit after 7 PM during grid cuts.', '2026-06-01', 'In Progress', 'High', '[DEMO] Included in solar feasibility priority list.'],
    ['[DEMO] Ward Member', 'Panchayat Office Lane (Demo)', 'Battery Problem', '[DEMO] Backup lasted only 4 hours; battery terminals cleaned.', '2026-05-26', 'Resolved', 'Medium', '[DEMO] Battery terminal serviced and voltage verified.'],
  ];

  for (const c of demoComplaints) {
    insertComplaint.run(crypto.randomUUID(), ...c, now, now);
  }

  const insertActivity = db.prepare(`
    INSERT INTO activities (
      id, title, category, activity_date, status, lead_member, description, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  const demoActivities = [
    ['[DEMO] Baseline Village Walk & Lighting Audit', 'Audit', '2026-05-26', 'Completed', 'P. Sai Sashank', '[DEMO] Initial field observation of Bhogapuram streets and dark zones.'],
    ['[DEMO] Resident Door-to-Door Survey Drive', 'Survey', '2026-06-02', 'In Progress', 'S. Bhaskar & Team', '[DEMO] Collecting community perceptions on night-time safety and outages.'],
    ['[DEMO] Solar Awareness Demonstration Session', 'Outreach', '2026-06-15', 'Planned', 'R. Joshua Daniel', '[DEMO] Explaining solar panel, charge controller, and LiFePO4 battery benefits to villagers.'],
  ];

  for (const a of demoActivities) {
    insertActivity.run(crypto.randomUUID(), ...a, now, now);
  }
}

export function clearDemoDataset() {
  db.prepare('DELETE FROM surveys WHERE is_demo = 1').run();
  db.prepare('DELETE FROM street_lights WHERE is_demo = 1').run();
  db.prepare('DELETE FROM complaints WHERE is_demo = 1').run();
  db.prepare('DELETE FROM locations WHERE is_demo = 1').run();
  db.prepare('DELETE FROM activities WHERE is_demo = 1').run();
}
