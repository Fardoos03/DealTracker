import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = ({ label, hint, error, className, ...rest }: InputProps) => {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink-800">
      {label && <span>{label}</span>}
      <input
        className={clsx(
          'h-12 rounded-lg border border-ink-100 bg-white px-3 text-base font-normal text-ink-900 shadow-inner shadow-ink-50/30 outline-none transition focus:border-brand-300 focus:ring-2 focus:ring-brand-100',
          error && 'border-red-300 focus:border-red-400 focus:ring-red-100',
          className,
        )}
        {...rest}
      />
      {error ? (
        <span className="text-xs font-medium text-red-600">{error}</span>
      ) : (
        hint && <span className="text-xs text-ink-500">{hint}</span>
      )}
    </label>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const TextArea = ({ label, hint, error, className, ...rest }: TextAreaProps) => {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink-800">
      {label && <span>{label}</span>}
      <textarea
        className={clsx(
          'min-h-[120px] rounded-lg border border-ink-100 bg-white px-3 py-3 text-base font-normal text-ink-900 shadow-inner shadow-ink-50/30 outline-none transition focus:border-brand-300 focus:ring-2 focus:ring-brand-100',
          error && 'border-red-300 focus:border-red-400 focus:ring-red-100',
          className,
        )}
        {...rest}
      />
      {error ? (
        <span className="text-xs font-medium text-red-600">{error}</span>
      ) : (
        hint && <span className="text-xs text-ink-500">{hint}</span>
      )}
    </label>
  );
};
