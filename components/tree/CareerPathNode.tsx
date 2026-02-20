'use client';

import { useState } from 'react';
import { Track, Application, Goal } from '@/lib/types';
import ApplicationNode from '@/components/tree/ApplicationNode';
import GoalNode from '@/components/tree/GoalNode';
import AddApplicationModal from '@/components/modals/AddApplicationModal';
import GoalModal from '@/components/modals/GoalModal';
import { generateId } from '@/lib/utils';

interface Props {
  track: Track;
  allApplications: Application[]; // flat list across all tracks for "enables" lookup
  onUpdateTrack: (updated: Track) => void;
}

export default function CareerPathNode({ track, allApplications, onUpdateTrack }: Props) {
  const [addingApp, setAddingApp] = useState(false);
  const [addingGoal, setAddingGoal] = useState(false);

  function handleUpdateApplication(updated: Application) {
    onUpdateTrack({
      ...track,
      applications: track.applications.map(a => (a.id === updated.id ? updated : a)),
    });
  }

  function handleDeleteApplication(appId: string) {
    onUpdateTrack({
      ...track,
      applications: track.applications.filter(a => a.id !== appId),
    });
  }

  function handleAddApplication(data: {
    name: string;
    organization: string;
    type: Application['type'];
    deadline: string;
    stage: Application['stage'];
  }) {
    const newApp: Application = {
      id: generateId(),
      trackId: track.id,
      name: data.name,
      organization: data.organization || undefined,
      type: data.type,
      deadline: data.deadline || undefined,
      stage: data.stage,
      careerCapitalTags: [],
      materials: [],
      enablesIds: [],
      goals: [],
      sortOrder: track.applications.length,
    };
    onUpdateTrack({
      ...track,
      applications: [...track.applications, newApp],
    });
    setAddingApp(false);
  }

  function handleUpdateGoal(updated: Goal) {
    onUpdateTrack({
      ...track,
      goals: track.goals.map(g => (g.id === updated.id ? updated : g)),
    });
  }

  function handleDeleteGoal(goalId: string) {
    onUpdateTrack({
      ...track,
      goals: track.goals.filter(g => g.id !== goalId),
    });
  }

  function handleAddGoal(data: Omit<Goal, 'id' | 'sortOrder'>) {
    const newGoal: Goal = {
      ...data,
      id: generateId(),
      sortOrder: track.goals.length,
      trackId: track.id,
    };
    onUpdateTrack({ ...track, goals: [...track.goals, newGoal] });
    setAddingGoal(false);
  }

  const sortedApplications = [...track.applications].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const sortedGoals = [...track.goals].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <>
      <div
        className="flex flex-col rounded-2xl bg-[#f8f9fa] border border-gray-200 overflow-hidden min-w-[260px]"
        style={{ borderLeftWidth: '4px', borderLeftColor: track.color }}
      >
        {/* Track header */}
        <div className="px-4 pt-4 pb-3">
          <h3 className="font-bold text-[#32373c] text-base leading-tight">
            {track.title}
          </h3>
          {track.description && (
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              {track.description}
            </p>
          )}
        </div>

        {/* Applications */}
        <div className="flex flex-col gap-2 px-3 pb-2">
          {sortedApplications.map(app => (
            <ApplicationNode
              key={app.id}
              application={app}
              trackColor={track.color}
              allApplications={allApplications}
              onUpdate={handleUpdateApplication}
              onDelete={() => handleDeleteApplication(app.id)}
            />
          ))}
        </div>

        {/* Standalone goals */}
        {sortedGoals.length > 0 && (
          <div
            className={`px-2 pb-1 ${sortedApplications.length > 0 ? 'border-t border-gray-200 pt-2 mt-1' : ''}`}
          >
            <p className="text-xs text-gray-400 px-2 pb-1 font-medium uppercase tracking-wide">
              Goals
            </p>
            {sortedGoals.map(goal => (
              <GoalNode
                key={goal.id}
                goal={goal}
                trackColor={track.color}
                onUpdate={handleUpdateGoal}
                onDelete={() => handleDeleteGoal(goal.id)}
              />
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className="flex gap-3 px-4 py-3 border-t border-gray-200">
          <button
            onClick={() => setAddingApp(true)}
            className="text-xs font-medium text-gray-500 hover:text-[#32373c] transition-colors"
          >
            + Add application
          </button>
          <button
            onClick={() => setAddingGoal(true)}
            className="text-xs font-medium text-gray-500 hover:text-[#32373c] transition-colors"
          >
            + Add goal
          </button>
        </div>
      </div>

      {addingApp && (
        <AddApplicationModal
          trackColor={track.color}
          onSave={handleAddApplication}
          onClose={() => setAddingApp(false)}
        />
      )}

      {addingGoal && (
        <GoalModal
          goal={{ trackId: track.id }}
          trackColor={track.color}
          onSave={handleAddGoal}
          onClose={() => setAddingGoal(false)}
          isNew
        />
      )}
    </>
  );
}
