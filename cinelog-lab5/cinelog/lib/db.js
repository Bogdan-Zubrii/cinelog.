import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync('data.db');
db.exec(`
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, login TEXT UNIQUE, hash TEXT, role TEXT DEFAULT 'user');
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER, expires INTEGER);
CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY, user_id INTEGER, movie_id INTEGER, title TEXT, score INTEGER, text TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS entries (user_id INTEGER, movie_id INTEGER, title TEXT, status TEXT, PRIMARY KEY (user_id, movie_id));
`);
try { db.exec('ALTER TABLE users ADD COLUMN blocked INTEGER DEFAULT 0'); } catch {}
