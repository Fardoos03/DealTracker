import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft';
type Size = 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  className,
  disabled,
  ...rest
}: PropsWithChildren<ButtonProps>) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  const variants: Record<Variant, string> = {
    primary:
      'bg-brand-600 text-white shadow-soft hover:bg-brand-700 focus-visible:outline-brand-500 active:scale-[0.99]',
    secondary:
      'bg-ink-900 text-white hover:bg-ink-800 focus-visible:outline-ink-700 active:scale-[0.99]',
    soft:
      'bg-brand-50 text-brand-700 border border-brand-100 hover:bg-brand-100 focus-visible:outline-brand-300',
    ghost:
      'bg-white text-ink-900 border border-ink-100 hover:border-brand-200 hover:text-brand-700 focus-visible:outline-brand-300',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600 active:scale-[0.99]',
  };
  const sizes: Record<Size, string> = {
    md: 'h-12 px-4 text-sm',
    sm: 'h-10 px-3 text-sm',
  };

  return (
    <button
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        disabled && 'opacity-60 cursor-not-allowed',
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <span className="h-2 w-2 animate-ping rounded-full bg-current" />}
      {children}
    </button>
  );
};
