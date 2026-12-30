import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadProblems} from '../src/content.mjs';
import {registerProblemChecks,loadProblemChecks,chooseProblemTargets} from './browser-problem-registry.mjs';
import {selectScope,scopeForEvent} from '../scripts/select-browser-tests.mjs';
const rows=['MEC-001','MEC-002','MEC-003','MEC-004'].map(id=>({id,status:'formal',category:'MEC',track:'normal',formulaIds:[]}));
const fn=()=>{};
test('independent browser check discovery requires no common registry edit',async()=>{
  const d=mkdtempSync(join(tmpdir(),'browser-check-'));
  try{
    const url=pathToFileURL(d+sep);
    writeFileSync(join(d,'MEC-003.mjs'),'export default async function check(){return 3}');
    const map=await loadProblemChecks(rows,url);
    assert.deepEqual([...map.keys()],['MEC-003']);
    assert.equal(await map.get('MEC-003')({}),3);
    writeFileSync(join(d,'MEC-004.mjs'),'export const missing=1');
    await assert.rejects(loadProblemChecks(rows,url),/missing default check/);
  }finally{rmSync(d,{recursive:true,force:true});}
});
test('reject invalid, duplicate and unknown check IDs',()=>{
  for(const entries of [[['MEC-001.mjs',fn],['MEC-001.mjs',fn]],[['MEC-999.mjs',fn]],[['MEC-001.mjs',null]],[['bad.mjs',fn]]])assert.throws(()=>registerProblemChecks(entries,rows));
});
test('all migrated check modules load without registering a Playwright test',async()=>{
  const map=await loadProblemChecks(loadProblems().filter(p=>p.status==='formal'));
  assert.ok(map.has('EM-001')&&map.has('MEC-001')&&map.has('WAV-002'));
});
test('check-only diffs select their problem and preserve the daily policy',()=>{
  const data={oldProblems:rows,newProblems:rows,oldFormulas:[],newFormulas:[]};
  const s=selectScope({...data,paths:['tests/browser-problems/MEC-003.mjs']});
  assert.equal(s.mode,'selected');
  assert.deepEqual(s.problems,['MEC-003']);
  assert.deepEqual(s.changedProblems,['MEC-003']);
  assert.equal(selectScope({...data,paths:['tests/browser-problems/MEC-999.mjs']}).mode,'full');
  assert.equal(scopeForEvent('pull_request',s).mode,'smoke');
  assert.equal(scopeForEvent('schedule',s).mode,'full');
  assert.equal(scopeForEvent('workflow_dispatch',s).mode,'full');
});
test('direct problem changes precede neighbours, including problems without custom checks',()=>{
  const ids=rows.map(p=>p.id),checks=new Map([['MEC-001',fn],['MEC-004',fn]]);
  const scope={selection:'selected',problems:ids,changedProblems:['MEC-002','MEC-003'],shared:true};
  assert.deepEqual(chooseProblemTargets(rows,scope,checks).map(p=>p.id),['MEC-002','MEC-003']);
  assert.equal(chooseProblemTargets(rows,{...scope,changedProblems:ids},checks).length,2);
  assert.equal(chooseProblemTargets(rows,{selection:'representative'},checks).length,1);
  assert.equal(chooseProblemTargets(rows,{selection:'selected',problems:[]},checks).length,0);
});
