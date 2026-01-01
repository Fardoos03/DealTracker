import type { SponsorshipStatus } from '../types/sponsorship';

export const statusMeta: Record<
  SponsorshipStatus,
  { label: string; tone: string; dot: string }
> = {
  AGREED: {
    label: 'Agreed',
    tone: 'bg-brand-50 text-brand-700 border-brand-100',
    dot: 'bg-brand-500',
  },
  POSTED: {
    label: 'Posted',
    tone: 'bg-blue-50 text-blue-700 border-blue-100',
    dot: 'bg-blue-500',
  },
  PAID: {
    label: 'Paid',
    tone: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    dot: 'bg-emerald-500',
  },
};
