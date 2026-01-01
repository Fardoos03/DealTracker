import clsx from 'clsx';
import type { SponsorshipStatus } from '../../types/sponsorship';
import { statusMeta } from '../../utils/status';

interface BadgeProps {
  status?: SponsorshipStatus;
  children?: string;
  tone?: 'neutral';
}

export const Badge = ({ status, children, tone = 'neutral' }: BadgeProps) => {
  if (status) {
    const meta = statusMeta[status];
    return (
      <span
        className={clsx(
          'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold',
          meta.tone,
        )}
      >
        <span className={clsx('h-2 w-2 rounded-full', meta.dot)} />
        {meta.label}
      </span>
    );
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold',
        tone === 'neutral' && 'border-ink-100 bg-ink-50 text-ink-700',
      )}
    >
      {children}
    </span>
  );
};
