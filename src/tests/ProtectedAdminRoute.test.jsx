import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProtectedAdminRoute } from '../routes/ProtectedAdminRoute.jsx';

let authState = { user: null, isAdmin: false, loading: false };
const replaceMock = vi.hoisted(() => vi.fn());
vi.mock('../hooks/useAuth.js', () => ({ useAuth: () => authState }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace: replaceMock }) }));

function renderRoute() {
  render(
    <ProtectedAdminRoute>
      <p>Dashboard</p>
    </ProtectedAdminRoute>
  );
}

describe('ProtectedAdminRoute', () => {
  beforeEach(() => {
    replaceMock.mockClear();
  });

  it('redirects unauthenticated users', async () => {
    authState = { user: null, isAdmin: false, loading: false };
    renderRoute();
    expect(screen.getByRole('status', { name: /redirecting to admin login/i })).toBeInTheDocument();
    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith('/admin/login'));
  });

  it('blocks authenticated but unauthorized users', () => {
    authState = { user: { id: 'u1' }, isAdmin: false, loading: false };
    renderRoute();
    expect(screen.getByText('Access not approved')).toBeInTheDocument();
  });

  it('allows approved admins', () => {
    authState = { user: { id: 'u1' }, isAdmin: true, loading: false };
    renderRoute();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
});
