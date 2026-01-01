import { create } from 'zustand';
import {
  createSponsorship,
  deleteSponsorship,
  fetchSponsorships,
  setStatus,
  updateSponsorship,
} from '../services/sponsorshipService';
import type {
  Sponsorship,
  SponsorshipPayload,
  SponsorshipStatus,
} from '../types/sponsorship';

interface SponsorshipState {
  sponsorships: Sponsorship[];
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  add: (payload: SponsorshipPayload) => Promise<Sponsorship>;
  update: (id: string, data: Partial<Sponsorship>) => Promise<Sponsorship>;
  updateStatus: (id: string, status: SponsorshipStatus) => Promise<Sponsorship>;
  remove: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export const useSponsorshipStore = create<SponsorshipState>((set, get) => ({
  sponsorships: [],
  loading: false,
  initialized: false,
  initialize: async () => {
    if (get().initialized) return;
    set({ loading: true });
    const items = await fetchSponsorships();
    set({ sponsorships: items, loading: false, initialized: true });
  },
  refresh: async () => {
    set({ loading: true });
    const items = await fetchSponsorships();
    set({ sponsorships: items, loading: false, initialized: true });
  },
  add: async (payload) => {
    const created = await createSponsorship(payload);
    set((state) => ({ sponsorships: [created, ...state.sponsorships] }));
    return created;
  },
  update: async (id, data) => {
    const updated = await updateSponsorship(id, data);
    set((state) => ({
      sponsorships: state.sponsorships.map((item) => (item.id === id ? updated : item)),
    }));
    return updated;
  },
  updateStatus: async (id, status) => {
    const updated = await setStatus(id, status);
    set((state) => ({
      sponsorships: state.sponsorships.map((item) => (item.id === id ? updated : item)),
    }));
    return updated;
  },
  remove: async (id) => {
    await deleteSponsorship(id);
    set((state) => ({
      sponsorships: state.sponsorships.filter((item) => item.id !== id),
    }));
  },
}));
