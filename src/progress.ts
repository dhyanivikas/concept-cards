import { validProblemId } from './identity.ts';
import type { Card, Progress, ReviewEvent, SectionId, CourseId } from './types.ts';

export const DAY = 86_400_000;
export const INTERVALS = [1, 3, 7, 14, 30];

export function validEvent(value: unknown): value is ReviewEvent {
  if (!value || typeof value !== 'object') return false;
  const e = value as ReviewEvent;
  return typeof e.id === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(e.id)
    && validProblemId(e.cardId)
    && Number.isFinite(e.reviewedAt) && e.reviewedAt >= 1577836800000 && e.reviewedAt <= Date.now() + DAY
    && ['again', 'unsure', 'confident'].includes(e.rating) && typeof e.usedHint === 'boolean';
}

export function mergeEvents(...sources: ReviewEvent[][]): ReviewEvent[] {
  const unique = new Map<string, ReviewEvent>();
  for (const event of sources.flat().filter(validEvent)) {
    const old = unique.get(event.id);
    // Immutable events: a replay must never overwrite an existing review.
    if (!old) unique.set(event.id, event);
  }
  return [...unique.values()].sort((a, b) => a.reviewedAt - b.reviewedAt || a.id.localeCompare(b.id));
}

export function deriveProgress(events: ReviewEvent[]): Record<string, Progress> {
  const result: Record<string, Progress> = {};
  for (const event of mergeEvents(events)) {
    const previous = result[event.cardId];
    const confident = event.rating === 'confident' && !event.usedHint;
    const streak = confident ? (previous?.streak || 0) + 1 : 0;
    const interval = event.rating === 'again' ? 10 * 60_000
      : confident ? INTERVALS[Math.min(streak - 1, INTERVALS.length - 1)] * DAY : DAY;
    result[event.cardId] = { attempts: (previous?.attempts || 0) + 1, streak,
      dueAt: event.reviewedAt + interval, lastAt: event.reviewedAt, rating: event.rating, usedHint: event.usedHint };
  }
  return result;
}

// Fresh selection and order on every session. Topic groups stay internal so a
// short round covers several concepts without showing strategy clues up front.
export function randomSectionSession(cards: Card[], courseId: CourseId, section: SectionId, limit = 8, random = Math.random): Card[] {
  const count = Math.min(8, Math.max(5, Number.isFinite(limit) ? Math.floor(limit) : 8));
  const eligible = [...new Map(cards.filter(c => c.courseId === courseId && c.section === section).map(c => [c.id, c])).values()];
  if (eligible.length < 5) return [];
  function shuffled<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  const groups = new Map<string, Card[]>();
  for (const card of shuffled(eligible)) {
    const group = groups.get(card.skill) || [];
    group.push(card); groups.set(card.skill, group);
  }
  const picked: Card[] = [];
  while (picked.length < Math.min(count, eligible.length)) {
    for (const group of shuffled([...groups.values()].filter(g => g.length))) {
      picked.push(group.pop()!);
      if (picked.length === Math.min(count, eligible.length)) break;
    }
  }
  return shuffled(picked);
}

export function parseBackup(text: string, expectedProfile: string): ReviewEvent[] {
  const backup = JSON.parse(text);
  if (backup.version !== 1 || backup.profileId !== expectedProfile || !Array.isArray(backup.events))
    throw new Error('Choose a version 1 backup for this learner. Switch profiles to restore a different learner.');
  if (backup.events.length > 100_000 || !backup.events.every(validEvent)) throw new Error('This backup contains invalid reviews. Nothing was imported.');
  const seen = new Map();
  for (const e of backup.events) {
    if (seen.has(e.id) && JSON.stringify(seen.get(e.id)) !== JSON.stringify(e)) throw new Error('This backup has conflicting review IDs. Nothing was imported.');
    seen.set(e.id, e);
  }
  return mergeEvents(backup.events);
}

export function courseReviews(events: ReviewEvent[], cards: Card[]): ReviewEvent[] {
  const ids = new Set(cards.map(c => c.id));
  return events.filter(event => ids.has(event.cardId));
}
