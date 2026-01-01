import type { PropsWithChildren, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';

interface ModalProps extends PropsWithChildren {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  actions?: ReactNode;
}

export const Modal = ({ open, title, description, onClose, actions, children }: ModalProps) => {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/40 px-4 pb-8 pt-16 sm:items-center sm:px-6">
      <div className="w-full max-w-lg rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink-400">
              Confirm action
            </p>
            <h3 className="text-xl font-semibold text-ink-900">{title}</h3>
            {description && <p className="mt-1 text-sm text-ink-500">{description}</p>}
          </div>
          <button
            aria-label="Close"
            className="rounded-full p-2 text-ink-500 transition hover:bg-ink-50"
            onClick={onClose}
          >
            ✕
          </button>
        </header>
        <div className="space-y-4 text-ink-800">{children}</div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          {actions}
        </div>
      </div>
    </div>,
    document.body,
  );
};
