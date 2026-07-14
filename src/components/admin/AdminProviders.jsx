'use client';

import React from 'react';
import { AuthProvider } from '../../contexts/AuthContext.jsx';
import { ToastViewport } from '../common/Toast.jsx';
import { ToastProvider } from '../../hooks/useToast.jsx';

export function AdminProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>{children}</AuthProvider>
      <ToastViewport />
    </ToastProvider>
  );
}
