import { redirect } from 'next/navigation';
import { requireAdmin } from '../../lib/auth';
import AdminPanel from '../../components/AdminPanel';

export default async function Admin() {
  if (!(await requireAdmin())) redirect('/');
  return (<><h1>Адмінка</h1><AdminPanel /></>);
}
