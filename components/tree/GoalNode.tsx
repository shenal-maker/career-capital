'use client';

import { useState } from 'react';
import { Goal, GoalStatus } from '@/lib/types';
import GoalModal from '@/components/modals/GoalModal';
import { generateId } from '@/lib/utils';

const STATUS_ICONS: Record<GoalStatus, string> = {
  todo: '○',
  in_progress: '◑',
  done: '●',
};
const STATUS_COLORS: Record<GoalStatus, string> = {
  todo: 'text-gray-400',
  in_progress: 'text-[#2ebdd1]',
  done: 'text-emerald-500',
};

interface Props {
  goal: Goal;
  trackColor: string;
  onUpdate: (updated: Goal) => void;
  onDelete: () => void;
}

export default function GoalNode({ goal, trackColor, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);

  return (
    <>
      <div
        className="flex items-start gap-2.5 group px-3 py-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
        onClick={() => setEditing(true)}
      >
        <span className={`text-base mt-0.5 font-bold ${STATUS_COLORS[goal.status]}`}>
          {STATUS_ICONS[goal.status]}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm leading-snug ${goal.status === 'done' ? 'line-through text-gray-400' : 'text-[#484e51]'}`}>
            {goal.title}
          </p>
          {goal.dueDate && (
            <p className="text-xs text-gray-400 mt-0.5">{goal.dueDate}</p>
          )}
        </div>
        {goal.careerCapitalType && (
          <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {goal.careerCapitalType}
          </span>
        )}
      </div>

      {editing && (
        <GoalModal
          goal={goal}
          trackColor={trackColor}
          onSave={data => {
            onUpdate({ ...goal, ...data });
            setEditing(false);
          }}
          onDelete={() => {
            onDelete();
            setEditing(false);
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  );
}
