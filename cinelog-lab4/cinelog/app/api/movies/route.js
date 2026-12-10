import { tmdb } from '../../../lib/tmdb';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const page = searchParams.get('page') || '1';
  try {
    return Response.json(await tmdb(query ? 'search/movie' : 'movie/popular', query ? { query, page } : { page }));
  } catch {
    return Response.json({ error: 'TMDB недоступний' }, { status: 502 });
  }
}
