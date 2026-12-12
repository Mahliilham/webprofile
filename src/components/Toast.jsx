import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function Toast({ toasts, onClose }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        return (
          <div
            key={toast.id}
            className={`toast-item ${isSuccess ? 'toast-success' : 'toast-info'}`}
          >
            {isSuccess ? (
              <CheckCircle2 size={18} color="var(--accent-emerald)" />
            ) : (
              <Info size={18} color="var(--accent-cyan)" />
            )}
            <span style={{ color: 'var(--text-primary)' }}>{toast.message}</span>
            <button
              onClick={() => onClose(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                marginLeft: '0.5rem',
                display: 'flex',
                alignItems: 'center'
              }}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
