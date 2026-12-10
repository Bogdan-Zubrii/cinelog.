'use client';
import { useEffect, useState } from 'react';
import { getJson } from '../lib/api';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState('');

  async function load() {
    try {
      setUsers(await getJson('/api/admin/users'));
      setReviews((await getJson('/api/reviews?page=1')).reviews);
    } catch (e) {
      setError(e.message);
    }
  }

  async function send(url, method, body) {
    const response = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
    if (!response.ok) setError(`Помилка: ${response.status}`);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <>
      {error && <p className="error" role="alert">{error}</p>}
      <h2>Користувачі</h2>
      <ul>{users.map((u) => (
        <li key={u.id}>{u.login} ({u.role}){u.blocked ? ', заблоковано' : ''}{' '}
          {u.role !== 'admin' && <button onClick={() => send(`/api/admin/users/${u.id}`, 'PATCH', { blocked: !u.blocked })}>{u.blocked ? 'Розблокувати' : 'Заблокувати'}</button>}
        </li>
      ))}</ul>
      <h2>Останні рецензії</h2>
      <ul>{reviews.map((r) => (
        <li key={r.id}>{r.login}: «{r.title}», {r.score}/10 — {r.text}{' '}
          <button onClick={() => send(`/api/admin/reviews/${r.id}`, 'DELETE')}>Видалити</button>
        </li>
      ))}</ul>
    </>
  );
}
