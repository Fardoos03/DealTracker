import type { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const Chip = ({ active, className, children, ...rest }: ChipProps) => {
  return (
    <button
      className={clsx(
        'rounded-full border px-3 py-2 text-sm font-semibold transition',
        active
          ? 'border-brand-200 bg-brand-50 text-brand-700'
          : 'border-ink-100 bg-white text-ink-700 hover:border-brand-200 hover:text-brand-700',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
