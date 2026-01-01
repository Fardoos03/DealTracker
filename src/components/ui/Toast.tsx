import type { PropsWithChildren, ReactNode } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';
import clsx from 'clsx';

type Tone = 'success' | 'info' | 'danger';

export interface ToastInput {
  title: string;
  description?: string;
  tone?: Tone;
  action?: ReactNode;
}

interface Toast extends ToastInput {
  id: string;
  tone: Tone;
}

interface ToastContextValue {
  push: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
};

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = ({ title, description, tone = 'success', action }: ToastInput) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const toast: Toast = { id, title, description, tone, action };
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  };

  const value = useMemo(() => ({ push }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:px-0">
        <div className="flex w-full max-w-md flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={clsx(
                'pointer-events-auto rounded-xl border bg-white p-4 shadow-card backdrop-blur',
                toast.tone === 'success' && 'border-emerald-100',
                toast.tone === 'info' && 'border-brand-100',
                toast.tone === 'danger' && 'border-red-100',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{toast.title}</p>
                  {toast.description && (
                    <p className="text-xs text-ink-500">{toast.description}</p>
                  )}
                </div>
                {toast.action}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
};
