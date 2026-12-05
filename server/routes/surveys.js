import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { authenticateToken, authorizeRoles, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

function mapSurvey(row) {
  return {
    id: row.id,
    residentName: row.resident_name || '',
    isAnonymous: Boolean(row.is_anonymous),
    ageGroup: row.age_group,
    gender: row.gender || '',
    villageArea: row.village_area,
    satisfied: row.satisfied,
    allWorking: row.all_working,
    insufficientLighting: row.insufficient_lighting,
    powerInterruptions: row.power_interruptions,
    nightSafety: row.night_safety,
    solarAware: row.solar_aware,
    solarSupport: row.solar_support,
    suggestions: row.suggestions || '',
    isDemo: Boolean(row.is_demo),
    submittedBy: row.submitted_by || null,
    createdAt: row.created_at,
  };
}

router.get('/', authenticateToken, authorizeRoles('Admin', 'Student'), (req, res) => {
  const { from, to, area } = req.query;
  const rows = db.prepare('SELECT * FROM surveys ORDER BY created_at DESC').all().map(mapSurvey);

  const filtered = rows.filter((item) => {
    const createdMs = new Date(item.createdAt).getTime();
    if (from && createdMs < new Date(`${from}T00:00:00.000Z`).getTime()) return false;
    if (to && createdMs > new Date(`${to}T23:59:59.999Z`).getTime()) return false;
    if (area && !item.villageArea.toLowerCase().includes(String(area).toLowerCase())) return false;
    return true;
  });

  return res.json(filtered);
});

router.post('/', optionalAuth, (req, res) => {
  const {
    residentName = '',
    ageGroup,
    gender = '',
    villageArea,
    satisfied,
    allWorking,
    insufficientLighting,
    powerInterruptions,
    nightSafety,
    solarAware,
    solarSupport,
    suggestions = '',
  } = req.body || {};

  const requiredFields = [
    ['ageGroup', ageGroup],
    ['villageArea', villageArea],
    ['satisfied', satisfied],
    ['allWorking', allWorking],
    ['insufficientLighting', insufficientLighting],
    ['powerInterruptions', powerInterruptions],
    ['nightSafety', nightSafety],
    ['solarAware', solarAware],
    ['solarSupport', solarSupport],
  ];

  const missing = requiredFields.filter(([, val]) => !String(val ?? '').trim()).map(([key]) => key);
  if (missing.length > 0) {
    return res.status(400).json({ error: `Missing required survey fields: ${missing.join(', ')}` });
  }

  const trimmedName = String(residentName).trim();
  const isAnonymous = trimmedName.length === 0 ? 1 : 0;
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO surveys (
      id, resident_name, is_anonymous, age_group, gender, village_area,
      satisfied, all_working, insufficient_lighting, power_interruptions,
      night_safety, solar_aware, solar_support, suggestions, is_demo, submitted_by, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
  `).run(
    id,
    trimmedName,
    isAnonymous,
    ageGroup,
    String(gender).trim(),
    String(villageArea).trim(),
    satisfied,
    allWorking,
    insufficientLighting,
    powerInterruptions,
    nightSafety,
    solarAware,
    solarSupport,
    String(suggestions).trim(),
    req.user?.id || null,
    createdAt
  );

  const created = db.prepare('SELECT * FROM surveys WHERE id = ?').get(id);
  return res.status(201).json(mapSurvey(created));
});

router.delete('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const result = db.prepare('DELETE FROM surveys WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Survey response not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
