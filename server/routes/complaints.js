import express from 'express';
import crypto from 'node:crypto';
import multer from 'multer';
import path from 'node:path';
import { db, uploadsDir } from '../db.js';
import { authenticateToken, authorizeRoles, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '.jpg').toLowerCase();
    const safeExt = ['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `complaint-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype?.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (PNG, JPG, WEBP) are allowed.'));
    }
  },
});

function mapComplaint(row) {
  return {
    id: row.id,
    reporterName: row.reporter_name || '',
    location: row.location,
    category: row.category,
    description: row.description,
    photoUrl: row.photo_url || '',
    reportDate: row.report_date,
    status: row.status,
    priority: row.priority,
    resolutionRemarks: row.resolution_remarks || '',
    isDemo: Boolean(row.is_demo),
    reportedBy: row.reported_by || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get('/', authenticateToken, authorizeRoles('Admin', 'Student'), (_req, res) => {
  const rows = db.prepare('SELECT * FROM complaints ORDER BY created_at DESC').all().map(mapComplaint);
  return res.json(rows);
});

router.post('/', optionalAuth, upload.single('photo'), (req, res) => {
  const {
    reporterName = '',
    location,
    category,
    description,
    reportDate,
  } = req.body || {};

  if (!location?.trim() || !category?.trim() || !description?.trim()) {
    return res.status(400).json({ error: 'Location, Problem Category, and Description are required.' });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const effectiveDate = reportDate?.trim() || now.slice(0, 10);
  const photoUrl = req.file ? `/uploads/${req.file.filename}` : '';

  db.prepare(`
    INSERT INTO complaints (
      id, reporter_name, location, category, description, photo_url,
      report_date, status, priority, resolution_remarks, is_demo, reported_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending', 'Medium', '', 0, ?, ?, ?)
  `).run(
    id,
    String(reporterName).trim(),
    String(location).trim(),
    String(category).trim(),
    String(description).trim(),
    photoUrl,
    effectiveDate,
    req.user?.id || null,
    now,
    now
  );

  const created = db.prepare('SELECT * FROM complaints WHERE id = ?').get(id);
  return res.status(201).json(mapComplaint(created));
});

router.put('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const existing = db.prepare('SELECT * FROM complaints WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Complaint not found.' });
  }

  const {
    status = existing.status,
    priority = existing.priority,
    resolutionRemarks = existing.resolution_remarks,
    location = existing.location,
    category = existing.category,
    description = existing.description,
  } = req.body || {};

  const updatedAt = new Date().toISOString();
  db.prepare(`
    UPDATE complaints
    SET status = ?, priority = ?, resolution_remarks = ?, location = ?, category = ?, description = ?, updated_at = ?
    WHERE id = ?
  `).run(status, priority, String(resolutionRemarks ?? '').trim(), location, category, description, updatedAt, req.params.id);

  const updated = db.prepare('SELECT * FROM complaints WHERE id = ?').get(req.params.id);
  return res.json(mapComplaint(updated));
});

router.delete('/:id', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  const result = db.prepare('DELETE FROM complaints WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Complaint not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
