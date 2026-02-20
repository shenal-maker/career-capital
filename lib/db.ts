import { supabase } from './supabase';
import { AppState, Track, Application, Goal, Vision } from './types';

export async function loadAppState(): Promise<AppState | null> {
  const [{ data: visionRows }, { data: tracks }, { data: applications }, { data: goals }] =
    await Promise.all([
      supabase.from('vision').select('*').limit(1),
      supabase.from('tracks').select('*').order('sort_order'),
      supabase.from('applications').select('*').order('sort_order'),
      supabase.from('goals').select('*').order('sort_order'),
    ]);

  if (!visionRows?.length || !tracks) return null;

  const v = visionRows[0];
  const appsByTrack: Record<string, Application[]> = {};
  const goalsByApp: Record<string, Goal[]> = {};
  const goalsByTrack: Record<string, Goal[]> = {};

  for (const g of goals ?? []) {
    const goal: Goal = {
      id: g.id, title: g.title, status: g.status, sortOrder: g.sort_order,
      applicationId: g.application_id ?? undefined,
      trackId: g.track_id ?? undefined,
      dueDate: g.due_date ?? undefined,
      careerCapitalType: g.career_capital_type ?? undefined,
      notes: g.notes ?? undefined,
    };
    if (g.application_id) {
      goalsByApp[g.application_id] = [...(goalsByApp[g.application_id] ?? []), goal];
    } else if (g.track_id) {
      goalsByTrack[g.track_id] = [...(goalsByTrack[g.track_id] ?? []), goal];
    }
  }

  for (const a of applications ?? []) {
    const app: Application = {
      id: a.id, trackId: a.track_id, name: a.name, type: a.type, stage: a.stage,
      careerCapitalTags: a.career_capital_tags ?? [],
      materials: a.materials ?? [],
      goals: goalsByApp[a.id] ?? [],
      sortOrder: a.sort_order,
      organization: a.organization ?? undefined,
      deadline: a.deadline ?? undefined,
      strategicNotes: a.strategic_notes ?? undefined,
      location: a.location ?? undefined,
      duration: a.duration ?? undefined,
      enablesIds: a.enables_ids ?? [],
    };
    appsByTrack[a.track_id] = [...(appsByTrack[a.track_id] ?? []), app];
  }

  return {
    vision: { title: v.title, description: v.description },
    tracks: tracks.map(t => ({
      id: t.id, title: t.title, color: t.color, sortOrder: t.sort_order,
      description: t.description ?? undefined,
      notes: t.notes ?? undefined,
      applications: appsByTrack[t.id] ?? [],
      goals: goalsByTrack[t.id] ?? [],
    })),
  };
}

export async function saveTrack(track: Track) {
  await supabase.from('tracks').upsert({
    id: track.id, title: track.title, description: track.description,
    notes: track.notes, color: track.color, sort_order: track.sortOrder,
  });
}

export async function saveApplication(app: Application) {
  await supabase.from('applications').upsert({
    id: app.id, track_id: app.trackId, name: app.name, organization: app.organization,
    type: app.type, deadline: app.deadline ?? null, stage: app.stage,
    career_capital_tags: app.careerCapitalTags, strategic_notes: app.strategicNotes,
    materials: app.materials, location: app.location, duration: app.duration,
    enables_ids: app.enablesIds ?? [], sort_order: app.sortOrder,
  });
}

export async function saveGoal(goal: Goal) {
  await supabase.from('goals').upsert({
    id: goal.id, title: goal.title, status: goal.status, sort_order: goal.sortOrder,
    application_id: goal.applicationId ?? null, track_id: goal.trackId ?? null,
    due_date: goal.dueDate ?? null, career_capital_type: goal.careerCapitalType ?? null,
    notes: goal.notes ?? null,
  });
}

export async function deleteApplication(id: string) {
  await supabase.from('applications').delete().eq('id', id);
}

export async function deleteGoal(id: string) {
  await supabase.from('goals').delete().eq('id', id);
}
