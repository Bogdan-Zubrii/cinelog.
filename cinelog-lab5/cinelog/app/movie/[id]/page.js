import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tmdb } from '../../../lib/tmdb';
import { db } from '../../../lib/db';
import ReviewList from '../../../components/ReviewList';
import { getUser } from '../../../lib/auth';
import { addReview, saveEntry } from '../../actions';

export default async function Movie({ params }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const movie = await tmdb(`movie/${id}`).catch(() => null);
  if (!movie) return <p>Не вдалося завантажити фільм.</p>;
  const user = await getUser();
  const latest = db.prepare('SELECT MAX(id) AS id FROM reviews WHERE movie_id = ?').get(id).id;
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
      <ReviewList key={latest} movieId={id} />
    </>
  );
}
