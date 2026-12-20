export type Rating = 'again' | 'unsure' | 'confident';
export type ProfileId = 'adrit' | 'kavya';
export type SectionId = 'A' | 'B' | 'C' | 'D';
export type GraphSpec = {
  kind?: 'cartesian' | 'numberline';
  label: string;
  lines?: { m: number; b: number; color?: string; dashed?: boolean; from?: number; to?: number }[];
  points?: { x: number; y: number; label?: string; open?: boolean }[];
  interval?: { boundary: number; direction: 'left' | 'right'; closed: boolean };
};
export type Card = {
  id: string;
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
