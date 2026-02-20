export type CareerCapitalTag = 'skills' | 'connections' | 'reputation' | 'character';

export type ApplicationType = 'fellowship' | 'research' | 'accelerator' | 'internship' | 'startup' | 'other';

export type ApplicationStage =
  | 'considering'
  | 'drafting'
  | 'submitted'
  | 'interviewing'
  | 'accepted'
  | 'rejected';

export type GoalStatus = 'todo' | 'in_progress' | 'done';

export interface Material {
  id: string;
  name: string;
  done: boolean;
}

export interface Goal {
  id: string;
  applicationId?: string;
  trackId?: string; // for standalone skill goals directly under a track
  title: string;
  dueDate?: string; // ISO date string
  status: GoalStatus;
  careerCapitalType?: CareerCapitalTag;
  notes?: string;
  sortOrder: number;
}

export interface Application {
  id: string;
  trackId: string;
  name: string;
  organization?: string;
  type: ApplicationType;
  deadline?: string; // ISO date string
  stage: ApplicationStage;
  careerCapitalTags: CareerCapitalTag[];
  strategicNotes?: string;
  materials: Material[];
  location?: string;
  duration?: string;
  enablesIds?: string[]; // IDs of other nodes this application enables
  sortOrder: number;
  goals: Goal[];
}

export interface Track {
  id: string;
  title: string;
  description?: string;
  notes?: string;
  color: string; // accent color for this track
  sortOrder: number;
  applications: Application[];
  goals: Goal[]; // standalone skill/goal nodes directly under track
}

export interface Vision {
  title: string;
  description: string;
}

export interface AppState {
  vision: Vision;
  tracks: Track[];
}
