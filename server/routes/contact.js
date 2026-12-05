import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, authorizeRoles('Admin'), (_req, res) => {
  const rows = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  return res.json(rows);
});

router.post('/', (req, res) => {
  const { name, email = '', phone = '', subject, message } = req.body || {};
  if (!name?.trim() || !subject?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, subject, and message are required.' });
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  db.prepare(
    'INSERT INTO contact_messages (id, name, email, phone, subject, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, name.trim(), String(email).trim(), String(phone).trim(), subject.trim(), message.trim(), createdAt);

  return res.status(201).json({ id, name: name.trim(), subject: subject.trim(), createdAt });
});

export default router;
