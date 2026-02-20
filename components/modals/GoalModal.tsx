'use client';

import { useState } from 'react';
import { Goal, GoalStatus, CareerCapitalTag } from '@/lib/types';

const CC_TAGS: CareerCapitalTag[] = ['skills', 'connections', 'reputation', 'character'];
const CC_LABELS: Record<CareerCapitalTag, string> = {
  skills: 'Skills', connections: 'Connections', reputation: 'Reputation', character: 'Character',
};

interface Props {
  goal: Partial<Goal> & { title?: string };
  trackColor: string;
  onSave: (goal: Omit<Goal, 'id' | 'sortOrder'>) => void;
  onDelete?: () => void;
  onClose: () => void;
  isNew?: boolean;
}

export default function GoalModal({ goal, trackColor, onSave, onDelete, onClose, isNew }: Props) {
  const [draft, setDraft] = useState({
    title: goal.title ?? '',
    dueDate: goal.dueDate ?? '',
    status: (goal.status ?? 'todo') as GoalStatus,
    careerCapitalType: goal.careerCapitalType as CareerCapitalTag | undefined,
    notes: goal.notes ?? '',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1.5 rounded-t-2xl" style={{ background: trackColor }} />
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#32373c]">{isNew ? 'New Goal' : 'Edit Goal'}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
          </div>

          <div>
            <label className="text-xs text-gray-500 block mb-1">Goal</label>
            <input
              autoFocus
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              value={draft.title}
              onChange={e => setDraft(d => ({ ...d, title: e.target.value }))}
              placeholder="What needs to happen?"
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Status</label>
              <select
                value={draft.status}
                onChange={e => setDraft(d => ({ ...d, status: e.target.value as GoalStatus }))}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              >
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Due date</label>
              <input
                type="date"
                value={draft.dueDate}
                onChange={e => setDraft(d => ({ ...d, dueDate: e.target.value }))}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 block mb-2">Career Capital Type</label>
            <div className="flex flex-wrap gap-2">
              {CC_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => setDraft(d => ({ ...d, careerCapitalType: d.careerCapitalType === tag ? undefined : tag }))}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                    draft.careerCapitalType === tag
                      ? 'bg-[#32373c] text-white border-[#32373c]'
                      : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {CC_LABELS[tag]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 block mb-1">Notes</label>
            <textarea
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30 resize-none"
              rows={2}
              value={draft.notes}
              onChange={e => setDraft(d => ({ ...d, notes: e.target.value }))}
              placeholder="Any context..."
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div>
              {onDelete && (
                <button onClick={onDelete} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                  Delete
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg text-gray-600 hover:bg-gray-100">
                Cancel
              </button>
              <button
                onClick={() => draft.title.trim() && onSave(draft)}
                className="px-4 py-2 text-sm rounded-lg text-white font-medium"
                style={{ background: '#32373c' }}
              >
                {isNew ? 'Add goal' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
