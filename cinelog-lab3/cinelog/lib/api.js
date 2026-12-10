export async function getJson(url) {
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  } catch (error) {
    throw new Error(error.name === 'TimeoutError' ? 'Сервер не відповів за 8 секунд' : 'Немає з’єднання із сервером');
  }
  if (!response.ok) throw new Error(`Помилка запиту: ${response.status}`);
  return response.json();
}

export function movieUrl(query, page) {
  const params = new URLSearchParams({ api_key: process.env.NEXT_PUBLIC_TMDB_KEY, language: 'uk-UA', page });
  if (query) params.set('query', query);
  return `https://api.themoviedb.org/3/${query ? 'search/movie' : 'movie/popular'}?${params}`;
}
