import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
export function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.session || req.headers.authorization?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Authentication required.' });
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Your session has expired.' }); }
}
export function requireAdmin(req, res, next) { return requireAuth(req, res, async () => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Administrator access required.' })); }
export async function audit(userId, action, entity, entityId, result, req) { await query('INSERT INTO audit_logs (user_id, action, entity, entity_id, result, ip_address, user_agent) VALUES ($1,$2,$3,$4,$5,$6,$7)', [userId || null, action, entity || null, entityId || null, result, req.ip, req.get('user-agent')]); }
