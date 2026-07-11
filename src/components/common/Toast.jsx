import React from 'react';
import { useToast } from '../../hooks/useToast.jsx';

export function ToastViewport() {
  const { toasts, removeToast } = useToast();
  return (
    <div className="toast-viewport" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div className={`toast toast-${toast.type}`} key={toast.id}>
          <span>{toast.message}</span>
          <button type="button" onClick={() => removeToast(toast.id)} aria-label="Dismiss notification">×</button>
        </div>
      ))}
    </div>
  );
}
