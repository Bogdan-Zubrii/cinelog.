import MovieList from '../components/MovieList';
import { tmdb } from '../lib/tmdb';
import { db } from '../lib/db';

export default async function Home() {
  const reviews = db.prepare('SELECT r.id, r.title, r.score, u.login FROM reviews r JOIN users u ON u.id = r.user_id ORDER BY r.id DESC LIMIT 5').all();
  const popular = await tmdb('movie/popular').catch(() => null);
  return (
    <>
      <h1>Свіжі рецензії</h1>
      <ul>{reviews.map((r) => <li key={r.id}>{r.login}: «{r.title}», {r.score}/10</li>)}</ul>
      {!reviews.length && <p>Рецензій ще немає.</p>}
      <h2>Популярні фільми</h2>
      {popular ? <MovieList movies={popular.results.slice(0, 10)} /> : <p>TMDB тимчасово недоступний.</p>}
    </>
  );
}
