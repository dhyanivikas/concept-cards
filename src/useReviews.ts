import { useEffect, useRef, useState } from 'react';
import { mergeEvents, validEvent } from './progress';
import { sendReview, subscribeReviews, type CloudState } from './cloud';
import type { ProfileId, ReviewEvent } from './types';

type LocalState = { key: string; events: ReviewEvent[]; pending: ReviewEvent[]; connected: boolean; failure: boolean; storageFailure: boolean };
const empty = (key: string): LocalState => ({ key, events: [], pending: [], connected: false, failure: false, storageFailure: false });

function load(key: string): LocalState {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '{}');
    if (raw.version !== 1) return empty(key);
    const events = Array.isArray(raw.events) ? raw.events.filter(validEvent) : [];
    const pending = Array.isArray(raw.pending) ? raw.pending.filter(validEvent) : [];
    return { ...empty(key), events: mergeEvents(events), pending: mergeEvents(pending) };
  } catch { return { ...empty(key), storageFailure: true }; }
}

export function useReviews(cloud: CloudState, profileId: ProfileId) {
  const isCloud = cloud.mode === 'ready';
  const key = `concept-cards:v1:${isCloud ? cloud.user!.uid : 'preview'}:${profileId}`;
  const [state, setState] = useState<LocalState>(() => load(key));
  const [online, setOnline] = useState(navigator.onLine);
  const stateRef = useRef(state);
  const cloudRef = useRef(cloud); cloudRef.current = cloud;
  const keyRef = useRef(key); keyRef.current = key;
  const inflight = useRef(new Set<string>());

  function persist(next: LocalState) {
    try { localStorage.setItem(next.key, JSON.stringify({ version: 1, events: next.events, pending: next.pending })); }
    catch { next = { ...next, storageFailure: true }; }
    stateRef.current = next; setState(next);
  }

  function flush() {
    if (cloudRef.current.mode !== 'ready' || !navigator.onLine) return;
    const snapshot = stateRef.current;
    if (snapshot.key !== keyRef.current) return;
    for (const event of snapshot.pending) {
      const flightKey = `${snapshot.key}:${event.id}`;
      if (inflight.current.has(flightKey)) continue;
      inflight.current.add(flightKey);
      sendReview(cloudRef.current, profileId, event).then(() => {
        if (keyRef.current !== snapshot.key) return;
        const current = stateRef.current;
        persist({ ...current, pending: current.pending.filter(e => e.id !== event.id), failure: false });
      }).catch(() => {
        if (keyRef.current === snapshot.key) persist({ ...stateRef.current, failure: true });
      }).finally(() => inflight.current.delete(flightKey));
    }
  }

  useEffect(() => {
    persist(load(key));
    let active = true;
    const unsubscribe = isCloud ? subscribeReviews(cloud, profileId, (remote, fromCache, confirmed) => {
      if (!active || keyRef.current !== key) return;
      const current = stateRef.current;
      // Server-confirmed records acknowledge durable writes, even after a reload.
      persist({ ...current, events: mergeEvents(remote, current.events), pending: current.pending.filter(e => !confirmed.has(e.id)), connected: !fromCache, failure: false });
      flush();
    }, () => { if (active) persist({ ...stateRef.current, connected: false, failure: true }); }) : () => {};
    flush();
    const change = () => { setOnline(navigator.onLine); if (navigator.onLine) flush(); };
    const storage = (event: StorageEvent) => {
      if (event.key !== key || keyRef.current !== key) return;
      const loaded = load(key), current = stateRef.current;
      persist({ ...current, events: mergeEvents(current.events, loaded.events), pending: mergeEvents(current.pending, loaded.pending) }); flush();
    };
    window.addEventListener('online', change); window.addEventListener('offline', change); window.addEventListener('storage', storage);
    return () => { active = false; unsubscribe(); window.removeEventListener('online', change); window.removeEventListener('offline', change); window.removeEventListener('storage', storage); };
  }, [key]);

  const current = state.key === key ? state : empty(key);
  const add = (incoming: ReviewEvent[]) => {
    const actual = stateRef.current.key === key ? stateRef.current : load(key);
    const newEvents = mergeEvents(incoming).filter(e => !actual.events.some(old => old.id === e.id));
    persist({ ...actual, events: mergeEvents(actual.events, newEvents), pending: isCloud ? mergeEvents(actual.pending, newEvents) : [] });
    flush();
  };
  const status = current.storageFailure ? 'Browser backup unavailable'
    : !isCloud ? 'Preview · saved on this device'
    : current.failure ? 'Sync needs attention'
    : !online ? `Offline${current.pending.length ? ` · ${current.pending.length} waiting to sync` : ' · showing saved progress'}`
    : current.pending.length ? `Syncing ${current.pending.length} review${current.pending.length === 1 ? '' : 's'}…`
    : current.connected ? 'Saved to cloud' : 'Connecting to your progress…';
  return { events: current.events, add, status, pending: current.pending.length, retry: flush, online, failure: current.failure, storageFailure: current.storageFailure };
}
