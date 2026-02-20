import { differenceInDays, parseISO, format, isValid } from 'date-fns';

export function getDaysUntil(dateStr: string): number {
  const date = parseISO(dateStr);
  return differenceInDays(date, new Date());
}

export function formatDeadline(dateStr: string): string {
  const date = parseISO(dateStr);
  if (!isValid(date)) return '';
  return format(date, 'MMM d, yyyy');
}

export function deadlineUrgency(dateStr: string): 'overdue' | 'urgent' | 'soon' | 'normal' {
  const days = getDaysUntil(dateStr);
  if (days < 0) return 'overdue';
  if (days <= 3) return 'urgent';
  if (days <= 14) return 'soon';
  return 'normal';
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}
