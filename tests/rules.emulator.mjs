// Run only against the local emulator; see SETUP.md. No production database is contacted.
import { readFileSync } from 'node:fs';
import { test, before, after } from 'node:test';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, getDocs, collection, deleteDoc } from 'firebase/firestore';
let env;
before(async()=>{
 env=await initializeTestEnvironment({projectId:'demo-concept-cards',firestore:{host:'127.0.0.1',port:8080,rules:readFileSync('firestore.rules','utf8')}});
 await env.withSecurityRulesDisabled(async context=>{
  const db=context.firestore();await setDoc(doc(db,'members','son'),{role:'learner',profileId:'adrit'});await setDoc(doc(db,'members','daughter'),{role:'learner',profileId:'kavya'});await setDoc(doc(db,'members','parent'),{role:'parent'});
  await setDoc(doc(db,'enrollments','adrit@example.test'),{role:'learner',profileId:'adrit'});
  await setDoc(doc(db,'enrollments','parent@example.test'),{role:'parent'});
 });
});
after(async()=>{await env?.cleanup();});
const event={id:'review-1',cardId:'A1-1',reviewedAt:Date.now(),rating:'confident',usedHint:false};
test('anonymous and unenrolled visitors cannot access learner progress',async()=>{
 await assertFails(getDocs(collection(env.unauthenticatedContext().firestore(),'learners','adrit','reviews')));
 await assertFails(getDocs(collection(env.authenticatedContext('stranger').firestore(),'learners','adrit','reviews')));
});
test('each learner can access only their own cloud history',async()=>{
 const son=env.authenticatedContext('son').firestore(),daughter=env.authenticatedContext('daughter').firestore();
 await assertSucceeds(setDoc(doc(son,'learners','adrit','reviews',event.id),event));
 await assertSucceeds(getDoc(doc(son,'learners','adrit','reviews',event.id)));
 await assertFails(getDoc(doc(daughter,'learners','adrit','reviews',event.id)));
 await assertFails(setDoc(doc(son,'learners','kavya','reviews',event.id),event));
});
test('a parent can review either profile',async()=>{
 const db=env.authenticatedContext('parent').firestore();await assertSucceeds(getDocs(collection(db,'learners','adrit','reviews')));await assertSucceeds(getDocs(collection(db,'learners','kavya','reviews')));
});
test('replays are idempotent, history cannot be changed or deleted, and malformed reviews fail',async()=>{
 const db=env.authenticatedContext('son').firestore(),ref=doc(db,'learners','adrit','reviews',event.id);
 await assertSucceeds(setDoc(ref,event));await assertSucceeds(setDoc(ref,event));
 await assertFails(setDoc(ref,{...event,rating:'again'}));await assertFails(deleteDoc(ref));
 await assertFails(setDoc(doc(db,'learners','adrit','reviews','bad'),{...event,id:'bad',extra:'field'}));
 await assertFails(setDoc(doc(db,'learners','adrit','reviews','invalid'),{...event,id:'invalid',rating:'fake'}));
});
test('learners cannot enroll themselves or elevate their role',async()=>{
 const db=env.authenticatedContext('son').firestore();await assertFails(setDoc(doc(db,'members','son'),{role:'parent'}));await assertFails(getDocs(collection(db,'members')));
});
test('verified email enrollment works before a UID membership has been created',async()=>{
 const db=env.authenticatedContext('email-son',{email:'adrit@example.test',email_verified:true}).firestore();
 await assertSucceeds(getDoc(doc(db,'enrollments','adrit@example.test')));
 await assertSucceeds(getDocs(collection(db,'learners','adrit','reviews')));
 await assertFails(getDocs(collection(db,'learners','kavya','reviews')));
 await assertFails(getDoc(doc(db,'enrollments','parent@example.test')));
 await assertFails(setDoc(doc(db,'enrollments','adrit@example.test'),{role:'parent'}));
});
test('unverified or unenrolled email claims do not grant progress access',async()=>{
 const unverified=env.authenticatedContext('unverified',{email:'adrit@example.test',email_verified:false}).firestore();
 const other=env.authenticatedContext('other-email',{email:'other@example.test',email_verified:true}).firestore();
 await assertFails(getDoc(doc(unverified,'enrollments','adrit@example.test')));
 await assertFails(getDocs(collection(unverified,'learners','adrit','reviews')));
 await assertFails(getDocs(collection(other,'learners','adrit','reviews')));
});
test('an enrolled parent email can access both learner spaces',async()=>{
 const db=env.authenticatedContext('email-parent',{email:'parent@example.test',email_verified:true}).firestore();
 await assertSucceeds(getDocs(collection(db,'learners','adrit','reviews')));
 await assertSucceeds(getDocs(collection(db,'learners','kavya','reviews')));
});

test('namespaced new-course identities work without broadening learner access or accepting malformed IDs',async()=>{
 const db=env.authenticatedContext('son').firestore();
 const next={...event,id:'new-course-review',cardId:'science-physics__force-1'};
 await assertSucceeds(setDoc(doc(db,'learners','adrit','reviews',next.id),next));
 await assertSucceeds(setDoc(doc(db,'learners','adrit','reviews',next.id),next));
 await assertFails(setDoc(doc(db,'learners','kavya','reviews',next.id),next));
 for(const [i,cardId] of ['science/physics__force-1','science-physics__','__force-1','science-physics__force_1'].entries()){
  const id=`malformed-course-${i}`;
  await assertFails(setDoc(doc(db,'learners','adrit','reviews',id),{...event,id,cardId}));
 }
});
