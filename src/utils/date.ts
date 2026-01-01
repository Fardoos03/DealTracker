import {
  addDays,
  endOfDay,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  parseISO,
  startOfDay,
} from 'date-fns';

export const formatDate = (isoString: string, withYear = false) => {
  const date = parseISO(isoString);
  return format(date, withYear ? 'MMM d, yyyy' : 'MMM d');
};

export const formatDateTime = (isoString: string) => {
  const date = parseISO(isoString);
  return format(date, 'MMM d, yyyy • HH:mm');
};

export const isDueToday = (isoString: string) => {
  const date = parseISO(isoString);
  return isSameDay(date, new Date());
};

export const isDueThisWeek = (isoString: string) => {
  const date = parseISO(isoString);
  const now = new Date();
  return isWithinInterval(date, { start: startOfDay(now), end: endOfDay(addDays(now, 7)) });
};

export const isUpcoming = (isoString: string) => {
  const date = parseISO(isoString);
  return isAfter(date, startOfDay(new Date()));
};

export const isPast = (isoString: string) => {
  const date = parseISO(isoString);
  return isBefore(date, startOfDay(new Date()));
};

export const isThisMonth = (isoString: string) => {
  const date = parseISO(isoString);
  return isSameMonth(date, new Date());
};
