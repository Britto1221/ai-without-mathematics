import React from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { useAuth } from '../hooks/useAuth.js';

export function ProtectedAdminRoute({ children }) {
  const router = useRouter();
  const { user, isAdmin, loading } = useAuth();
  useEffect(() => {
    if (!loading && !user) router.replace('/admin/login');
  }, [loading, router, user]);
  if (loading) return <main className="center-shell"><LoadingSpinner label="Checking admin session" /></main>;
  if (!user) return <main className="center-shell"><LoadingSpinner label="Redirecting to admin login" /></main>;
  if (!isAdmin) return <main className="center-shell"><div className="empty-state"><h1>Access not approved</h1><p>Your account is authenticated but has not been added to the admin allowlist.</p></div></main>;
  return children;
}
