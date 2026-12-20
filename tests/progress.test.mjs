import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAY, deriveProgress, mergeEvents, parseBackup, studyQueue, validEvent } from '../src/progress.ts';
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
test('due cards lead the queue, then unseen cards, then future reviews',()=>{
 const chosen=cards.slice(0,3),history=[event('a',chosen[0].id,'confident',false,time),event('b',chosen[1].id,'again',false,time)];
 assert.deepEqual(studyQueue(chosen,history,3,'review',time+3600000).map(c=>c.id),[chosen[1].id,chosen[2].id,chosen[0].id]);
 assert.equal(studyQueue(chosen,history,3,'explore',time+3600000)[0].id,chosen[2].id);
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
