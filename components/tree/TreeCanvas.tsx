'use client';

import { useState } from 'react';
import { AppState, Track } from '@/lib/types';
import { seedData } from '@/lib/seed-data';
import VisionNode from '@/components/tree/VisionNode';
import CareerPathNode from '@/components/tree/CareerPathNode';

export default function TreeCanvas() {
  const [state, setState] = useState<AppState>(seedData);

  function handleUpdateTrack(updated: Track) {
    setState(s => ({
      ...s,
      tracks: s.tracks.map(t => (t.id === updated.id ? updated : t)),
    }));
  }

  const sortedTracks = [...state.tracks].sort((a, b) => a.sortOrder - b.sortOrder);

  // Flat list of all applications across every track — used for "enables" label resolution
  const allApplications = state.tracks.flatMap(t => t.applications);

  return (
    <div className="min-h-screen bg-[#f5f6f7]">
      {/* Vision node with connector */}
      <div className="pt-8 pb-0">
        <VisionNode vision={state.vision} />
      </div>

      {/* Horizontal connector bar that spreads out to each track column */}
      <div className="relative flex justify-center pt-0">
        {/* This wrapper positions the horizontal bar relative to the stems */}
        <div className="w-full max-w-[1600px] px-8">
          {/* Top stems + horizontal bar drawn with CSS */}
          <div className="relative h-8 flex items-end">
            {/* Horizontal line spanning across columns */}
            <div
              className="absolute top-0 left-0 right-0 border-t border-gray-300"
              style={{
                left: `calc(${(1 / sortedTracks.length / 2) * 100}%)`,
                right: `calc(${(1 / sortedTracks.length / 2) * 100}%)`,
              }}
            />
            {/* Vertical drop stubs from horizontal bar down into each column */}
            {sortedTracks.map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 w-px bg-gray-300"
                style={{
                  left: `${((i + 0.5) / sortedTracks.length) * 100}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Track columns */}
      <div className="pb-12 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div
            className="grid gap-4 items-start"
            style={{
              gridTemplateColumns: `repeat(${sortedTracks.length}, minmax(260px, 1fr))`,
            }}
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
