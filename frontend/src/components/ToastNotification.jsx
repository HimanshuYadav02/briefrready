import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ToastNotification({ toasts }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.type === 'error' ? 'toast-error' : ''}`}
          role="status"
        >
          {toast.type === 'error' ? (
            <AlertCircle size={18} color="#FB7185" />
          ) : (
            <CheckCircle2 size={18} color="#2DD4BF" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
