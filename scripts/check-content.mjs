import assert from 'node:assert/strict';
import katex from 'katex';
import { familyCurriculum } from '../src/curriculum.ts';
import { validateCurriculum, validateCourseCards } from '../src/catalog.ts';

validateCurriculum(familyCurriculum);
const allIds = new Set(); let count=0, expressions=0, skills=0;
for (const registration of familyCurriculum.courses) {
 const course=registration.manifest;
 const {default: cards}=await registration.load();
 validateCourseCards(course,cards);skills+=Object.keys(course.skills).length;
 for(const card of cards){
  assert.ok(!allIds.has(card.id),`Problem ID ${card.id} collides across courses`);allIds.add(card.id);count++;
  for(const field of ['prompt','hint','answer','explanation','takeaway']){
   assert.equal((card[field].match(/\$/g)||[]).length%2,0,`${card.id}: unpaired math delimiters`);
   for(const match of card[field].matchAll(/\$([^$]+)\$/g)){katex.renderToString(match[1],{throwOnError:true,trust:false});expressions++;}
  }
  assert.ok(card.prompt.trim().split(/\s+/).length<=45,`${card.id}: keep the problem short`);
  if(card.graphOnFront)assert.ok(card.graph,`${card.id}: front diagram is missing`);
  if(card.graph){assert.ok(card.graph.label);for(const point of card.graph.points||[])assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.y));}
 }
}
console.log(`Validated ${count} problems in ${familyCurriculum.courses.length} courses across ${skills} topic tags; ${expressions} math expressions render.`);
