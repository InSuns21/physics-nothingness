import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collectContent,loadContent} from '../src/content.mjs';
import {selectScope} from '../scripts/select-browser-tests.mjs';
const fp='content/formulas/mec.json',p1='content/problems/mec/MEC-001.json',p2='content/problems/mec/MEC-002.json';
const formula={id:'MEC-X',category:'MEC'};
const problem=id=>({id,category:'MEC',track:'normal',status:'formal',formulaIds:['MEC-X']});
const load=(rows,opts)=>collectContent(Object.keys(rows),path=>JSON.stringify(rows[path]),opts);
test('a problem-only addition generates reciprocal formula links and local CI scope',()=>{
  const data={[fp]:[formula],[p1]:problem('MEC-001')};
  const old=load(data),now=load({...data,[p2]:problem('MEC-002')});
  assert.deepEqual(old.formulas[0].relatedProblemIds,['MEC-001']);
  assert.deepEqual(now.formulas[0].relatedProblemIds,['MEC-001','MEC-002']);
  assert.equal(Object.hasOwn(formula,'relatedProblemIds'),false);
  const s=selectScope({paths:[p2],oldProblems:old.problems,newProblems:now.problems,oldFormulas:old.formulas,newFormulas:now.formulas});
  assert.equal(s.mode,'selected');assert.deepEqual(s.problems,['MEC-001','MEC-002']);assert.deepEqual(s.formulas,['MEC-X']);
});
test('stored backlinks, unknown references and duplicate links fail closed',()=>{
  const p=problem('MEC-001');
  assert.throws(()=>load({[fp]:[formula],[p1]:{...p,formulaIds:['MISSING']}}),/unknown formula/);
  assert.throws(()=>load({[fp]:[formula],[p1]:{...p,formulaIds:['MEC-X','MEC-X']}}),/duplicate/);
  const legacy={[fp]:[{...formula,relatedProblemIds:['STALE']}],[p1]:p};
  assert.throws(()=>load(legacy),/obsolete stored/);
  assert.deepEqual(load(legacy,{allowStoredBacklinks:true}).formulas[0].relatedProblemIds,['MEC-001']);
});
test('every current backlink equals the independent forward-reference selection',()=>{
  const {problems,formulas}=loadContent();
  for(const f of formulas){
    assert.deepEqual(f.relatedProblemIds,problems.filter(p=>p.formulaIds.includes(f.id)).map(p=>p.id).sort(),f.id);
  }
});
