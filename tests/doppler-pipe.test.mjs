import test from 'node:test';
import assert from 'node:assert/strict';
import {pipeState,pipeGraphic,pipeOutput} from '../src/physics/doppler-pipe.mjs';
const p={c:340,f0:850,e:.01,n:2},near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('open pipe: exact forward and inverse measurements',()=>{
  const {approach:a,recede:r}=pipeState(p,17);
  near(a.wavelength,.38);near(r.wavelength,.42);near(a.length,.37);near(r.length,.41);
  const q=pipeState({...p,n:3},17);
  near(q.approach.length,.56);near(q.recede.length,.62);
  const da=q.approach.length-a.length,dr=q.recede.length-r.length;
  near((dr-da)/(dr+da),.05);near((r.length-a.length)/(dr-da),2);near(2*da-a.length,.01);
  near(a.frequency*a.wavelength,p.c);near(r.frequency*r.wavelength,p.c);
  const z=pipeState(p,0);near(z.approach.length,z.recede.length);
  for(let u=1;u<=34;u++){const {approach:a,recede:r}=pipeState(p,u);assert.ok(a.length<r.length&&a.frequency>r.frequency);}
  assert.throws(()=>pipeState(p,340));assert.throws(()=>pipeState(p,-1));assert.throws(()=>pipeState({...p,e:10},17));
  assert.match(pipeGraphic(p,17),/37\.0 cm/);assert.match(pipeOutput(p,17),/41\.0 cm/);
});
