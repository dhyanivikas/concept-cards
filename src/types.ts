export type Rating = 'again' | 'unsure' | 'confident';
export type ProfileId = 'adrit' | 'kavya';
export type CourseId = string;
export type SectionId = string;
export type GraphSpec = {
  kind?: 'cartesian' | 'numberline';
  label: string;
  lines?: { m: number; b: number; color?: string; dashed?: boolean; from?: number; to?: number }[];
  points?: { x: number; y: number; label?: string; open?: boolean }[];
  interval?: { boundary: number; direction: 'left' | 'right'; closed: boolean };
};
export type Card = {
  id: string;
  localId: string;
  courseId: CourseId;
  skill: string;
  section: SectionId;
  type: 'Understand' | 'Try it' | 'Spot the mistake' | 'Connect';
  title: string;
  prompt: string;
  hint: string;
  answer: string;
  explanation: string;
  takeaway: string;
  graph?: GraphSpec;
  graphOnFront?: boolean;
};
export type ReviewEvent = {
  id: string;
  cardId: string;
  reviewedAt: number;
  rating: Rating;
  usedHint: boolean;
};
export type Progress = { attempts: number; streak: number; dueAt: number; lastAt: number; rating: Rating; usedHint: boolean };
export type Membership = { role: 'parent' | 'learner'; profileId?: ProfileId };

export type Section = {
  id: SectionId;
  title: string;
  description: string;
  color: 'sage' | 'blue' | 'peach' | 'lavender';
  minutes: string;
  art?: 'functions' | 'equations' | 'inequalities' | 'linear';
};
export type CourseManifest = {
  id: CourseId;
  subjectId: string;
  subjectTitle: string;
  title: string;
  level: string;
  problemCount: number;
  sections: Section[];
  skills: Record<string, { title: string; sectionId: SectionId }>;
};
export type CourseRegistration = {
  manifest: CourseManifest;
  load: () => Promise<{ default: Card[] }>;
};
export type Curriculum = {
  courses: CourseRegistration[];
  assignments: Record<ProfileId, CourseId[]>;
};
