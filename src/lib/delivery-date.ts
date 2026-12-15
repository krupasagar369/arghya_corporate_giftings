import { startOfDay, startOfToday } from "date-fns";

export const minDeliveryDate = () => startOfToday();

// "2026-12-08" -> local Date at midnight; null when the value is not a real date.
export const parseDeliveryDate = (value: string): Date | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
  return d;
};

// True for today and any later date; past dates are blocked.
export const isDeliveryDateValid = (date: Date): boolean => {
  if (Number.isNaN(date.getTime())) return false;
  return startOfDay(date).getTime() >= startOfDay(minDeliveryDate()).getTime();
};
