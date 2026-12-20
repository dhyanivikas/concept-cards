import { problemId } from '../../src/identity.ts';

export function fixtureCourse(id, { title='Fixture course', subjectId='science', subjectTitle='Science', sectionId='A', count=8 }={}) {
 const manifest={id,subjectId,subjectTitle,title,level:'Test level',problemCount:count,
  sections:[{id:sectionId,title:'Fixture section',description:'A section used only by tests.',color:'sage',minutes:'2–4 min'}],
  skills:{basics:{title:'Fixture concept',sectionId}}};
 const cards=Array.from({length:count},(_,i)=>({id:problemId(id,`A1-${i+1}`),localId:`A1-${i+1}`,courseId:id,section:sectionId,skill:'basics',type:'Understand',title:'Internal fixture concept',prompt:`Fixture problem ${i+1}: what is 1 + 1?`,hint:'Add one more.',answer:'2.',explanation:'One plus one is two.',takeaway:'Combine the two quantities.'}));
 return {manifest,cards,registration:{manifest,load:async()=>({default:cards})}};
}
