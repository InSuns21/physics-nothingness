import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectScope,fromGit,scopeForEvent} from '../scripts/select-browser-tests.mjs';
const problems=Array.from({length:100},(_,i)=>({id:'MEC-'+String(i+1).padStart(3,'0'),status:'formal',track:'normal',category:'MEC',formulaIds:[],title:'p'+i}));
const formulas=[{id:'MEC-X',category:'MEC',relatedProblemIds:[]},{id:'ATM-X',category:'ATM',relatedProblemIds:[]}];
function select(p={}){
  return selectScope({paths:['content/problems/shm/SHM-003.json'],oldProblems:problems,newProblems:structuredClone(problems),oldFormulas:formulas,newFormulas:structuredClone(formulas),...p});
}
test('documentation, unknown, forced, missing and no semantic diff',()=>{
  assert.equal(select({paths:['plan/X.md','docs/audits/x.md']}).mode,'none');
  for(const path of ['src/render.mjs','tests/a.spec.mjs','package-lock.json','unknown','content/new.json'])assert.equal(select({paths:[path]}).mode,'full');
  assert.equal(select({force:true}).mode,'full');assert.equal(fromGit('').mode,'full');
  assert.equal(select().mode,'none');
});
test('one of 100 changes without expanding to every problem',()=>{
  const p=structuredClone(problems);p[42].title='new';
  const s=select({newProblems:p});assert.equal(s.mode,'selected');assert.deepEqual(s.problems,['MEC-043']);
  assert.deepEqual(s.listings,['categories/mec.html','index.html','problems.html']);
});
test('added problem changes neighbouring navigation; multi-ID changes',()=>{
  const p=structuredClone(problems);p.splice(10,0,{...p[10],id:'MEC-010A'});p[0].title='x';
  const s=select({newProblems:p});assert.equal(s.mode,'selected');
  assert.deepEqual(s.problems,['MEC-001','MEC-010','MEC-010A','MEC-011']);
});
test('formula dependencies are selected in both directions',()=>{
  const p=structuredClone(problems);p[0].formulaIds=['MEC-X'];
  const oldF=structuredClone(formulas);oldF[0].relatedProblemIds=[p[0].id];
  const f=structuredClone(oldF);f[0].meaning='changed';
  const s=select({paths:['content/formulas/shm.json'],oldProblems:p,newProblems:p,oldFormulas:oldF,newFormulas:f});
  assert.deepEqual(s.problems,[p[0].id]);assert.deepEqual(s.formulas,['MEC-X']);assert.deepEqual(s.categories,['MEC']);
  const p2=structuredClone(p);p2[0].title='changed';
  assert.deepEqual(select({oldProblems:p,newProblems:p2,oldFormulas:oldF,newFormulas:oldF}).formulas,['MEC-X']);
});
test('removal, rename, duplicate, category/status change and bad dependency fail closed',()=>{
  const p=structuredClone(problems);
  for(const n of [p.slice(1),[...p,p[0]],p.map((x,i)=>i?x:{...x,id:'MEC-999'}),p.map((x,i)=>i?x:{...x,status:'fixture'}),p.map((x,i)=>i?x:{...x,formulaIds:['NOPE']})])
    assert.equal(select({newProblems:n}).mode,'full');
  assert.equal(select({newFormulas:[{...formulas[0],category:'SHM'},formulas[1]]}).mode,'full');
  assert.equal(select({newProblems:null}).mode,'full');
  assert.equal(select({newProblems:p.slice().reverse()}).mode,'none'); // problems are ordered by canonical ID
  assert.equal(select({newFormulas:formulas.slice().reverse()}).mode,'full');
});

test('reciprocal link addition to a formula shared by 100 problems stays local',()=>{
  const p=problems.map(x=>({...x,formulaIds:['MEC-X']}));
  const oldF=[{...formulas[0],relatedProblemIds:p.map(x=>x.id)},formulas[1]];
  const added={...p[99],id:'MEC-101'};
  const f=[{...oldF[0],relatedProblemIds:[...oldF[0].relatedProblemIds,added.id]},oldF[1]];
  const s=select({paths:['content/problems/shm/SHM-003.json','content/formulas/shm.json'],oldProblems:p,newProblems:[...p,added],oldFormulas:oldF,newFormulas:f});
  assert.equal(s.mode,'selected');assert.deepEqual(s.problems,['MEC-100','MEC-101']);assert.deepEqual(s.formulas,['MEC-X']);
});

test('content-only unit tests do not expand formula data diff to full',()=>{
  const f=structuredClone(formulas);f[1].meaning='revised';
  const expected={mode:'selected',reason:'ID-level data diff',problems:[],formulas:['ATM-X'],categories:['ATM'],listings:['index.html']};
  for(const path of ['tests/thermal-formulas.test.mjs','tests/atomic-formulas.test.mjs']){
    assert.deepEqual(select({paths:['content/formulas/shm.json',path,'plan_progress/X.md'],newFormulas:f}),expected);
    assert.equal(select({paths:[path]}).mode,'none');
    assert.equal(select({paths:['content/formulas/shm.json',path,'tests/atomic-formulas.spec.mjs'],newFormulas:f}).mode,'full');
  }
  for(const path of ['tests/select-browser-tests.test.mjs','tests/unknown-formulas.test.mjs','tests/ci-scope.mjs','scripts/select-browser-tests.mjs','src/render.mjs']){
    assert.equal(select({paths:['content/formulas/shm.json',path],newFormulas:f}).mode,'full');
  }
});

test('full E2E is reserved for daily or explicit manual events, even on unknown shared changes',()=>{
  for(const event of ['pull_request','push']){
    const unknown=scopeForEvent(event,select({paths:['src/render.mjs']}));
    assert.equal(unknown.mode,'smoke');assert.equal(unknown.selection,'representative');
    assert.equal(scopeForEvent(event,fromGit('')).mode,'smoke');
    assert.equal(scopeForEvent(event,select({paths:['plan/X.md']})).mode,'none');
    const p=structuredClone(problems);p[0].title='changed';
    const diff=scopeForEvent(event,select({newProblems:p}));
    assert.equal(diff.mode,'smoke');assert.equal(diff.selection,'selected');assert.deepEqual(diff.problems,['MEC-001']);
    assert.equal(scopeForEvent(event,{...select({newProblems:p}),shared:true}).shared,true);
  }
  for(const event of ['schedule','workflow_dispatch'])assert.equal(scopeForEvent(event,select()).mode,'full');
  assert.throws(()=>scopeForEvent('unknown',select()));
});
