import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'https://concept-cards.test/'});
Object.defineProperty(globalThis,'window',{value:dom.window,configurable:true});
Object.defineProperty(globalThis,'document',{value:dom.window.document,configurable:true});
Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true});
Object.defineProperty(globalThis,'location',{value:dom.window.location,configurable:true});
Object.defineProperty(globalThis,'localStorage',{value:dom.window.localStorage,configurable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.fetch=async()=>({status:404,headers:new Headers()});
window.scrollTo=()=>{};
const originalRandom=Math.random;Math.random=()=>0.25;
const {createElement,act}=await import('react');
const {createRoot}=await import('react-dom/client');
const {default:App}=await import('../.test-build/App.mjs');
let root;
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
const text=()=>document.body.textContent;
const button=name=>[...document.querySelectorAll('button')].find(element=>element.textContent.includes(name));
async function click(element){assert.ok(element,'Expected button to exist');await act(async()=>{element.click();await tick();});}
async function mount(props){await act(async()=>{root=createRoot(document.getElementById('root'));root.render(createElement(App,props));await tick();});}
before(()=>mount());
after(async()=>{await act(async()=>root.unmount());dom.window.close();Math.random=originalRandom;});

test('initial workspace presents both learners and all four sections in explicit preview mode',()=>{
 assert.match(text(),/Good to see you, Adrit/);assert.match(text(),/local preview/);
 assert.equal(document.querySelectorAll('.deck-card').length,4);
 assert.match(text(),/Kavya/);assert.match(text(),/Linear inequalities/);
});
test('a section review hides strategy clues and the answer, and optional hint use stays recorded',async()=>{
 await click(button('My library'));await click(document.querySelector('[aria-label="Review section A: Function concepts"]'));
 assert.match(text(),/Problem 1 of 8/);
 assert.equal(document.querySelector('.answer'),null);assert.equal(document.querySelector('.hint-box'),null);
 assert.equal(document.querySelector('.study-card h1').textContent,'Quick problem');
 assert.match(document.querySelector('.study-context').textContent,/Section A/);
 assert.doesNotMatch(document.querySelector('.study-context').textContent,/A\.[1-9]/);
 assert.equal(document.querySelector('.takeaway'),null);
 await click(button('I’d like a hint'));assert.ok(document.querySelector('.hint-box'));
 await click(button('Hide hint'));assert.equal(document.querySelector('.hint-box'),null);
 await click(button('Reveal answer'));assert.ok(document.querySelector('.answer'));assert.ok(document.querySelector('.takeaway'));
 assert.match(document.querySelector('.confidence-panel').textContent,/used a hint/);
 await click(button('I’ve got this'));
 const saved=JSON.parse(localStorage.getItem('concept-cards:v1:preview:adrit'));
 assert.equal(saved.events.length,1);assert.equal(saved.events[0].usedHint,true);assert.match(saved.events[0].cardId,/^A/);
 assert.match(text(),/Problem 2 of 8/);
});
test('review history persists after remount and stays separate from Kavya',async()=>{
 await act(async()=>root.unmount());await mount();
 assert.equal(document.querySelectorAll('.stats-row strong')[1].textContent,'1 / 84');
 const kavya=[...document.querySelectorAll('.learner-option')].find(e=>e.textContent.includes('Kavya'));await click(kavya);
 assert.match(text(),/A new chapter for Kavya/);assert.equal(document.querySelectorAll('.deck-card').length,0);
 await click(button('My progress'));assert.equal(document.querySelectorAll('.progress-overview strong')[2].textContent,'0');
 const adrit=[...document.querySelectorAll('.learner-option')].find(e=>e.textContent.includes('Adrit'));await click(adrit);
 assert.equal(document.querySelectorAll('.stats-row strong')[1].textContent,'1 / 84');
});
test('section-only navigation and a complete five-problem session reach a real summary',async()=>{
 await click(button('My library'));
 assert.equal(document.querySelectorAll('.skill-row').length,4);
 assert.equal(document.querySelectorAll('select').length,1);
 const select=document.querySelector('select');
 assert.deepEqual([...select.options].map(o=>o.value),['5','6','7','8']);
 await act(async()=>{select.value='5';select.dispatchEvent(new window.Event('change',{bubbles:true}));await tick();});
 await click(document.querySelector('[aria-label="Review section D: Linear functions"]'));
 assert.match(text(),/Problem 1 of 5/);
 for(let i=0;i<5;i++){
  await click(button('Reveal answer'));await click(button(i===1?'Nearly there':'I’ve got this'));
  if(i<4)await new Promise(resolve=>setTimeout(resolve,320));
 }
 assert.match(text(),/That’s a good bit of thinking/);assert.match(text(),/5 simple problems/);
 assert.ok(button('Another shuffled round'));assert.equal(document.querySelector('.summary-stats strong').textContent,'4');
});
test('another round keeps the selected section and session length instead of creating a short retry',async()=>{
 await click(button('Another shuffled round'));assert.match(text(),/Problem 1 of 5/);
 assert.match(document.querySelector('.study-context').textContent,/Section D/);
 assert.equal(document.querySelector('.study-card h1').textContent,'Quick problem');
});
test('leaving a session preserves completed check-ins and exposes backup controls',async()=>{
 await click(button('Save and leave'));await click(button('Settings'));
 assert.ok(button('Export progress'));assert.ok(button('Restore progress'));
 assert.match(text(),/not connected|become available/);
 const saved=JSON.parse(localStorage.getItem('concept-cards:v1:preview:adrit'));
 assert.equal(saved.events.length,6);
});

test('assignments drive multi-course selection, lazy loading and separate course totals',async()=>{
 const {familyCurriculum}=await import('../src/curriculum.ts');
 const {fixtureCourse}=await import('./fixtures/course.mjs');
 const science=fixtureCourse('science-physics',{title:'Physics fixture'}),geometry=fixtureCourse('math-geometry',{title:'Geometry fixture',subjectId:'math',subjectTitle:'Math'}),unused=fixtureCourse('unused-course');
 let scienceLoads=0,geometryLoads=0,unusedLoads=0;
 science.registration.load=async()=>{scienceLoads++;return{default:science.cards};};
 geometry.registration.load=async()=>{geometryLoads++;return{default:geometry.cards};};
 unused.registration.load=async()=>{unusedLoads++;return{default:unused.cards};};
 const curriculum={courses:[...familyCurriculum.courses,science.registration,geometry.registration,unused.registration],assignments:{adrit:['math-algebra2','science-physics'],kavya:['math-geometry']}};
 await act(async()=>root.unmount());await mount({curriculum});
 assert.equal(scienceLoads,0);assert.equal(geometryLoads,0);assert.equal(unusedLoads,0);
 const picker=document.querySelector('[aria-label="Choose a course"]');
 assert.deepEqual([...picker.options].map(o=>o.value),['math-algebra2','science-physics']);
 await act(async()=>{picker.value='science-physics';picker.dispatchEvent(new window.Event('change',{bubbles:true}));await tick();});
 assert.equal(scienceLoads,1);assert.equal(document.querySelectorAll('.skill-row').length,1);
 await click(button('My progress'));assert.equal(document.querySelectorAll('.progress-overview strong')[2].textContent,'0');
 await click(button('My library'));await click(document.querySelector('[aria-label="Review section A: Fixture section"]'));
 assert.match(document.querySelector('.study-context').textContent,/Physics fixture/);
 assert.equal(document.querySelector('.study-card h1').textContent,'Quick problem');
 await click(button('Reveal answer'));await click(button('I’ve got this'));
 const saved=JSON.parse(localStorage.getItem('concept-cards:v1:preview:adrit'));
 assert.equal(saved.events.length,7);assert.match(saved.events.at(-1).cardId,/^science-physics__/);
 await click(button('My library'));
 const again=document.querySelector('[aria-label="Choose a course"]');
 await act(async()=>{again.value='math-algebra2';again.dispatchEvent(new window.Event('change',{bubbles:true}));await tick();});
 await click(button('My progress'));assert.equal(document.querySelectorAll('.progress-overview strong')[2].textContent,'6');
 await click([...document.querySelectorAll('.learner-option')].find(e=>e.textContent.includes('Kavya')));
 assert.equal(geometryLoads,1);assert.equal(unusedLoads,0);assert.equal(document.querySelector('[aria-label="Choose a course"]'),null);
 assert.equal(document.querySelectorAll('.deck-card').length,1);assert.match(text(),/Geometry fixture/);
});
test('a late course import cannot populate another learner after a profile switch',async()=>{
 const {fixtureCourse}=await import('./fixtures/course.mjs');const slow=fixtureCourse('slow-course');let release;
 slow.registration.load=()=>new Promise(resolve=>{release=()=>resolve({default:slow.cards});});
 await act(async()=>root.unmount());await mount({curriculum:{courses:[slow.registration],assignments:{adrit:['slow-course'],kavya:[]}}});
 assert.match(text(),/Opening Fixture course/);
 await click([...document.querySelectorAll('.learner-option')].find(e=>e.textContent.includes('Kavya')));
 await act(async()=>{release();await tick();});
 assert.match(text(),/A new chapter for Kavya/);assert.equal(document.querySelectorAll('.deck-card').length,0);
});
test('a failed course import presents a working retry',async()=>{
 const {fixtureCourse}=await import('./fixtures/course.mjs');const course=fixtureCourse('retry-course');let attempts=0;
 course.registration.load=async()=>{if(++attempts===1)throw Error('offline');return{default:course.cards};};
 await act(async()=>root.unmount());await mount({curriculum:{courses:[course.registration],assignments:{adrit:['retry-course'],kavya:[]}}});
 assert.ok(button('Retry course'));await click(button('Retry course'));
 assert.equal(attempts,2);assert.equal(document.querySelectorAll('.deck-card').length,1);
});
