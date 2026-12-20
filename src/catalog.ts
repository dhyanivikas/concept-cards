import type { Card, CourseManifest, CourseRegistration, Curriculum, ProfileId } from './types.ts';
import { problemId, validCourseId } from './identity.ts';

function requireThat(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
export function validateManifest(course: CourseManifest): void {
  requireThat(validCourseId(course.id), 'Invalid course identity');
  for (const field of [course.subjectId, course.subjectTitle, course.title, course.level]) requireThat(typeof field === 'string' && field.trim(), 'Course metadata is incomplete');
  requireThat(course.sections.length > 0, 'A published course needs sections');
  requireThat(new Set(course.sections.map(s => s.id)).size === course.sections.length, 'Section IDs must be unique within a course');
  for (const section of course.sections) {
    requireThat(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,39}$/.test(section.id), 'Invalid section identity');
    requireThat(section.title.trim() && section.description.trim(), 'Section metadata is incomplete');
  }
  requireThat(Number.isInteger(course.problemCount) && course.problemCount >= 5, 'Invalid problem count');
  requireThat(Object.keys(course.skills).length > 0, 'A published course needs topic metadata');
  for (const skill of Object.values(course.skills)) {
    requireThat(skill.title.trim() && course.sections.some(s => s.id === skill.sectionId), 'Topic points to an unknown section');
  }
}
export function validateCourseCards(course: CourseManifest, cards: Card[]): void {
  validateManifest(course);
  requireThat(cards.length === course.problemCount, `${course.id}: update the declared problem count`);
  requireThat(new Set(cards.map(c => c.id)).size === cards.length, `${course.id}: duplicate problem identity`);
  for (const card of cards) {
    requireThat(card.courseId === course.id, 'Problem belongs to a different course');
    requireThat(card.id === problemId(course.id, card.localId), 'Problem identity does not match its permanent course/local IDs');
    requireThat(course.skills[card.skill]?.sectionId === card.section, 'Problem topic and section do not match the course');
    for (const field of ['title','prompt','hint','answer','explanation','takeaway'] as const) requireThat(typeof card[field] === 'string' && card[field].trim(), `Missing ${field}`);
  }
  for (const section of course.sections) requireThat(cards.filter(c => c.section === section.id).length >= 5, `${course.id}/${section.id}: at least five problems are needed`);
  for (const id of Object.keys(course.skills)) requireThat(cards.some(c => c.skill === id), `Topic ${id} has no problems`);
}
export function validateCurriculum(curriculum: Curriculum): void {
  const ids = curriculum.courses.map(c => c.manifest.id);
  requireThat(new Set(ids).size === ids.length, 'Duplicate course identity');
  curriculum.courses.forEach(c => validateManifest(c.manifest));
  for (const assigned of Object.values(curriculum.assignments)) {
    requireThat(new Set(assigned).size === assigned.length, 'Duplicate course assignment');
    requireThat(assigned.every(id => ids.includes(id)), 'Assignment refers to an unknown course');
  }
}
export function assignedCourses(profile: ProfileId, curriculum: Curriculum): CourseRegistration[] {
  return curriculum.assignments[profile].map(id => curriculum.courses.find(c => c.manifest.id === id)).filter((c): c is CourseRegistration => Boolean(c));
}
