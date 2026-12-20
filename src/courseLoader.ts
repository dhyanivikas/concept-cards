import type { Card, CourseRegistration } from './types.ts';
import { validateCourseCards } from './catalog.ts';

export function createCourseLoader() {
  const pending = new Map<CourseRegistration, Promise<Card[]>>();
  return function loadCourse(course: CourseRegistration): Promise<Card[]> {
    const existing = pending.get(course);
    if (existing) return existing;
    const request = Promise.resolve().then(() => course.load()).then(module => {
      validateCourseCards(course.manifest, module.default);
      return module.default;
    }).catch(error => { pending.delete(course); throw error; });
    pending.set(course, request);
    return request;
  };
}
export const loadCourse = createCourseLoader();
