// Only the original course keeps its historical unprefixed identities.
export const LEGACY_COURSE_ID = 'math-algebra2';
const legacyId = /^[A-D][1-9]-[1-9][0-9]*$/;
const courseId = /^[a-z][a-z0-9-]{0,63}$/;
const localId = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,79}$/;
const namespacedId = /^[a-z][a-z0-9-]{0,63}__[a-zA-Z0-9][a-zA-Z0-9-]{0,79}$/;

export function validCourseId(value: unknown): value is string { return typeof value === 'string' && value === value.trim() && courseId.test(value); }
export function validProblemId(value: unknown): value is string {
  return typeof value === 'string' && value === value.trim() && (legacyId.test(value) || namespacedId.test(value));
}
export function problemId(course: string, local: string): string {
  if (!validCourseId(course) || typeof local !== 'string' || local !== local.trim() || !localId.test(local)) throw new Error('Use a permanent course ID and local problem ID containing only safe letters, numbers and hyphens.');
  return course === LEGACY_COURSE_ID && legacyId.test(local) ? local : `${course}__${local}`;
}
