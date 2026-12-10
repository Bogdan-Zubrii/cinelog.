'use server';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '../lib/db';
import { createSession, getUser } from '../lib/auth';
import { tmdb } from '../lib/tmdb';

export async function register(form) {
  const login = String(form.get('login'));
  const password = String(form.get('password'));
  if (!/^[A-Za-z0-9_]{3,20}$/.test(login) || password.length < 8 || password.length > 72) redirect('/register?error=format');
  if (db.prepare('SELECT 1 FROM users WHERE login = ?').get(login)) redirect('/register?error=taken');
  const hash = await bcrypt.hash(password, 10);
  const { lastInsertRowid } = db.prepare('INSERT INTO users (login, hash, role) VALUES (?, ?, ?)').run(login, hash, db.prepare('SELECT COUNT(*) AS n FROM users').get().n === 0 ? 'admin' : 'user');
  await createSession(Number(lastInsertRowid));
  redirect('/diary');
}

export async function login(form) {
  const user = db.prepare('SELECT * FROM users WHERE login = ?').get(String(form.get('login')));
  if (user?.blocked) redirect('/login?error=blocked');
  if (!user || !(await bcrypt.compare(String(form.get('password')), user.hash))) redirect('/login?error=wrong');
  await createSession(user.id);
  redirect('/diary');
}

export async function logout() {
  const store = await cookies();
  db.prepare('DELETE FROM sessions WHERE token = ?').run(store.get('session')?.value ?? '');
  store.delete('session');
  redirect('/');
}

export async function toggleTheme(form) {
  (await cookies()).set('theme', form.get('theme') === 'light' ? 'light' : 'dark', { path: '/' });
}

async function context(form) {
  const user = await getUser();
  if (!user) redirect('/login');
  const id = Number(form.get('movieId'));
  if (!Number.isInteger(id) || id < 1) redirect('/');
  return { user, id };
}

export async function addReview(form) {
  const { user, id } = await context(form);
  const score = Number(form.get('score'));
  const text = String(form.get('text')).trim();
  if (!Number.isInteger(score) || score < 1 || score > 10 || !text || text.length > 1000) redirect(`/movie/${id}`);
  const movie = await tmdb(`movie/${id}`);
  db.prepare('INSERT INTO reviews (user_id, movie_id, title, score, text) VALUES (?, ?, ?, ?, ?)').run(user.id, id, movie.title, score, text);
  revalidatePath(`/movie/${id}`);
}

export async function saveEntry(form) {
  const { user, id } = await context(form);
  const status = form.get('status') === 'watched' ? 'watched' : 'want';
  const movie = await tmdb(`movie/${id}`);
  db.prepare('INSERT OR REPLACE INTO entries VALUES (?, ?, ?, ?)').run(user.id, id, movie.title, status);
  redirect('/diary');
}
