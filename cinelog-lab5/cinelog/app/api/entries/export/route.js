import { db } from '../../../../lib/db';
import { getUser } from '../../../../lib/auth';

const cell = (value) => `"${String(value).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;

// GET /api/entries/export — CSV зі щоденником
export async function GET() {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Потрібен вхід' }, { status: 401 });
  const rows = db.prepare('SELECT title, status FROM entries WHERE user_id = ?').all(user.id);
  const csv = ['title,status', ...rows.map((r) => `${cell(r.title)},${cell(r.status)}`)].join('\n');
  return new Response('\uFEFF' + csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="diary.csv"' } });
}
