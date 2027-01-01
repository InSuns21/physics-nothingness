import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/mix/MIX-132.json',import.meta.url)));
test('MIX-132 pressure sweep and inversion',()=>{
 const S=.004,T=300,W=.18,a=4e-5,bA=20e-9,bB=10e-9;
 const delta=T*((1+2*a/S)**2-1);
 const a2=S/2*(Math.sqrt(1+delta/T)-1);
 assert.ok(Math.abs(delta-12.12)<1e-10);
 assert.ok(Math.abs(a-a2)<1e-15);
 const ratio=(U,b)=>2*W**2/U/b**2;
 assert.ok(Math.abs(ratio(900,bA)/1.8e11-1)<1e-12);
 assert.ok(Math.abs(ratio(3600,bB)/ratio(900,bA)-1)<1e-12);
 for(const [x,A,B] of [[1,24,14],[2,28,18],[3,32,22]]){
 assert.ok(Math.abs((bA+a*x*1e-4)*1e9-A)<1e-10);
 assert.ok(Math.abs((bB+a*x*1e-4)*1e9-B)<1e-10);
 }
 assert.ok(Math.abs((bB/18e-9)**2-25/81)<1e-12);
 assert.ok(Math.abs(.01*bB/a-2.5e-6)<1e-15);
 assert.equal(p.questions.length,5);
 assert.equal(p.solution.length,5);
 assert.equal(p.id,'MIX-132');
});
