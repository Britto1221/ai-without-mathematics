'use client';

import React from 'react';
import { AdminDashboardPage } from '../../pages/AdminDashboardPage.jsx';
import { ProtectedAdminRoute } from '../../routes/ProtectedAdminRoute.jsx';
import { AdminProviders } from './AdminProviders.jsx';

export function AdminDashboardClient() {
  return (
    <AdminProviders>
      <ProtectedAdminRoute>
        <AdminDashboardPage />
      </ProtectedAdminRoute>
    </AdminProviders>
  );
}
