import { db } from '../../../lib/db';

// GET /api/reviews?movieId=550&page=1 — JSON з рецензіями по 5 штук
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const byMovie = params.has('movieId');
  const movieId = Number(params.get('movieId'));
  const page = Number(params.get('page') ?? 1);
  if ((byMovie && !Number.isInteger(movieId)) || !Number.isInteger(page) || page < 1) {
    return Response.json({ error: 'Невірні параметри' }, { status: 400 });
  }
  const rows = db.prepare(`SELECT r.id, r.movie_id, r.title, r.score, r.text, u.login FROM reviews r JOIN users u ON u.id = r.user_id ${byMovie ? 'WHERE r.movie_id = ?' : ''} ORDER BY r.id DESC LIMIT 6 OFFSET ?`)
    .all(...(byMovie ? [movieId] : []), (page - 1) * 5);
  return Response.json({ reviews: rows.slice(0, 5), hasMore: rows.length > 5 });
}
