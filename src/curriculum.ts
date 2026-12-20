import type { ProfileId, SectionId } from './types';

export const profiles: { id: ProfileId; name: string; initial: string; caption: string; color: string }[] = [
  { id: 'adrit', name: 'Adrit', initial: 'A', caption: 'Algebra 2', color: 'green' },
  { id: 'kavya', name: 'Kavya', initial: 'K', caption: 'A library ready to grow', color: 'purple' },
];

export const sections: { id: SectionId; title: string; description: string; color: string; minutes: string }[] = [
  { id: 'A', title: 'Function concepts', description: 'Make sense of inputs, outputs, graphs, and change.', color: 'sage', minutes: '5–8 min' },
  { id: 'B', title: 'Linear equations', description: 'Keep the balance. Find what makes an equation true.', color: 'blue', minutes: '4–6 min' },
  { id: 'C', title: 'Linear inequalities', description: 'Think in possibilities, boundaries, and direction.', color: 'peach', minutes: '4–6 min' },
  { id: 'D', title: 'Linear functions', description: 'Connect a steady rate of change to a line.', color: 'lavender', minutes: '4–6 min' },
];

export const skills: Record<string, string> = {
  'A.1': 'Domain and range',
  'A.2': 'Identify functions',
  'A.3': 'Evaluate functions',
  'A.4': 'Find values using function graphs',
  'A.5': 'Complete a table for a function graph',
  'A.6': 'Identify graphs: word problems',
  'A.7': 'Find solutions using a table',
  'A.8': 'Approximate solutions using a table',
  'A.9': 'Average rate of change',
  'B.1': 'Solve linear equations',
  'B.2': 'Solve linear equations: complete the solution',
  'B.3': 'Solve linear equations: word problems',
  'B.4': 'Rearrange multi-variable equations',
  'C.1': 'Graph inequalities',
  'C.2': 'Write inequalities from graphs',
  'C.3': 'Solve linear inequalities',
  'C.4': 'Graph solutions to linear inequalities',
  'D.1': 'Find the slope of a linear function',
  'D.2': 'Graph a linear function',
  'D.3': 'Write the equation of a linear function',
  'D.4': 'Linear functions over unit intervals',
};
