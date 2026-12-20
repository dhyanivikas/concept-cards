import { useEffect, useState } from 'react';
import type { Card, CourseRegistration } from './types';
import { loadCourse } from './courseLoader';

type ContentState = { courseId: string; status: 'loading' | 'ready' | 'error'; cards: Card[] };
export function useCourse(course: CourseRegistration | undefined) {
  const [state, setState] = useState<ContentState>({ courseId: '', status: 'loading', cards: [] });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    if (!course) return;
    setState({ courseId: course.manifest.id, status: 'loading', cards: [] });
    loadCourse(course).then(cards => {
      if (active) setState({ courseId: course.manifest.id, status: 'ready', cards });
    }).catch(() => {
      if (active) setState({ courseId: course.manifest.id, status: 'error', cards: [] });
    });
    return () => { active = false; };
  }, [course, attempt]);
  const current: ContentState = !course ? { courseId: '', status: 'ready', cards: [] }
    : state.courseId === course.manifest.id ? state : { courseId: course.manifest.id, status: 'loading', cards: [] };
  return { ...current, retry: () => setAttempt(previous => previous + 1) };
}
