'use client';

import { getDaysUntil, formatDeadline, deadlineUrgency } from '@/lib/utils';

export default function DeadlineBadge({ deadline }: { deadline: string }) {
  const days = getDaysUntil(deadline);
  const urgency = deadlineUrgency(deadline);

  const styles = {
    overdue: 'bg-red-50 text-red-700 border border-red-200',
    urgent:  'bg-orange-50 text-orange-700 border border-orange-200',
    soon:    'bg-yellow-50 text-yellow-700 border border-yellow-200',
    normal:  'bg-gray-50 text-gray-600 border border-gray-200',
  };

  const label =
    urgency === 'overdue'
      ? `${Math.abs(days)}d overdue`
      : days === 0
      ? 'Due today'
      : days === 1
      ? 'Due tomorrow'
      : `${days}d left`;

  return (
    <span className={`inline-flex flex-col items-end text-xs rounded-md px-2 py-1 ${styles[urgency]}`}>
      <span className="font-semibold leading-tight">{label}</span>
      <span className="opacity-70 leading-tight">{formatDeadline(deadline)}</span>
    </span>
  );
}
