import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut, type Auth, type User } from 'firebase/auth';
import { getFirestore, doc, getDoc, collection, onSnapshot, setDoc, type Firestore } from 'firebase/firestore';
import { validEvent } from './progress';
import type { Membership, ProfileId, ReviewEvent } from './types';
declare const __CONCEPT_PREVIEW__: boolean;

export type CloudState = {
  mode: 'loading' | 'preview' | 'signed-out' | 'ready' | 'not-enrolled' | 'error';
  user?: User;
  membership?: Membership;
  client?: { auth: Auth; db: Firestore };
  error?: string;
};

export async function connectCloud(update: (state: CloudState) => void): Promise<() => void> {
  if ((typeof __CONCEPT_PREVIEW__ !== 'undefined' && __CONCEPT_PREVIEW__) || location.protocol === 'file:') { update({ mode: 'preview' }); return () => {}; }
  let config;
  try {
    const response = await fetch(new URL('firebase-config.json', document.baseURI), { cache: 'no-store' });
    if (response.status === 404 || response.headers.get('content-type')?.includes('text/html')) {
      update({ mode: 'preview' }); return () => {};
    }
    if (!response.ok) throw new Error('The sign-in service could not be reached. Please try again.');
    config = await response.json();
    if (!config.apiKey || !config.authDomain || !config.projectId || !config.appId) throw new Error('Cloud setup is incomplete. Progress is not syncing.');
    try { localStorage.setItem('concept-cards:cloud-config', JSON.stringify(config)); } catch { /* Online sign-in can still work. */ }
  } catch (error) {
    if (!navigator.onLine) {
      try { config = JSON.parse(localStorage.getItem('concept-cards:cloud-config') || 'null'); } catch { /* Report below. */ }
    }
    if (!config?.apiKey || !config?.authDomain || !config?.projectId || !config?.appId) {
      update({ mode: 'error', error: error instanceof Error ? error.message : 'Cloud setup could not be loaded.' });
      return () => {};
    }
  }
  const app = getApps()[0] || initializeApp(config);
  const client = { auth: getAuth(app), db: getFirestore(app) };
  let revision = 0;
  let lastMembership: Membership | undefined;
  const validMembership = (membership: Membership | undefined) => membership && ['parent', 'learner'].includes(membership.role)
    && (membership.role === 'parent' || ['adrit', 'kavya'].includes(membership.profileId || ''));
  let latestUser: User | null = null;
  const validate = async (user: User | null) => {
    const current = ++revision;
    if (!user) { update({ mode: 'signed-out', client }); return; }
    if (!lastMembership) update({ mode: 'loading', user, client });
    try {
      if (!navigator.onLine) {
        let previous: Membership | undefined;
        try { previous = JSON.parse(localStorage.getItem(`concept-cards:membership:${user.uid}`) || 'null'); } catch { /* First sign-in needs internet. */ }
        if (validMembership(previous)) { lastMembership = previous; update({ mode: 'ready', user, membership: previous, client }); return; }
      }
      const membershipDoc = await getDoc(doc(client.db, 'members', user.uid));
      if (current !== revision) return;
      let membership = membershipDoc.data() as Membership | undefined;
      if (!membership && user.email && user.emailVerified) {
        // A parent can enroll a verified Google email before the child's first
        // sign-in. This collection is private and cannot be edited by clients.
        const enrollment = await getDoc(doc(client.db, 'enrollments', user.email.toLowerCase()));
        if (current !== revision) return;
        membership = enrollment.data() as Membership | undefined;
      }
      if (!validMembership(membership)) {
        lastMembership = undefined;
        try { localStorage.removeItem(`concept-cards:membership:${user.uid}`); } catch { /* Cloud access remains denied. */ }
        update({ mode: 'not-enrolled', user, client }); return;
      }
      try { localStorage.setItem(`concept-cards:membership:${user.uid}`, JSON.stringify(membership)); } catch { /* Offline reopening may be unavailable. */ }
      lastMembership = membership;
      update({ mode: 'ready', user, membership, client });
    } catch {
      if (current === revision) update({ mode: lastMembership ? 'ready' : 'error', membership: lastMembership, user, client, error: 'Your family access could not be checked. Please reconnect and try again.' });
    }
  };
  const unsubscribe = onAuthStateChanged(client.auth, user => { if (latestUser?.uid !== user?.uid) lastMembership = undefined; latestUser = user; void validate(user); }, () => update({ mode: 'error', client, error: 'Sign-in could not be restored. Please try signing in again.' }));
  const reconnect = () => { if (latestUser) void validate(latestUser); };
  window.addEventListener('online', reconnect);
  return () => { revision++; unsubscribe(); window.removeEventListener('online', reconnect); };
}

export async function logIn(state: CloudState) {
  if (!state.client) throw new Error('Cloud sign-in is not connected yet.');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  await signInWithPopup(state.client.auth, provider);
}

export async function logOut(state: CloudState) {
  if (state.client) await signOut(state.client.auth);
}

export function subscribeReviews(state: CloudState, profileId: ProfileId, receive: (events: ReviewEvent[], fromCache: boolean, confirmedIds: Set<string>) => void, failed: () => void) {
  if (!state.client || state.mode !== 'ready') return () => {};
  return onSnapshot(collection(state.client.db, 'learners', profileId, 'reviews'), { includeMetadataChanges: true }, snapshot => {
    const events = snapshot.docs.map(d => d.data()).filter(validEvent);
    const confirmedIds = new Set(snapshot.docs.filter(d => !d.metadata.hasPendingWrites && !snapshot.metadata.fromCache).map(d => d.id));
    receive(events, snapshot.metadata.fromCache, confirmedIds);
  }, failed);
}

export async function sendReview(state: CloudState, profileId: ProfileId, event: ReviewEvent) {
  if (!state.client || state.mode !== 'ready') throw new Error('Sign in before syncing.');
  await setDoc(doc(state.client.db, 'learners', profileId, 'reviews', event.id), event);
}
