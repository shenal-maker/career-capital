'use client';

import { useState } from 'react';
import { ApplicationType, ApplicationStage } from '@/lib/types';

interface Props {
  trackColor: string;
  onSave: (data: { name: string; organization: string; type: ApplicationType; deadline: string; stage: ApplicationStage }) => void;
  onClose: () => void;
}

const TYPES: ApplicationType[] = ['fellowship', 'research', 'accelerator', 'internship', 'startup', 'other'];

export default function AddApplicationModal({ trackColor, onSave, onClose }: Props) {
  const [draft, setDraft] = useState({ name: '', organization: '', type: 'fellowship' as ApplicationType, deadline: '', stage: 'considering' as ApplicationStage });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="h-1.5 rounded-t-2xl" style={{ background: trackColor }} />
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#32373c]">Add Application</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Name</label>
            <input autoFocus className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30" value={draft.name} onChange={e => setDraft(d => ({...d, name: e.target.value}))} placeholder="Fellowship / program name" />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Organization</label>
            <input className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30" value={draft.organization} onChange={e => setDraft(d => ({...d, organization: e.target.value}))} placeholder="e.g. Anthropic, Constellation" />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Type</label>
              <select value={draft.type} onChange={e => setDraft(d => ({...d, type: e.target.value as ApplicationType}))} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30">
                {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Deadline</label>
              <input type="date" value={draft.deadline} onChange={e => setDraft(d => ({...d, deadline: e.target.value}))} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30" />
            </div>
          </div>
          <div className="flex gap-2 pt-2 border-t border-gray-100 justify-end">
            <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg text-gray-600 hover:bg-gray-100">Cancel</button>
            <button onClick={() => draft.name.trim() && onSave(draft)} className="px-4 py-2 text-sm rounded-lg text-white font-medium" style={{ background: '#32373c' }}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}
