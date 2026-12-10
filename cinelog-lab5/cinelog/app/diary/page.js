import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db } from '../../lib/db';
import { getUser } from '../../lib/auth';

export default async function Diary() {
  const user = await getUser();
  if (!user) redirect('/login');
  const rows = db.prepare('SELECT * FROM entries WHERE user_id = ?').all(user.id);
  return (
    <>
      <h1>Мій щоденник</h1>
      <p><a href="/api/entries/export" download>Скачати CSV</a></p>
      <table>
        <thead><tr><th>Фільм</th><th>Статус</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.movie_id}><td><Link href={`/movie/${r.movie_id}`}>{r.title}</Link></td><td>{r.status === 'watched' ? 'Переглянув' : 'Хочу подивитись'}</td></tr>
        ))}</tbody>
      </table>
      {!rows.length && <p>Поки порожньо. Знайдіть фільм у пошуку.</p>}
    </>
  );
}
