import jwt from 'jsonwebtoken';

export function createSessionToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

export function verifySessionToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}


