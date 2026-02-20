'use client';

import { Vision } from '@/lib/types';

interface Props {
  vision: Vision;
}

export default function VisionNode({ vision }: Props) {
  return (
    <div className="flex justify-center px-4">
      <div className="relative max-w-2xl w-full">
        {/* Teal top accent bar */}
        <div className="h-1 rounded-t-2xl bg-[#2ebdd1]" />

        <div className="bg-white border border-gray-200 border-t-0 rounded-b-2xl shadow-md px-8 py-6 text-center">
          {/* Eyebrow label */}
          <p className="text-xs font-semibold tracking-widest text-[#2ebdd1] uppercase mb-2">
            North Star Vision
          </p>

          {/* Title */}
          <h1 className="text-2xl font-extrabold text-[#32373c] leading-tight mb-3">
            {vision.title}
          </h1>

          {/* Description */}
          <p className="text-sm text-[#484e51] leading-relaxed max-w-xl mx-auto">
            {vision.description}
          </p>
        </div>

        {/* Connector stem — a vertical line that hangs below the card */}
        <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-8 bg-gray-300" />
      </div>
    </div>
  );
}
