import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient.jsx';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard | AI Without Mathematics',
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
