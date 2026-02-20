'use client';

import { useState } from 'react';
import { Application, ApplicationStage, ApplicationType, CareerCapitalTag, Material } from '@/lib/types';
import CareerCapitalBadge from '@/components/ui/CareerCapitalBadge';
import StageChip from '@/components/ui/StageChip';
import { generateId, formatDeadline } from '@/lib/utils';

const STAGES: ApplicationStage[] = ['considering', 'drafting', 'submitted', 'interviewing', 'accepted', 'rejected'];
const TYPES: ApplicationType[] = ['fellowship', 'research', 'accelerator', 'internship', 'startup', 'other'];
const CC_TAGS: CareerCapitalTag[] = ['skills', 'connections', 'reputation', 'character'];

interface Props {
  application: Application;
  trackColor: string;
  onSave: (updated: Application) => void;
  onDelete: () => void;
  onClose: () => void;
}

export default function ApplicationModal({ application, trackColor, onSave, onDelete, onClose }: Props) {
  const [draft, setDraft] = useState<Application>({ ...application, materials: [...application.materials], goals: [...application.goals] });
  const [newMaterial, setNewMaterial] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  function toggleTag(tag: CareerCapitalTag) {
    setDraft(d => ({
      ...d,
      careerCapitalTags: d.careerCapitalTags.includes(tag)
        ? d.careerCapitalTags.filter(t => t !== tag)
        : [...d.careerCapitalTags, tag],
    }));
  }

  function toggleMaterial(id: string) {
    setDraft(d => ({
      ...d,
      materials: d.materials.map(m => m.id === id ? { ...m, done: !m.done } : m),
    }));
  }

  function addMaterial() {
    if (!newMaterial.trim()) return;
    setDraft(d => ({
      ...d,
      materials: [...d.materials, { id: generateId(), name: newMaterial.trim(), done: false }],
    }));
    setNewMaterial('');
  }

  function removeMaterial(id: string) {
    setDraft(d => ({ ...d, materials: d.materials.filter(m => m.id !== id) }));
  }

  const completedMaterials = draft.materials.filter(m => m.done).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header accent bar */}
        <div className="h-1.5 rounded-t-2xl" style={{ background: trackColor }} />

        <div className="p-6 space-y-5">
          {/* Title + type */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <input
                className="text-xl font-bold text-[#32373c] w-full border-none outline-none focus:ring-0 bg-transparent"
                value={draft.name}
                onChange={e => setDraft(d => ({ ...d, name: e.target.value }))}
                placeholder="Opportunity name"
              />
              <input
                className="text-sm text-gray-500 w-full border-none outline-none focus:ring-0 bg-transparent mt-0.5"
                value={draft.organization ?? ''}
                onChange={e => setDraft(d => ({ ...d, organization: e.target.value }))}
                placeholder="Organization"
              />
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
          </div>

          {/* Stage + Type row */}
          <div className="flex flex-wrap gap-3 items-center">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Stage</label>
              <select
                value={draft.stage}
                onChange={e => setDraft(d => ({ ...d, stage: e.target.value as ApplicationStage }))}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-[#32373c] focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              >
                {STAGES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Type</label>
              <select
                value={draft.type}
                onChange={e => setDraft(d => ({ ...d, type: e.target.value as ApplicationType }))}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-[#32373c] focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              >
                {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Deadline</label>
              <input
                type="date"
                value={draft.deadline ?? ''}
                onChange={e => setDraft(d => ({ ...d, deadline: e.target.value || undefined }))}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-[#32373c] focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
              />
            </div>
          </div>

          {/* Location + Duration */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Location</label>
              <input
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
                value={draft.location ?? ''}
                onChange={e => setDraft(d => ({ ...d, location: e.target.value }))}
                placeholder="e.g. Czechia, Remote"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 block mb-1">Duration</label>
              <input
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
                value={draft.duration ?? ''}
                onChange={e => setDraft(d => ({ ...d, duration: e.target.value }))}
                placeholder="e.g. 1 month, Summer 2026"
              />
            </div>
          </div>

          {/* Career capital tags */}
          <div>
            <label className="text-xs text-gray-500 block mb-2">Career Capital Built</label>
            <div className="flex flex-wrap gap-2">
              {CC_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                    draft.careerCapitalTags.includes(tag)
                      ? 'border-transparent opacity-100'
                      : 'border-gray-200 opacity-40 hover:opacity-70'
                  }`}
                >
                  <CareerCapitalBadge tag={tag} />
                </button>
              ))}
            </div>
          </div>

          {/* Strategic notes */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Strategic Notes</label>
            <textarea
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30 resize-none"
              rows={3}
              value={draft.strategicNotes ?? ''}
              onChange={e => setDraft(d => ({ ...d, strategicNotes: e.target.value }))}
              placeholder="Why this matters, what you'll learn, who you'll meet..."
            />
          </div>

          {/* Materials checklist */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-gray-500">
                Materials {draft.materials.length > 0 && `(${completedMaterials}/${draft.materials.length})`}
              </label>
              {draft.materials.length > 0 && (
                <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(completedMaterials / draft.materials.length) * 100}%`, background: trackColor }}
                  />
                </div>
              )}
            </div>
            <div className="space-y-1.5 mb-2">
              {draft.materials.map(m => (
                <div key={m.id} className="flex items-center gap-2 group">
                  <input
                    type="checkbox"
                    checked={m.done}
                    onChange={() => toggleMaterial(m.id)}
                    className="rounded accent-[#2ebdd1]"
                  />
                  <span className={`flex-1 text-sm ${m.done ? 'line-through text-gray-400' : 'text-[#484e51]'}`}>
                    {m.name}
                  </span>
                  <button
                    onClick={() => removeMaterial(m.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 text-sm transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2ebdd1]/30"
                value={newMaterial}
                onChange={e => setNewMaterial(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addMaterial()}
                placeholder="Add a material..."
              />
              <button
                onClick={addMaterial}
                className="px-3 py-1.5 text-sm rounded-lg bg-[#f5f6f7] hover:bg-gray-200 text-[#484e51] transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div>
              {confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Delete this application?</span>
                  <button onClick={onDelete} className="text-xs text-red-600 font-medium hover:underline">Yes, delete</button>
                  <button onClick={() => setConfirmDelete(false)} className="text-xs text-gray-500 hover:underline">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(true)} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                  Delete
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => onSave(draft)}
                className="px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors"
                style={{ background: '#32373c' }}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
