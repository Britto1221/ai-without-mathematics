'use client';

import React from 'react';
import { AdminLoginPage } from '../../pages/AdminLoginPage.jsx';
import { AdminProviders } from './AdminProviders.jsx';

export function AdminLoginClient() {
  return (
    <AdminProviders>
      <AdminLoginPage />
    </AdminProviders>
  );
}
