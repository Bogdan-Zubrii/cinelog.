import { db } from '../../../../lib/db';
import { requireAdmin } from '../../../../lib/auth';

// GET /api/admin/users — список користувачів (лише адмін)
export async function GET() {
  if (!(await requireAdmin())) return Response.json({ error: 'Заборонено' }, { status: 403 });
  return Response.json(db.prepare('SELECT id, login, role, blocked FROM users').all());
}
