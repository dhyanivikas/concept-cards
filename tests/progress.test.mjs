import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAY, deriveProgress, mergeEvents, parseBackup, randomSectionSession, validEvent, courseReviews } from '../src/progress.ts';
import cards from '../src/cards.ts';
const time=Date.now()-90*DAY;
const event=(id,cardId='A1-1',rating='confident',usedHint=false,reviewedAt=time)=>({id,cardId,rating,usedHint,reviewedAt});

test('confident reviews lengthen the interval only when no hint was used',()=>{
 const history=[event('a'),event('b','A1-1','confident',false,time+DAY),event('c','A1-1','confident',false,time+4*DAY)];
 const result=deriveProgress(history)['A1-1'];
 assert.equal(result.streak,3);assert.equal(result.dueAt,time+11*DAY);assert.equal(result.attempts,3);
 const hinted=deriveProgress([...history,event('d','A1-1','confident',true,time+11*DAY)])['A1-1'];
 assert.equal(hinted.streak,0);assert.equal(hinted.dueAt,time+12*DAY);
});
test('again means a short return; unsure means one day',()=>{
 assert.equal(deriveProgress([event('a','A1-1','again')])['A1-1'].dueAt,time+600000);
 assert.equal(deriveProgress([event('b','A1-1','unsure')])['A1-1'].dueAt,time+DAY);
});
test('two device histories converge without losing distinct reviews or counting retries',()=>{
 const laptop=[event('laptop-1'),event('shared')],phone=[event('phone-1','B1-1','unsure'),event('shared')];
 const a=mergeEvents(laptop,phone),b=mergeEvents(phone,laptop);
 assert.deepEqual(a,b);assert.equal(a.length,3);assert.equal(deriveProgress(a)['A1-1'].attempts,2);
 assert.deepEqual(mergeEvents(a,phone,laptop),a);
});
test('arrival order does not change a schedule; identical timestamps have a stable tie-break',()=>{
 const history=[event('z','A1-1','again'),event('a','A1-1','confident')];
 assert.deepEqual(deriveProgress(history),deriveProgress(history.toReversed()));
 assert.equal(deriveProgress(history)['A1-1'].rating,'again');
});
function seeded(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
test('section sessions have 5–8 distinct problems from the requested section only',()=>{
 for(const section of ['A','B','C','D']) for(const size of [5,6,7,8]) for(let seed=1;seed<=20;seed++){
  const queue=randomSectionSession(cards,'math-algebra2',section,size,seeded(seed));
  assert.equal(queue.length,size);assert.equal(new Set(queue.map(c=>c.id)).size,size);
  assert.ok(queue.every(c=>c.section===section));
 }
});
test('session size is bounded and a bank with fewer than five unique problems cannot start',()=>{
 assert.equal(randomSectionSession(cards,'math-algebra2','A',1,seeded(1)).length,5);
 assert.equal(randomSectionSession(cards,'math-algebra2','A',100,seeded(1)).length,8);
 assert.equal(randomSectionSession(cards,'math-algebra2','A',NaN,seeded(1)).length,8);
 assert.deepEqual(randomSectionSession(cards.slice(0,4),'math-algebra2','A'),[]);
 assert.deepEqual(randomSectionSession(Array(8).fill(cards[0]),'math-algebra2','A'),[]);
});
test('random sampling spreads a round across topics without exposing a topic-based sequence',()=>{
 const a=randomSectionSession(cards,'math-algebra2','A',8,seeded(4));assert.equal(new Set(a.map(c=>c.skill)).size,8);
 const b=randomSectionSession(cards,'math-algebra2','B',8,seeded(4));
 for(const skill of ['B.1','B.2','B.3','B.4'])assert.equal(b.filter(c=>c.skill===skill).length,2);
 assert.notDeepEqual(a.map(c=>c.id),[...a].sort((x,y)=>x.id.localeCompare(y.id)).map(c=>c.id));
});
test('fresh random choices vary selection and order and can reach the complete bank',()=>{
 const signatures=new Set(),seen=new Set(),random=seeded(41);
 for(let seed=1;seed<=100;seed++){
  const queue=randomSectionSession(cards,'math-algebra2','A',8,random);
  signatures.add(queue.map(c=>c.id).join(','));queue.forEach(c=>seen.add(c.id));
 }
 assert.ok(signatures.size>90);assert.equal(seen.size,36);
});
test('session selection never mutates the problem bank and handles duplicate IDs once',()=>{
 const ids=cards.map(c=>c.id);
 const queue=randomSectionSession([...cards,...cards],'math-algebra2','C',8,seeded(7));
 assert.equal(new Set(queue.map(c=>c.id)).size,8);assert.deepEqual(cards.map(c=>c.id),ids);
});
test('backup round trip preserves progress and refuses another learner or invalid data',()=>{
 const events=[event('a'),event('b','B2-1','unsure')];
 const text=JSON.stringify({version:1,profileId:'adrit',events});assert.deepEqual(parseBackup(text,'adrit'),mergeEvents(events));
 assert.throws(()=>parseBackup(text,'kavya'),/this learner/);
 assert.throws(()=>parseBackup(JSON.stringify({version:1,profileId:'adrit',events:[{...events[0],rating:'mastered'}]}),'adrit'),/invalid/);
 assert.throws(()=>parseBackup('{broken','adrit'));
});
test('a conflicting duplicate in a backup is rejected atomically',()=>{
 assert.throws(()=>parseBackup(JSON.stringify({version:1,profileId:'adrit',events:[event('same'),event('same','B1-1')]}),'adrit'),/conflicting/);
});
test('invalid events cannot reach the local review reducer',()=>{
 assert.equal(validEvent({...event('a'),reviewedAt:NaN}),false);
 assert.equal(validEvent({...event('a'),id:'../../other'}),false);
 assert.equal(validEvent({...event('a'),cardId:'<script>'}),false);
 assert.equal(validEvent({...event('a'),usedHint:'yes'}),false);
 assert.deepEqual(mergeEvents([{bad:true}]),[]);
});
test('review intervals cap at 30 days',()=>{
 const events=Array.from({length:10},(_,i)=>event(String(i),'A1-1','confident',false,time+i*DAY));
 const p=deriveProgress(events)['A1-1'];assert.equal(p.dueAt-p.lastAt,30*DAY);
});
test('editing display content preserves history through stable card identifiers',()=>{
 const changed={...cards[0],title:'A clearer title'};
 const p=deriveProgress([event('a',cards[0].id)]);
 assert.equal(p[changed.id].attempts,1);
});

test('same section labels in another course never enter a session or its progress',()=>{
 const other=cards.slice(0,8).map(c=>({...c,courseId:'science-physics',id:`science-physics__${c.localId}`}));
 const mixed=[...cards,...other];
 assert.ok(randomSectionSession(mixed,'math-algebra2','A',8,seeded(7)).every(c=>c.courseId==='math-algebra2'));
 assert.ok(randomSectionSession(mixed,'science-physics','A',8,seeded(7)).every(c=>c.courseId==='science-physics'));
 const history=[event('old','A1-1'),event('new','science-physics__A1-1')];
 assert.equal(courseReviews(history,cards).length,1);assert.equal(courseReviews(history,other).length,1);
});
test('old and namespaced future-course reviews survive version-one backup round trips together',()=>{
 const history=[event('old','A1-1'),event('future','science-physics__force-1')];
 assert.ok(validEvent(history[1]));
 assert.deepEqual(parseBackup(JSON.stringify({version:1,profileId:'adrit',events:history}),'adrit'),mergeEvents(history));
 for(const id of ['science/physics__A1-1','science-physics__A1_1','science-physics__','A1-1\n'])assert.equal(validEvent({...event('bad'),cardId:id}),false);
});
