import type { SponsorshipStatus } from '../types/sponsorship';

export const platformOptions = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Blog',
  'Other',
] as const;

export const statusOptions: { value: SponsorshipStatus; label: string }[] = [
  { value: 'AGREED', label: 'Agreed' },
  { value: 'POSTED', label: 'Posted' },
  { value: 'PAID', label: 'Paid' },
];

export const filterOptions = [
  { id: 'all', label: 'All' },
  { id: 'due', label: 'Due soon' },
  { id: 'unpaid', label: 'Unpaid' },
  { id: 'posted', label: 'Posted' },
];
