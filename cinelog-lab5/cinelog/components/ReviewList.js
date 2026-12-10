'use client';
import { useEffect, useState } from 'react';
import { getJson } from '../lib/api';

export default function ReviewList({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(0);
  const [more, setMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadNext() {
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      const data = await getJson(`/api/reviews?movieId=${movieId}&page=${page + 1}`);
      setReviews((old) => [...old, ...data.reviews]);
      setMore(data.hasMore);
      setPage(page + 1);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }

  useEffect(() => { loadNext(); }, []);

  return (
    <>
      {reviews.map((r) => <p key={r.id}><b>{r.login}</b> ({r.score}/10): {r.text}</p>)}
      {!reviews.length && !loading && !error && <p>Рецензій ще немає.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {more && <button onClick={loadNext} disabled={loading}>{loading ? 'Завантаження…' : 'Ще рецензії'}</button>}
    </>
  );
}
