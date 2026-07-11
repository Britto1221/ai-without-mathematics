import React from 'react';
import { Navigate } from 'react-router-dom';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { useAuth } from '../hooks/useAuth.js';

export function ProtectedAdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <main className="center-shell"><LoadingSpinner label="Checking admin session" /></main>;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (!isAdmin) return <main className="center-shell"><div className="empty-state"><h1>Access not approved</h1><p>Your account is authenticated but has not been added to the admin allowlist.</p></div></main>;
  return children;
}
