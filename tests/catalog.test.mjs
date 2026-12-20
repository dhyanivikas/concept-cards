import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {familyCurriculum} from '../src/curriculum.ts';
import {assignedCourses,validateCurriculum,validateCourseCards,validateManifest} from '../src/catalog.ts';
import {problemId,validProblemId,validCourseId} from '../src/identity.ts';
import {createCourseLoader} from '../src/courseLoader.ts';
import {fixtureCourse} from './fixtures/course.mjs';
import algebra2 from '../src/content/algebra2/problems.ts';

const original=familyCurriculum.courses[0];
test('the production registry and explicit learner assignments are valid',()=>{
 validateCurriculum(familyCurriculum);validateCourseCards(original.manifest,algebra2);
 assert.deepEqual(assignedCourses('adrit',familyCurriculum).map(c=>c.manifest.id),['math-algebra2']);
 assert.deepEqual(assignedCourses('kavya',familyCurriculum),[]);
});
test('all published Algebra 2 identities and concept associations remain unchanged',()=>{
 const baseline=JSON.parse(readFileSync(new URL('./fixtures/algebra2-identities.json',import.meta.url),'utf8'));
 assert.equal(baseline.length,84);
 for(const old of baseline){
  const actual=algebra2.find(c=>c.id===old.id);assert.ok(actual,`Missing published problem ${old.id}`);
  for(const key of ['id','localId','skill','section'])assert.equal(actual[key],old[key]);
  assert.equal(actual.courseId,'math-algebra2');
 }
});
test('new courses can reuse local labels without colliding with existing progress IDs',()=>{
 assert.equal(problemId('math-algebra2','A1-1'),'A1-1');
 assert.equal(problemId('math-geometry','A1-1'),'math-geometry__A1-1');
 assert.equal(problemId('science-physics','A1-1'),'science-physics__A1-1');
 assert.equal(new Set(['math-algebra2','math-geometry','science-physics'].map(c=>problemId(c,'A1-1'))).size,3);
 assert.equal(problemId('math-algebra2','A10-1'),'math-algebra2__A10-1');
});
test('course metadata supports another subject and arbitrary section/topic identifiers',()=>{
 const fixture=fixtureCourse('science-physics',{sectionId:'unit-10',count:5});
 validateCourseCards(fixture.manifest,fixture.cards);
 validateCurriculum({courses:[original,fixture.registration],assignments:{adrit:['math-algebra2'],kavya:['science-physics']}});
});
test('duplicate courses, repeated assignments and unknown assigned courses are rejected',()=>{
 for(const curriculum of [
  {courses:[original,original],assignments:{adrit:[],kavya:[]}},
  {courses:[original],assignments:{adrit:['math-algebra2','math-algebra2'],kavya:[]}},
  {courses:[original],assignments:{adrit:['unknown-course'],kavya:[]}},
 ])assert.throws(()=>validateCurriculum(curriculum));
});
test('a course rejects duplicate identities, foreign content and mismatched topic/section references',()=>{
 const {manifest,cards}=fixtureCourse('science-physics');
 for(const changed of [
  cards.map((c,i)=>i===1?{...cards[0]}:c),
  cards.map((c,i)=>i===0?{...c,courseId:'math-algebra2'}:c),
  cards.map((c,i)=>i===0?{...c,id:'A1-1'}:c),
  cards.map((c,i)=>i===0?{...c,skill:'unknown'}:c),
  cards.map((c,i)=>i===0?{...c,section:'other'}:c),
 ])assert.throws(()=>validateCourseCards(manifest,changed));
});
test('a published section needs at least five problems and metadata must match the bank',()=>{
 const small=fixtureCourse('science-physics',{count:4});assert.throws(()=>validateManifest(small.manifest));
 const good=fixtureCourse('science-physics',{count:5});validateCourseCards(good.manifest,good.cards);
 assert.throws(()=>validateCourseCards({...good.manifest,problemCount:6},good.cards));
 assert.throws(()=>validateManifest({...good.manifest,sections:[...good.manifest.sections,...good.manifest.sections]}));
});
test('lazy loading deduplicates concurrent loads and never opens an unrelated course',async()=>{
 const load=createCourseLoader(),a=fixtureCourse('science-physics'),b=fixtureCourse('math-geometry');let countA=0,countB=0;
 a.registration.load=async()=>{countA++;return{default:a.cards};};b.registration.load=async()=>{countB++;return{default:b.cards};};
 assert.equal(countA,0);assert.equal(countB,0);
 const [first,second]=await Promise.all([load(a.registration),load(a.registration)]);
 assert.equal(first,second);assert.equal(countA,1);assert.equal(countB,0);
 await load(a.registration);assert.equal(countA,1);
});
test('failed imports can be retried and malformed course content is never returned',async()=>{
 const load=createCourseLoader(),fixture=fixtureCourse('science-physics');let attempts=0;
 fixture.registration.load=async()=>{if(++attempts===1)throw Error('offline');return{default:fixture.cards};};
 await assert.rejects(load(fixture.registration),/offline/);assert.equal((await load(fixture.registration)).length,8);assert.equal(attempts,2);
 const bad={manifest:fixture.manifest,load:async()=>({default:[]})};await assert.rejects(load(bad),/count/);
});
test('identity validation excludes path characters, whitespace and malformed namespaces',()=>{
 for(const id of ['A1-1','science-physics__force-1','math-algebra2__A10-1'])assert.ok(validProblemId(id));
 for(const id of ['A1-1\n',' science-physics__force-1','science/physics__force-1','science-physics__force_1','science-physics__','__force-1'])assert.equal(validProblemId(id),false);
 assert.equal(validCourseId(undefined),false);assert.equal(validCourseId('science-physics\n'),false);
 assert.throws(()=>problemId('science physics','A1-1'));assert.throws(()=>problemId('science-physics','force_1'));
});
