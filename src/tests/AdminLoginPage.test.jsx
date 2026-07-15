import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AdminLoginPage } from '../pages/AdminLoginPage.jsx';
import { ThemeProvider } from '../contexts/ThemeContext.jsx';

const replaceMock = vi.hoisted(() => vi.fn());
vi.mock('../hooks/useAuth.js', () => ({ useAuth: () => ({ user: null, isAdmin: false, loading: false }) }));
vi.mock('../lib/supabase.js', () => ({ supabase: null, getMissingEnvMessage: () => 'Missing env' }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace: replaceMock }) }));

describe('AdminLoginPage', () => {
  it('validates login form', async () => {
    render(<ThemeProvider><AdminLoginPage /></ThemeProvider>);
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(screen.getByText(/valid admin email/i)).toBeInTheDocument();
  });
});
