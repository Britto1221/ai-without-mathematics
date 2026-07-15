import type { Metadata } from 'next';
import { AdminLoginClient } from '@/components/admin/AdminLoginClient.jsx';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Login | AI Without Mathematics',
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminLoginRoute() {
  return <AdminLoginClient />;
}
