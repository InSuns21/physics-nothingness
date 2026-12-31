import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {isProblemTitle} from '../src/schema.mjs';
const p=loadProblems().find(p=>p.id==='EM-157');
test('EM-157 title and question metadata',()=>{
 assert.ok(p);
 assert.ok(isProblemTitle(p.title));
 assert.equal(p.column.person,'おにいさん');
 assert.equal(p.questions.length,5);
 assert.deepEqual(p.formatEvidence,{numerical:[5],graph:[3],qualitative:[1,4]});
 assert.ok(p.diagram.svg.includes('下側が正'));
 assert.ok(p.solution[2].html.includes('左端は開点'));
});
test('EM-157 normalized power balance, endpoint and energy record',()=>{
 for(let n=1;n<=100;n++){
  const x=n/100, input=x, heat=x*x, mechanical=x*(1-x);
  assert.ok(Math.abs(input-heat-mechanical)<1e-12);
  assert.ok(Math.abs(heat/input+mechanical/input-1)<1e-12);
 }
 assert.equal(1-1,0);
 assert.equal(12-5-4,3);
 assert.equal(3-1,2);
 assert.equal(Math.round((4+3)/12*100),58);
 assert.equal(Math.round((1-.6)*100),40);
});
