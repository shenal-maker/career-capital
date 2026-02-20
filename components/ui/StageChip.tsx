'use client';

import { ApplicationStage } from '@/lib/types';

const CONFIG: Record<ApplicationStage, { label: string; bg: string; text: string; dot: string }> = {
  considering: { label: 'Considering', bg: 'bg-gray-100',    text: 'text-gray-600',   dot: 'bg-gray-400'   },
  drafting:    { label: 'Drafting',    bg: 'bg-yellow-100',  text: 'text-yellow-700', dot: 'bg-yellow-500' },
  submitted:   { label: 'Submitted',  bg: 'bg-teal-100',    text: 'text-teal-700',   dot: 'bg-teal-500'   },
  interviewing:{ label: 'Interview',  bg: 'bg-indigo-100',  text: 'text-indigo-700', dot: 'bg-indigo-500' },
  accepted:    { label: 'Accepted',   bg: 'bg-emerald-100', text: 'text-emerald-700',dot: 'bg-emerald-500'},
  rejected:    { label: 'Rejected',   bg: 'bg-red-100',     text: 'text-red-600',    dot: 'bg-red-400'    },
};

export default function StageChip({ stage }: { stage: ApplicationStage }) {
  const { label, bg, text, dot } = CONFIG[stage];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
