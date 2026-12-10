'use client';
import { useEffect, useRef, useState } from 'react';
import { getJson, movieUrl } from '../lib/api';
import SearchBar from './SearchBar';
import MovieList from './MovieList';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const MAX_PAGES = 3; // стільки сторінок тримаємо в DOM

export default function MovieSearch() {
  const [pages, setPages] = useState([]);
  const [total, setTotal] = useState(1);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(null);
  const query = useRef('');
  const busy = useRef(false);
  const top = useRef(null);
  const bottom = useRef(null);

  async function load(number, mode) {
    if (busy.current) return; // не даємо запустити два запити одночасно
    busy.current = true;
    setLoading(true);
    setFailed(null);
    try {
      const data = await getJson(movieUrl(query.current, number));
      const page = { number, movies: data.results };
      setTotal(Math.min(data.total_pages, 500));
      setPages((old) => {
        if (mode === 'next') return [...old, page].slice(-MAX_PAGES);
        if (mode === 'previous') return [page, ...old].slice(0, MAX_PAGES);
        return [page];
      });
    } catch (error) {
      setFailed({ text: error.message, number, mode });
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  useEffect(() => { load(1, 'new'); }, []);

  useEffect(() => {
    if (!pages.length || failed) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        const first = pages[0].number;
        const last = pages[pages.length - 1].number;
        if (e.target === bottom.current && last < total) load(last + 1, 'next');
        if (e.target === top.current && first > 1) load(first - 1, 'previous');
      });
    });
    observer.observe(top.current);
    observer.observe(bottom.current);
    return () => observer.disconnect();
  }, [pages, total, failed]);

  function search(text) {
    if (busy.current) return;
    query.current = text;
    setPages([]);
    load(1, 'new');
  }

  return (
    <>
      <h1>Пошук фільмів</h1>
      <SearchBar onSearch={search} disabled={loading} />
      <div ref={top} className="sentinel" />
      {pages.map((p) => <MovieList key={p.number} movies={p.movies} />)}
      {pages[0]?.movies.length === 0 && <p>Нічого не знайдено.</p>}
      {loading && <Loader />}
      {failed && <ErrorMessage text={failed.text} onRetry={() => load(failed.number, failed.mode)} />}
      <div ref={bottom} className="sentinel" />
    </>
  );
}
