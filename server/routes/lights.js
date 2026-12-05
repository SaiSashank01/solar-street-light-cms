import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

function mapLight(row) {
  return {
    id: row.id,
    lightCode: row.light_code,
    location: row.location,
    villageName: row.village_name,
    lightType: row.light_type,
    workingStatus: row.working_status,
    installationDate: row.installation_date || '',
    batteryStatus: row.battery_status || 'N/A',
    maintenanceStatus: row.maintenance_status,
    description: row.description || '',
    isDemo: Boolean(row.is_demo),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get('/', authenticateToken, authorizeRoles('Admin', 'Student'), (_req, res) => {
  const rows = db.prepare('SELECT * FROM street_lights ORDER BY created_at DESC').all().map(mapLight);
  return res.json(rows);
});

router.post('/', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const {
    lightCode,
    location,
    villageName = 'Bhogapuram',
    lightType,
    workingStatus,
    installationDate = '',
    batteryStatus = 'N/A',
    maintenanceStatus = 'Up to Date',
    description = '',
  } = req.body || {};

  if (!lightCode?.trim() || !location?.trim() || !lightType || !workingStatus) {
    return res.status(400).json({
      error: 'Street Light ID, Location, Light Type, and Working Status are required.',
    });
  }

  const duplicate = db.prepare('SELECT id FROM street_lights WHERE light_code = ?').get(lightCode.trim());
  if (duplicate) {
    return res.status(409).json({ error: `Street Light ID "${lightCode.trim()}" already exists.` });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO street_lights (
      id, light_code, location, village_name, light_type, working_status,
      installation_date, battery_status, maintenance_status, description, is_demo, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
  `).run(
    id,
    lightCode.trim(),
    location.trim(),
    String(villageName).trim() || 'Bhogapuram',
    lightType,
    workingStatus,
    installationDate,
    lightType === 'Solar' ? batteryStatus || 'Good' : 'N/A',
    maintenanceStatus,
    String(description).trim(),
    now,
    now
  );

  const created = db.prepare('SELECT * FROM street_lights WHERE id = ?').get(id);
  return res.status(201).json(mapLight(created));
});

router.put('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const existing = db.prepare('SELECT * FROM street_lights WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Street light record not found.' });
  }

  const {
    lightCode = existing.light_code,
    location = existing.location,
    villageName = existing.village_name,
    lightType = existing.light_type,
    workingStatus = existing.working_status,
    installationDate = existing.installation_date,
    batteryStatus = existing.battery_status,
    maintenanceStatus = existing.maintenance_status,
    description = existing.description,
  } = req.body || {};

  if (!String(lightCode).trim() || !String(location).trim()) {
    return res.status(400).json({ error: 'Street Light ID and Location cannot be empty.' });
  }

  const duplicate = db
    .prepare('SELECT id FROM street_lights WHERE light_code = ? AND id != ?')
    .get(String(lightCode).trim(), req.params.id);
  if (duplicate) {
    return res.status(409).json({ error: `Street Light ID "${String(lightCode).trim()}" already exists.` });
  }

  const updatedAt = new Date().toISOString();
  db.prepare(`
    UPDATE street_lights
    SET light_code = ?, location = ?, village_name = ?, light_type = ?, working_status = ?,
        installation_date = ?, battery_status = ?, maintenance_status = ?, description = ?, updated_at = ?
    WHERE id = ?
  `).run(
    String(lightCode).trim(),
    String(location).trim(),
    String(villageName).trim() || 'Bhogapuram',
    lightType,
    workingStatus,
    installationDate,
    lightType === 'Solar' ? batteryStatus : 'N/A',
    maintenanceStatus,
    String(description).trim(),
    updatedAt,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM street_lights WHERE id = ?').get(req.params.id);
  return res.json(mapLight(updated));
});

router.delete('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const result = db.prepare('DELETE FROM street_lights WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Street light record not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
