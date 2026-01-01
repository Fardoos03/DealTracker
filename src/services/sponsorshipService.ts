import type {
  Sponsorship,
  SponsorshipPayload,
  SponsorshipStatus,
} from '../types/sponsorship';
import { readJson, writeJson } from '../utils/storage';

const STORAGE_KEY = 'dt_sponsorships';

const withLatency = async <T>(value: T, delay = 180) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), delay));

const makeFutureISO = (daysFromNow: number, hour = 10) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const seed: Sponsorship[] = [
  {
    id: 'seed-1',
    brandName: 'Lumen Skincare',
    platform: 'Instagram',
    deliverable: '1 Reel + 3 Stories',
    deadlineISO: makeFutureISO(1, 12),
    price: 1200,
    currency: 'USD',
    status: 'AGREED',
    notes: 'Feature the morning routine, link in bio for 48h.',
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    brandName: 'Northpeak Coffee',
    platform: 'YouTube',
    deliverable: '60s mid-roll mention',
    deadlineISO: makeFutureISO(3, 9),
    price: 950,
    currency: 'USD',
    status: 'POSTED',
    notes: 'Add custom URL overlay, CTA to pre-order kit.',
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
  },
  {
    id: 'seed-3',
    brandName: 'Velo Fit',
    platform: 'TikTok',
    deliverable: '1 TikTok + 2 Stories',
    deadlineISO: makeFutureISO(6, 15),
    price: 1400,
    currency: 'USD',
    status: 'PAID',
    notes: 'Highlight quick warm-up sequence.',
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
  },
];

const ensureStore = () => {
  const existing = readJson<Sponsorship[]>(STORAGE_KEY, []);
  if (!existing || existing.length === 0) {
    writeJson(STORAGE_KEY, seed);
    return seed;
  }
  return existing;
};

const persist = (items: Sponsorship[]) => {
  writeJson(STORAGE_KEY, items);
  return items;
};

export const fetchSponsorships = async () => {
  const items = ensureStore();
  return withLatency(items);
};

export const createSponsorship = async (payload: SponsorshipPayload) => {
  const existing = ensureStore();
  const now = new Date().toISOString();
  const sponsorship: Sponsorship = {
    ...payload,
    id: crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}`,
    status: payload.status ?? 'AGREED',
    createdAtISO: now,
    updatedAtISO: now,
  };
  const next = [sponsorship, ...existing];
  persist(next);
  return withLatency(sponsorship);
};

export const updateSponsorship = async (
  id: string,
  update: Partial<Sponsorship> = {},
) => {
  const items = ensureStore();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error('Sponsorship not found');
  }
  const now = new Date().toISOString();
  const updated: Sponsorship = { ...items[index], ...update, updatedAtISO: now };
  items[index] = updated;
  persist(items);
  return withLatency(updated);
};

export const deleteSponsorship = async (id: string) => {
  const items = ensureStore();
  const filtered = items.filter((item) => item.id !== id);
  persist(filtered);
  return withLatency(true);
};

export const setStatus = async (id: string, status: SponsorshipStatus) => {
  return updateSponsorship(id, { status });
};
