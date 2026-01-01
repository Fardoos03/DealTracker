import type { SelectHTMLAttributes } from 'react';
import clsx from 'clsx';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Select = ({ label, hint, error, className, children, ...rest }: SelectProps) => {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink-800">
      {label && <span>{label}</span>}
      <div
        className={clsx(
          'relative flex items-center rounded-lg border border-ink-100 bg-white px-3 text-base shadow-inner shadow-ink-50/30',
          error && 'border-red-300 focus-within:border-red-400 focus-within:ring-red-100',
        )}
      >
        <select
          className={clsx(
            'h-12 w-full appearance-none bg-transparent pr-8 text-ink-900 outline-none focus-visible:ring-0',
            className,
          )}
          {...rest}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-3 text-ink-400">▾</span>
      </div>
      {error ? (
        <span className="text-xs font-medium text-red-600">{error}</span>
      ) : (
        hint && <span className="text-xs text-ink-500">{hint}</span>
      )}
    </label>
  );
};
