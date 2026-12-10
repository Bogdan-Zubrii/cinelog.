import { cookies } from 'next/headers';
import { randomBytes } from 'node:crypto';
import { db } from './db';

const WEEK = 7 * 24 * 3600;

export async function getUser() {
  const token = (await cookies()).get('session')?.value;
  if (!token) return null;
  return db.prepare('SELECT u.id, u.login FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?').get(token, Date.now()) ?? null;
}

export async function createSession(userId) {
  const token = randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(token, userId, Date.now() + WEEK * 1000);
  (await cookies()).set('session', token, { httpOnly: true, sameSite: 'lax', maxAge: WEEK, path: '/' });
}
