import Link from 'next/link';

export default function MovieCard({ movie }) {
  return (
    <article className="card">
      {movie.poster_path
        ? <img src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} alt={`Постер: ${movie.title}`} />
        : <div className="empty">Немає постера</div>}
      <h3><Link href={`/movie/${movie.id}`}>{movie.title}</Link></h3>
      <p>{movie.release_date?.slice(0, 4)} рік, оцінка {movie.vote_average?.toFixed(1)}</p>
    </article>
  );
}
