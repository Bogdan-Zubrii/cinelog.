export async function tmdb(path, params = {}) {
  const query = new URLSearchParams({ ...params, api_key: process.env.TMDB_KEY, language: 'uk-UA' });
  const response = await fetch(`https://api.themoviedb.org/3/${path}?${query}`, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`TMDB: ${response.status}`);
  return response.json();
}
