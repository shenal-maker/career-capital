'use client';

import { useState, useRef } from 'react';
import { Application, Goal } from '@/lib/types';
import StageChip from '@/components/ui/StageChip';
import DeadlineBadge from '@/components/ui/DeadlineBadge';
import CareerCapitalBadge from '@/components/ui/CareerCapitalBadge';
import ApplicationModal from '@/components/modals/ApplicationModal';
import GoalModal from '@/components/modals/GoalModal';
import GoalNode from '@/components/tree/GoalNode';
import { generateId } from '@/lib/utils';

interface Props {
  application: Application;
  trackColor: string;
  allApplications: Application[];
  onUpdate: (updated: Application) => void;
  onDelete: () => void;
}

export default function ApplicationNode({ application, trackColor, allApplications, onUpdate, onDelete }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [addingGoal, setAddingGoal] = useState(false);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enabledNames = (application.enablesIds ?? [])
    .map(id => allApplications.find(a => a.id === id)?.name)
    .filter(Boolean);

  function handleClick() {
    if (clickTimer.current) {
      // double-click: cancel expand, open modal
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      setModalOpen(true);
    } else {
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        setExpanded(e => !e);
      }, 220);
    }
  }

  function handleUpdateGoal(updated: Goal) {
    onUpdate({ ...application, goals: application.goals.map(g => g.id === updated.id ? updated : g) });
  }

  function handleAddGoal(data: Omit<Goal, 'id' | 'sortOrder'>) {
    onUpdate({ ...application, goals: [...application.goals, { ...data, id: generateId(), sortOrder: application.goals.length, applicationId: application.id }] });
    setAddingGoal(false);
  }

  return (
    <>
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="h-1 rounded-t-xl" style={{ background: trackColor }} />

        {/* Collapsed: title + deadline only */}
        <div className="p-3 cursor-pointer select-none" onClick={handleClick}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold text-sm text-[#32373c] leading-snug">{application.name}</p>
              {!expanded && application.organization && (
                <p className="text-xs text-gray-400 mt-0.5">{application.organization}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {application.deadline && <DeadlineBadge deadline={application.deadline} />}
              <span className="text-gray-300 text-xs">{expanded ? '▲' : '▼'}</span>
            </div>
          </div>

          {/* Expanded details */}
          {expanded && (
            <div className="mt-3 space-y-2">
              {application.organization && (
                <p className="text-xs text-gray-400">{application.organization}</p>
              )}
              <div className="flex items-center gap-2">
                <StageChip stage={application.stage} />
                {application.location && <span className="text-xs text-gray-400">{application.location}</span>}
                {application.duration && <span className="text-xs text-gray-400">· {application.duration}</span>}
              </div>
              {application.careerCapitalTags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {application.careerCapitalTags.map(tag => <CareerCapitalBadge key={tag} tag={tag} />)}
                </div>
              )}
              {enabledNames.length > 0 && (
                <p className="text-xs text-gray-400 italic">enables → {enabledNames.join(', ')}</p>
              )}
              {application.strategicNotes && (
                <p className="text-xs text-gray-500 leading-relaxed border-l-2 pl-2" style={{ borderColor: trackColor }}>
                  {application.strategicNotes}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Goals — only shown when expanded */}
        {expanded && (
          <>
            {application.goals.length > 0 && (
              <div className="border-t border-gray-100 px-2 pt-1 pb-1">
                {[...application.goals].sort((a, b) => a.sortOrder - b.sortOrder).map(goal => (
                  <GoalNode
                    key={goal.id}
                    goal={goal}
                    trackColor={trackColor}
                    onUpdate={handleUpdateGoal}
                    onDelete={() => onUpdate({ ...application, goals: application.goals.filter(g => g.id !== goal.id) })}
                  />
                ))}
              </div>
            )}
            <div className="border-t border-gray-100 px-3 py-2">
              <button onClick={e => { e.stopPropagation(); setAddingGoal(true); }} className="text-xs text-gray-400 hover:text-[#2ebdd1] transition-colors font-medium">
                + goal
              </button>
            </div>
          </>
        )}
      </div>

      {modalOpen && (
        <ApplicationModal
          application={application}
          trackColor={trackColor}
          onSave={updated => { onUpdate(updated); setModalOpen(false); }}
          onDelete={() => { onDelete(); setModalOpen(false); }}
          onClose={() => setModalOpen(false)}
        />
      )}

      {addingGoal && (
        <GoalModal
          goal={{ applicationId: application.id }}
          trackColor={trackColor}
          onSave={handleAddGoal}
          onClose={() => setAddingGoal(false)}
          isNew
        />
      )}
    </>
  );
}
