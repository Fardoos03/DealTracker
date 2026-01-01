export type SponsorshipStatus = 'AGREED' | 'POSTED' | 'PAID';

export type CurrencyCode = 'USD' | 'DKK';

export interface Sponsorship {
  id: string;
  brandName: string;
  platform: 'Instagram' | 'TikTok' | 'YouTube' | 'Blog' | 'Other';
  deliverable: string;
  deadlineISO: string;
  price: number;
  currency: CurrencyCode;
  status: SponsorshipStatus;
  notes?: string;
  createdAtISO: string;
  updatedAtISO: string;
}

export type SponsorshipPayload = Omit<
  Sponsorship,
  'id' | 'createdAtISO' | 'updatedAtISO' | 'status'
> & {
  status?: SponsorshipStatus;
};
