import React from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../components/common/Button.jsx';
import { ThemeToggle } from '../components/common/ThemeToggle.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { supabase, getMissingEnvMessage } from '../lib/supabase.js';
import { isValidEmail } from '../lib/validation.js';

export function AdminLoginPage() {
  const router = useRouter();
  const { user, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user && isAdmin) router.replace('/admin');
  }, [isAdmin, loading, router, user]);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('Enter a valid admin email address.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }
    if (!supabase) {
      setError(getMissingEnvMessage());
      return;
    }
    setSubmitting(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError) setError('Login failed. Check your credentials and admin access.');
    setSubmitting(false);
  }

  return (
    <main className="login-page">
      <ThemeToggle className="login-theme-toggle" />
      <form className="login-card" onSubmit={submit} noValidate>
        <p className="section-kicker">Admin</p>
        <h1>Sign in to manage the book site</h1>
        <p>Admin accounts are created manually in Supabase. There is no public registration.</p>
        <label htmlFor="admin-email">Email</label>
        <input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required aria-describedby="login-status" />
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <Button type="submit" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign In'}</Button>
        <p id="login-status" className="form-error" aria-live="polite">{error}</p>
      </form>
    </main>
  );
}
