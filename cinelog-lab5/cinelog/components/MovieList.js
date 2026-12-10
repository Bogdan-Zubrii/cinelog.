import MovieCard from './MovieCard';
export default function MovieList({ movies }) {
  return <div className="grid">{movies.map((m) => <MovieCard key={m.id} movie={m} />)}</div>;
}
