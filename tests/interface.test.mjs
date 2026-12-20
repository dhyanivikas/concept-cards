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
const {createElement,act}=await import('react');
const {createRoot}=await import('react-dom/client');
const {default:App}=await import('../.test-build/App.mjs');
let root;
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
const text=()=>document.body.textContent;
const button=name=>[...document.querySelectorAll('button')].find(element=>element.textContent.includes(name));
async function click(element){assert.ok(element,'Expected button to exist');await act(async()=>{element.click();await tick();});}
async function mount(){await act(async()=>{root=createRoot(document.getElementById('root'));root.render(createElement(App));await tick();});}
before(mount);
after(async()=>{await act(async()=>root.unmount());dom.window.close();});

test('initial workspace presents both learners and all four sections in explicit preview mode',()=>{
 assert.match(text(),/Good to see you, Adrit/);assert.match(text(),/local preview/);
 assert.equal(document.querySelectorAll('.deck-card').length,4);
 assert.match(text(),/Kavya/);assert.match(text(),/Linear inequalities/);
});
test('hint is optional, answer is hidden first, and hiding a hint does not erase its use',async()=>{
 await click(button('My library'));await click(document.querySelector('[aria-label="Study A.1: Domain and range"]'));
 assert.equal(document.querySelector('.answer'),null);assert.equal(document.querySelector('.hint-box'),null);
 assert.match(document.querySelector('.card-prompt').textContent,/Which is the input/);
 assert.match(text(),/RECALL, THEN FLIP/);
 await click(button('I’d like a hint'));assert.ok(document.querySelector('.hint-box'));
 await click(button('Hide hint'));assert.equal(document.querySelector('.hint-box'),null);
 await click(button('Show refresher'));assert.ok(document.querySelector('.answer'));
 assert.match(document.querySelector('.confidence-panel').textContent,/used a hint/);
 await click(button('I’ve got this'));
 const saved=JSON.parse(localStorage.getItem('concept-cards:v1:preview:adrit'));
 assert.equal(saved.events.length,1);assert.equal(saved.events[0].usedHint,true);assert.equal(saved.events[0].cardId,'A1-1');
 assert.match(text(),/Fractions: forbidden inputs/);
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
test('skill filtering and a full four-card session reach a real summary',async()=>{
 await click(button('My library'));
 const select=document.querySelector('select');
 await act(async()=>{select.value='D.4';select.dispatchEvent(new window.Event('change',{bubbles:true}));await tick();});
 assert.equal(document.querySelectorAll('.skill-row').length,1);
 await click(document.querySelector('[aria-label="Study D.4: Linear functions over unit intervals"]'));
 assert.match(text(),/Card 1 of 4/);
 for(let i=0;i<4;i++){
  await click(button('Show refresher'));await click(button(i===1?'Nearly there':'I’ve got this'));
  if(i<3)await new Promise(resolve=>setTimeout(resolve,320));
 }
 assert.match(text(),/That’s a good bit of thinking/);assert.match(text(),/4 ideas/);
 assert.ok(button('Revisit these ideas'));assert.equal(document.querySelector('.summary-stats strong').textContent,'3');
});
test('targeted retry contains only the concepts marked for another look',async()=>{
 await click(button('Revisit these ideas'));assert.match(text(),/Card 1 of 1/);assert.match(text(),/Read the constant change/);
});
test('leaving a session preserves completed check-ins and exposes backup controls',async()=>{
 await click(button('Save and leave'));await click(button('Settings'));
 assert.ok(button('Export progress'));assert.ok(button('Restore progress'));
 assert.match(text(),/not connected|become available/);
 const saved=JSON.parse(localStorage.getItem('concept-cards:v1:preview:adrit'));
 assert.equal(saved.events.length,5);
});
