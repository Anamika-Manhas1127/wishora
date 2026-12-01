import { createHash } from 'node:crypto';

export function requireOwner(req, res, next) {
  const key = req.get('x-owner-key');
  if (!key || key.length > 100) {
    return res.status(401).json({ message: 'A Wishora owner key is required to manage saved cards.' });
  }
  req.ownerKeyHash = createHash('sha256').update(key).digest('hex');
  next();
}
