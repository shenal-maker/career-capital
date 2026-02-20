import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://ycqrrtsrpzijuwnopfoc.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljcXJydHNycHppanV3bm9wZm9jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1OTc1NzcsImV4cCI6MjA4NzE3MzU3N30.r1M5fImj6U2zjAueSW-uJ7tYUA76N7l8Ki8jrW1PQ-A'
);

// Vision
await supabase.from('vision').upsert({ id: '1', title: 'Build AI Risk Coordination Infrastructure', description: 'Coordination infrastructure that makes AI risk legible and priceable to financial markets, constraining frontier AI development through economic mechanisms. The Arrival protagonist energy: understand the problem nobody else can frame, then build the instrument that changes the game.' });

// Tracks
const tracks = [
  { id: 'track-skills', title: 'Skills to Build', description: 'The foundation that unlocks everything else', color: '#7c6df0', sort_order: 3 },
  { id: 'track-fellowships', title: 'Fellowships & Programs', description: 'Stepping stones toward the moonshot — sequenced by readiness', color: '#2ebdd1', sort_order: 1 },
  { id: 'track-aiuc', title: 'Internships', description: 'Learn how others are attempting the moonshot — so you can do it better', color: '#f59e0b', sort_order: 2 },
  { id: 'track-startup', title: 'Title Insurance Startup', description: 'Build and operate as a founder — learn insurance from the inside to gain credibility for the moonshot', color: '#10b981', sort_order: 0 },
];
await supabase.from('tracks').upsert(tracks);

// Applications
const applications = [
  { id: 'app-affine', track_id: 'track-fellowships', name: 'AFFINE Superintelligence Alignment Seminar', organization: 'AFFINE', type: 'fellowship', deadline: '2026-03-08', stage: 'drafting', career_capital_tags: ['skills','connections'], strategic_notes: 'Newcomer-friendly, collaborative, agent foundations focus. Strongest near-term fit. 1 month in Czechia (free). Enables Constellation Astra and AIUC internship.', materials: [{id:'m1',name:'Application essay',done:false},{id:'m2',name:'Statement of interest',done:false},{id:'m3',name:'CV',done:false}], location: 'Czechia', duration: '1 month', enables_ids: ['app-astra','app-aiuc'], sort_order: 0 },
  { id: 'app-a16z', track_id: 'track-fellowships', name: 'a16z Speedrun Alpha Fellowship', organization: 'Andreessen Horowitz', type: 'accelerator', deadline: '2026-03-06', stage: 'considering', career_capital_tags: ['connections','reputation'], strategic_notes: 'Technical engineers track. Long shot now — better fit after shipping more.', materials: [], location: 'San Francisco', enables_ids: [], sort_order: 1 },
  { id: 'app-fig', track_id: 'track-fellowships', name: 'FIG Fellowship', organization: 'FIG', type: 'fellowship', stage: 'submitted', career_capital_tags: ['connections','reputation'], strategic_notes: 'Already applied. Awaiting outcome.', materials: [], enables_ids: [], sort_order: 2 },
  { id: 'app-bengio', track_id: 'track-fellowships', name: 'Bengio Fellowship', organization: 'Mila / Bengio Lab', type: 'fellowship', stage: 'submitted', career_capital_tags: ['skills','reputation','connections'], strategic_notes: 'Already applied. Awaiting outcome.', materials: [], enables_ids: [], sort_order: 3 },
  { id: 'app-astra', track_id: 'track-fellowships', name: 'Constellation Astra Fellowship', organization: 'Constellation', type: 'fellowship', deadline: '2026-06-01', stage: 'considering', career_capital_tags: ['skills','connections','reputation'], strategic_notes: 'Summer 2026, Berkeley. No prior AI safety required. Strong post-AFFINE target.', materials: [], location: 'Berkeley, CA', duration: 'Summer 2026', enables_ids: ['app-anthropic'], sort_order: 4 },
  { id: 'app-anthropic', track_id: 'track-fellowships', name: 'Anthropic Fellows Program', organization: 'Anthropic', type: 'fellowship', deadline: '2026-07-01', stage: 'considering', career_capital_tags: ['skills','connections','reputation'], strategic_notes: 'July 2026. Requires Python fluency. Canada-eligible. Build toward this after Astra.', materials: [], location: 'Remote / Canada-eligible', duration: 'Summer 2026', enables_ids: [], sort_order: 5 },
  { id: 'app-aiuc', track_id: 'track-aiuc', name: 'AIUC Summer 2026 Internship', organization: 'AIUC', type: 'internship', stage: 'considering', career_capital_tags: ['skills','connections','reputation'], strategic_notes: 'No public deadline — reach out directly now. Learn how someone else is attempting the moonshot.', materials: [{id:'m-aiuc-1',name:'Reach out to contact',done:false},{id:'m-aiuc-2',name:'Prepare introduction message',done:false}], location: 'TBD', duration: 'Summer 2026', enables_ids: [], sort_order: 0 },
];
await supabase.from('applications').upsert(applications);

// Goals
const goals = [
  // Track-level skill goals
  { id: 'goal-alignment', track_id: 'track-skills', title: 'Alignment literacy: embedded agency, mesa-optimization, Wentworth', status: 'in_progress', career_capital_type: 'skills', notes: 'Core conceptual toolkit for AI safety work.', sort_order: 0 },
  { id: 'goal-python', track_id: 'track-skills', title: 'Python → empirical ML → Anthropic Fellows eligibility', status: 'in_progress', career_capital_type: 'skills', notes: 'Build toward Anthropic Fellows requirement.', sort_order: 1 },
  { id: 'goal-speaking', track_id: 'track-skills', title: 'Public speaking via EA/rationality community events', status: 'todo', career_capital_type: 'reputation', sort_order: 2 },
  { id: 'goal-insurance-domain', track_id: 'track-skills', title: 'Insurance domain knowledge via title startup operations', status: 'todo', career_capital_type: 'skills', sort_order: 3 },
  // Startup goals
  { id: 'goal-startup-launch', track_id: 'track-startup', title: 'Launch MVP and acquire first customers', status: 'todo', career_capital_type: 'reputation', notes: 'The act of founding gives credibility regardless of outcome.', sort_order: 0 },
  { id: 'goal-startup-regulation', track_id: 'track-startup', title: 'Navigate title insurance regulation — get licensed', status: 'todo', career_capital_type: 'skills', sort_order: 1 },
  { id: 'goal-startup-pricing', track_id: 'track-startup', title: 'Build pricing model from first principles', status: 'todo', career_capital_type: 'skills', sort_order: 2 },
  // AFFINE application goals
  { id: 'goal-affine-essay', application_id: 'app-affine', title: 'Draft application essay', due_date: '2026-03-01', status: 'in_progress', career_capital_type: 'skills', sort_order: 0 },
  { id: 'goal-affine-reccs', application_id: 'app-affine', title: 'Secure 2 recommendation letters', due_date: '2026-03-05', status: 'todo', career_capital_type: 'connections', sort_order: 1 },
  // AIUC goal
  { id: 'goal-aiuc-outreach', application_id: 'app-aiuc', title: 'Reach out to AIUC directly — no public deadline, do this now', status: 'todo', career_capital_type: 'connections', sort_order: 0 },
];
await supabase.from('goals').upsert(goals);

console.log('Seeded successfully!');
