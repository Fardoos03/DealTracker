import type { PropsWithChildren, ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps extends PropsWithChildren {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export const Card = ({ title, subtitle, action, className, children }: CardProps) => {
  return (
    <section
      className={clsx(
        'rounded-xl border border-ink-100 bg-white p-4 shadow-card transition hover:-translate-y-[1px]',
        className,
      )}
    >
      {(title || subtitle || action) && (
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && <h3 className="text-base font-semibold text-ink-900">{title}</h3>}
            {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
};
