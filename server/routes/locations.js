import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

function mapLocation(row) {
  return {
    id: row.id,
    name: row.name,
    villageName: row.village_name,
    condition: row.condition,
    latitude: row.latitude,
    longitude: row.longitude,
    verifiedBy: row.verified_by || '',
    notes: row.notes || '',
    isDemo: Boolean(row.is_demo),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get('/', authenticateToken, authorizeRoles('Admin', 'Student'), (_req, res) => {
  const rows = db.prepare('SELECT * FROM locations ORDER BY created_at DESC').all().map(mapLocation);
  return res.json(rows);
});

router.post('/', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const {
    name,
    villageName = 'Bhogapuram',
    condition,
    latitude,
    longitude,
    verifiedBy = '',
    notes = '',
  } = req.body || {};

  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!name?.trim() || !condition || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return res.status(400).json({
      error: 'Location name, condition, and valid numeric latitude & longitude are required.',
    });
  }
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return res.status(400).json({ error: 'Latitude must be between -90 and 90, longitude between -180 and 180.' });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO locations (
      id, name, village_name, condition, latitude, longitude, verified_by, notes, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
  `).run(
    id,
    name.trim(),
    String(villageName).trim() || 'Bhogapuram',
    condition,
    lat,
    lng,
    String(verifiedBy).trim() || req.user?.name || '',
    String(notes).trim(),
    now,
    now
  );

  const created = db.prepare('SELECT * FROM locations WHERE id = ?').get(id);
  return res.status(201).json(mapLocation(created));
});

router.put('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const existing = db.prepare('SELECT * FROM locations WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Location not found.' });
  }

  const {
    name = existing.name,
    villageName = existing.village_name,
    condition = existing.condition,
    latitude = existing.latitude,
    longitude = existing.longitude,
    verifiedBy = existing.verified_by,
    notes = existing.notes,
  } = req.body || {};

  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!String(name).trim() || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return res.status(400).json({ error: 'Valid name, latitude, and longitude are required.' });
  }

  const updatedAt = new Date().toISOString();
  db.prepare(`
    UPDATE locations
    SET name = ?, village_name = ?, condition = ?, latitude = ?, longitude = ?, verified_by = ?, notes = ?, updated_at = ?
    WHERE id = ?
  `).run(
    String(name).trim(),
    String(villageName).trim() || 'Bhogapuram',
    condition,
    lat,
    lng,
    String(verifiedBy).trim(),
    String(notes).trim(),
    updatedAt,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM locations WHERE id = ?').get(req.params.id);
  return res.json(mapLocation(updated));
});

router.delete('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const result = db.prepare('DELETE FROM locations WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Location not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
