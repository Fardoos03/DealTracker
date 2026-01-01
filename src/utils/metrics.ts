import type { Sponsorship } from '../types/sponsorship';
import { formatDate, isDueThisWeek, isDueToday, isThisMonth } from './date';

export const buildMetrics = (sponsorships: Sponsorship[]) => {
  const dueToday = sponsorships.filter((item) => isDueToday(item.deadlineISO));
  const dueThisWeek = sponsorships.filter((item) => isDueThisWeek(item.deadlineISO));
  const unpaid = sponsorships.filter((item) => item.status !== 'PAID');
  const monthlyEarnings = sponsorships
    .filter((item) => item.status === 'PAID' && isThisMonth(item.updatedAtISO))
    .reduce((sum, item) => sum + item.price, 0);

  const upcoming = [...sponsorships]
    .filter((item) => item.status !== 'PAID')
    .sort(
      (a, b) => new Date(a.deadlineISO).getTime() - new Date(b.deadlineISO).getTime(),
    )
    .slice(0, 5);

  return {
    dueToday,
    dueThisWeek,
    unpaid,
    monthlyEarnings,
    upcoming,
  };
};

export const buildTimelineCopy = (deadlineISO: string) => {
  const dateLabel = formatDate(deadlineISO);
  if (isDueToday(deadlineISO)) return `Due today • ${dateLabel}`;
  if (isDueThisWeek(deadlineISO)) return `Due this week • ${dateLabel}`;
  return `Due ${dateLabel}`;
};
