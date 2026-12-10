import { db } from '../../../../../lib/db';
import { requireAdmin } from '../../../../../lib/auth';

// DELETE /api/admin/reviews/5
export async function DELETE(request, { params }) {
  if (!(await requireAdmin())) return Response.json({ error: 'Заборонено' }, { status: 403 });
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return Response.json({ error: 'Невірний id' }, { status: 400 });
  db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
  return Response.json({ ok: true });
}
