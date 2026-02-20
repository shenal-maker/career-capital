'use client';

import { CareerCapitalTag } from '@/lib/types';

const CONFIG: Record<CareerCapitalTag, { label: string; bg: string; text: string }> = {
  skills:      { label: 'Skills',      bg: 'bg-violet-100', text: 'text-violet-700' },
  connections: { label: 'Connections', bg: 'bg-blue-100',   text: 'text-blue-700'   },
  reputation:  { label: 'Reputation',  bg: 'bg-amber-100',  text: 'text-amber-700'  },
  character:   { label: 'Character',   bg: 'bg-emerald-100',text: 'text-emerald-700'},
};

export default function CareerCapitalBadge({ tag }: { tag: CareerCapitalTag }) {
  const { label, bg, text } = CONFIG[tag];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      {label}
    </span>
  );
}
