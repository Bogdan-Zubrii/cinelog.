import { db } from '../../../../../lib/db';
import { requireAdmin } from '../../../../../lib/auth';

// PATCH /api/admin/users/5 з тілом {"blocked": true}
export async function PATCH(request, { params }) {
  const admin = await requireAdmin();
  if (!admin) return Response.json({ error: 'Заборонено' }, { status: 403 });
  const id = Number((await params).id);
  const body = await request.json().catch(() => ({}));
  if (!Number.isInteger(id) || typeof body.blocked !== 'boolean' || id === admin.id) {
    return Response.json({ error: 'Невірний запит' }, { status: 400 });
  }
  db.prepare('UPDATE users SET blocked = ? WHERE id = ?').run(body.blocked ? 1 : 0, id);
  return Response.json({ ok: true });
}
