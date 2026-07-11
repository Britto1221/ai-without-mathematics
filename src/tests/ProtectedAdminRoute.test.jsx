import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ProtectedAdminRoute } from '../routes/ProtectedAdminRoute.jsx';

let authState = { user: null, isAdmin: false, loading: false };
vi.mock('../hooks/useAuth.js', () => ({ useAuth: () => authState }));

function renderRoute() {
  render(
    <MemoryRouter initialEntries={['/admin']}>
      <Routes>
        <Route path="/admin" element={<ProtectedAdminRoute><p>Dashboard</p></ProtectedAdminRoute>} />
        <Route path="/admin/login" element={<p>Login</p>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedAdminRoute', () => {
  it('redirects unauthenticated users', () => {
    authState = { user: null, isAdmin: false, loading: false };
    renderRoute();
    expect(screen.getByText('Login')).toBeInTheDocument();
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
