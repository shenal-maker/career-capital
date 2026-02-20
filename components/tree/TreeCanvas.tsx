'use client';

import { useState, useEffect } from 'react';
import { AppState, Track } from '@/lib/types';
import { seedData } from '@/lib/seed-data';
import { loadAppState, saveTrack, saveApplication, saveGoal, deleteApplication, deleteGoal } from '@/lib/db';
import VisionNode from '@/components/tree/VisionNode';
import CareerPathNode from '@/components/tree/CareerPathNode';

export default function TreeCanvas() {
  const [state, setState] = useState<AppState>(seedData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadAppState().then(data => {
      if (data && data.tracks.length > 0) setState(data);
      setLoaded(true);
    });
  }, []);

  async function handleUpdateTrack(updated: Track) {
    setState(s => ({ ...s, tracks: s.tracks.map(t => t.id === updated.id ? updated : t) }));
    await saveTrack(updated);
    // Persist all applications and goals in this track
    await Promise.all([
      ...updated.applications.map(async app => {
        await saveApplication(app);
        await Promise.all(app.goals.map(g => saveGoal(g)));
      }),
      ...updated.goals.map(g => saveGoal(g)),
    ]);
  }

  const sortedTracks = [...state.tracks].sort((a, b) => a.sortOrder - b.sortOrder);
  const allApplications = state.tracks.flatMap(t => t.applications);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#f5f6f7] flex items-center justify-center">
        <div className="text-sm text-gray-400">Loading your plan...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6f7]">
      <div className="pt-8 pb-0">
        <VisionNode vision={state.vision} />
      </div>
      <div className="relative flex justify-center pt-0">
        <div className="w-full max-w-[1600px] px-8">
          <div className="relative h-8 flex items-end">
            <div className="absolute top-0 left-0 right-0 border-t border-gray-300"
              style={{ left: `calc(${(1/sortedTracks.length/2)*100}%)`, right: `calc(${(1/sortedTracks.length/2)*100}%)` }}
            />
            {sortedTracks.map((_, i) => (
              <div key={i} className="absolute top-0 bottom-0 w-px bg-gray-300"
                style={{ left: `${((i+0.5)/sortedTracks.length)*100}%` }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="pb-12 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid gap-4 items-start"
            style={{ gridTemplateColumns: `repeat(${sortedTracks.length}, minmax(260px, 1fr))` }}
          >
            {sortedTracks.map(track => (
              <CareerPathNode
                key={track.id}
                track={track}
                allApplications={allApplications}
                onUpdateTrack={handleUpdateTrack}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
