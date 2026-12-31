import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/opt/OPT-017.json',import.meta.url),'utf8'));
test('OPT-017 composite focal plane and screen bounds',()=>{
 const basis=[[0,2],[3,0],[3,4]],list=c=>{
 const set=new Set(['0,0']);
 for(const [a,b] of basis)for(let m=-12;m<=12;m++)if(Math.abs(m*a)<=c&&Math.abs(m*b)<=c)set.add([m*a,m*b].join(','));
 return set;
 };
 assert.equal(list(6.5).size,13);assert.deepEqual([...list(3.5)].sort(),['-3,0','0,-2','0,0','0,2','3,0'].sort());
 const K=0.300*500e-9/1e-3;
 for(const [i,[a,b]] of basis.entries())assert.ok(Math.abs(K/Math.hypot(a,b)*1e6-[75,50,30][i])<1e-10);
 assert.equal(3*4+4*(-3),0);
 assert.equal((p.questions[3].html.match(/data-spot="1"/g)||[]).length,13);
 assert.ok(Math.abs((Math.sqrt(1+0.02**2)-1)-0.0002)<1e-7);
});
test('OPT-017 finite slit and half aperture',()=>{
 const amp=(n,phase)=>Math.hypot(...[Math.cos,Math.sin].map(fn=>Array.from({length:n},(_,j)=>fn(j*phase)).reduce((a,b)=>a+b,0)));
 const N=40;
 assert.equal((amp(N/2,0)/amp(N,0))**2,0.25);
 assert.ok(amp(N,2*Math.PI/N)<1e-10);
 assert.ok(amp(N/2,4*Math.PI/N)<1e-10);
 assert.ok(amp(N/2,2*Math.PI/N)>1);
 assert.ok(Math.abs(Math.sin(Math.PI*4/4))<1e-12);
 assert.ok(Math.sin(Math.PI/4)>0);
});
