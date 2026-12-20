import type { Curriculum, ProfileId } from './types';
import algebra2 from './content/algebra2/manifest.ts';

export const profiles: { id: ProfileId; name: string; initial: string; color: string }[] = [
  { id: 'adrit', name: 'Adrit', initial: 'A', color: 'green' },
  { id: 'kavya', name: 'Kavya', initial: 'K', color: 'purple' },
];

// Register metadata eagerly; load each problem bank only when that course opens.
export const familyCurriculum: Curriculum = {
  courses: [{ manifest: algebra2, load: () => import('./content/algebra2/problems.ts') }],
  assignments: {
    adrit: ['math-algebra2'],
    kavya: [],
  },
};
