import React from 'react';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { ToastProvider } from './hooks/useToast.jsx';
import { ToastViewport } from './components/common/Toast.jsx';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';
import { LoadingSpinner } from './components/common/LoadingSpinner.jsx';
import { ProtectedAdminRoute } from './routes/ProtectedAdminRoute.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { AdminLoginPage } from './pages/AdminLoginPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { BlogPostPage } from './pages/BlogPostPage.jsx';

const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage.jsx').then((module) => ({ default: module.AdminDashboardPage })));

export function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<main className="center-shell"><LoadingSpinner /></main>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboardPage /></ProtectedAdminRoute>} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
          <ToastViewport />
        </AuthProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}
