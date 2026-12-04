import { redirect } from 'next/navigation';
import { AdminDashboardClient } from '../../components/AdminDashboardClient';
import { getAdminSession } from '../../lib/adminAuth';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  return <AdminDashboardClient adminEmail={session.email} />;
}
