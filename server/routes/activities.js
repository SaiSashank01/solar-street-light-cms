import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

function mapActivity(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    activityDate: row.activity_date,
    status: row.status,
    leadMember: row.lead_member || '',
    description: row.description || '',
    isDemo: Boolean(row.is_demo),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM activities ORDER BY activity_date DESC, created_at DESC').all().map(mapActivity);
  return res.json(rows);
});

router.post('/', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const {
    title,
    category = 'Survey',
    activityDate,
    status = 'Planned',
    leadMember = '',
    description = '',
  } = req.body || {};

  if (!title?.trim() || !activityDate?.trim()) {
    return res.status(400).json({ error: 'Activity title and date are required.' });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO activities (
      id, title, category, activity_date, status, lead_member, description, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
  `).run(id, title.trim(), category, activityDate.trim(), status, String(leadMember).trim(), String(description).trim(), now, now);

  const created = db.prepare('SELECT * FROM activities WHERE id = ?').get(id);
  return res.status(201).json(mapActivity(created));
});

router.put('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const existing = db.prepare('SELECT * FROM activities WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Activity not found.' });
  }

  const {
    title = existing.title,
    category = existing.category,
    activityDate = existing.activity_date,
    status = existing.status,
    leadMember = existing.lead_member,
    description = existing.description,
  } = req.body || {};

  const updatedAt = new Date().toISOString();
  db.prepare(`
    UPDATE activities
    SET title = ?, category = ?, activity_date = ?, status = ?, lead_member = ?, description = ?, updated_at = ?
    WHERE id = ?
  `).run(String(title).trim(), category, activityDate, status, String(leadMember).trim(), String(description).trim(), updatedAt, req.params.id);

  const updated = db.prepare('SELECT * FROM activities WHERE id = ?').get(req.params.id);
  return res.json(mapActivity(updated));
});

router.delete('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const result = db.prepare('DELETE FROM activities WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Activity not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
