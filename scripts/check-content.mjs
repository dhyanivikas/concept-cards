import assert from 'node:assert/strict';
import katex from 'katex';
import cards from '../src/cards.ts';
import { skills } from '../src/curriculum.ts';

assert.equal(cards.length,84);assert.equal(Object.keys(skills).length,21);
assert.equal(new Set(cards.map(c=>c.id)).size,cards.length,'Card IDs must be unique');
for(const section of ['A','B','C','D'])assert.ok(cards.filter(c=>c.section===section).length>=8,`${section}: at least eight problems required`);
let expressions=0;
for(const [skill] of Object.entries(skills))assert.equal(cards.filter(c=>c.skill===skill).length,4,`${skill}: exactly four cards expected in this release`);
for(const card of cards){
 assert.ok(skills[card.skill]);assert.equal(card.section,card.skill[0]);
 for(const field of ['prompt','hint','answer','explanation','takeaway']){
  assert.ok(card[field].trim(),`${card.id}: missing ${field}`);
  assert.equal((card[field].match(/\$/g)||[]).length%2,0,`${card.id}: unpaired math delimiters`);
  for(const match of card[field].matchAll(/\$([^$]+)\$/g)){katex.renderToString(match[1],{throwOnError:true,trust:false});expressions++;}
 }
 assert.ok(card.prompt.trim().split(/\s+/).length<=45,`${card.id}: keep the problem short`);
 if(card.graphOnFront)assert.ok(card.graph,`${card.id}: front diagram is missing`);
 if(card.graph){assert.ok(card.graph.label);for(const p of card.graph.points||[])assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));}
}
console.log(`Validated ${cards.length} cards across ${Object.keys(skills).length} skills; ${expressions} mathematical expressions render successfully.`);
