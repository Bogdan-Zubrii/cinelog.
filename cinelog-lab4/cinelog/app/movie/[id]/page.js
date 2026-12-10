import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tmdb } from '../../../lib/tmdb';
import { db } from '../../../lib/db';
import { getUser } from '../../../lib/auth';
import { addReview, saveEntry } from '../../actions';

export default async function Movie({ params, searchParams }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const movie = await tmdb(`movie/${id}`).catch(() => null);
  if (!movie) return <p>Не вдалося завантажити фільм.</p>;
  const user = await getUser();
  const rows = db.prepare('SELECT r.id, r.score, r.text, u.login FROM reviews r JOIN users u ON u.id = r.user_id WHERE movie_id = ? ORDER BY r.id DESC LIMIT 4 OFFSET ?').all(id, (page - 1) * 3);
  return (
    <>
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>
      {user ? (
        <>
          <form action={saveEntry}>
            <input type="hidden" name="movieId" value={id} />
            <button name="status" value="want">Хочу подивитись</button>
            <button name="status" value="watched">Переглянув</button>
          </form>
          <form action={addReview}>
            <input type="hidden" name="movieId" value={id} />
            <input type="number" name="score" min="1" max="10" required aria-label="Оцінка" placeholder="1–10" />
            <textarea name="text" maxLength={1000} required aria-label="Текст рецензії" />
            <button>Опублікувати</button>
          </form>
        </>
      ) : <p><Link href="/login">Увійдіть</Link>, щоб писати рецензії.</p>}
      <h2>Рецензії</h2>
      {rows.slice(0, 3).map((r) => <p key={r.id}><b>{r.login}</b> ({r.score}/10): {r.text}</p>)}
      {page > 1 && <Link href={`?page=${page - 1}`}>Новіші</Link>}
      {rows.length > 3 && <Link href={`?page=${page + 1}`}>Старіші</Link>}
    </>
  );
}
