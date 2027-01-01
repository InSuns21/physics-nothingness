import test from 'node:test';
import assert from 'node:assert/strict';
import {rassParams,rassState,rassGraphic} from '../src/physics/rass-coherence.mjs';
const p=rassParams({f:5e7,w:342,c:3e8,n:5,duration:5});
const close=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('RASS time-of-flight and phase speed in moving air',()=>{
 const {c,f}=p;
 for(const [delay,shift,u,h,v,T] of [[10e-6,114,2,1500,340,289],[40e-6,106,-2,6000,320,256]]){
  close(c*delay/2,h,1e-8);
  const w=c*shift/(2*f);
  close(w-u,v,1e-8);
  close(289*((w-u)/340)**2,T);
  const exact=c*shift/(2*f-shift);
  assert.ok(Math.abs(w-exact)<.001);
  close(2*f*exact/(c+exact),shift);
 }
 close(c*1e-6/2,150);
});
test('independent intersection of light rays with moving planes',()=>{
 const {c,w,f}=p, z0=1500,dt=1/f;
 const reflection=(e,z)=>(z+c*e)/(c-w);
 const arrival=(e,z)=>{const t=reflection(e,z);return t+(z+w*t)/c;};
 const separation=arrival(dt,z0)-arrival(0,z0);
 close(1/separation,f*(c-w)/(c+w),.01);
 const receive=arrival(0,z0);
 const emitAt=(z)=>{const t=(c*receive-z)/(c+w);return t-(z+w*t)/c;};
 close((emitAt(z0)-emitAt(z0+p.d0))*f,1,1e-6);
});
test('moving density planes, exact constructive condition and off-resonance response',()=>{
 const s=rassState(p,1,0),s2=rassState(p,1,1),off=rassState(p,1.15,0);
 close(s.fs,p.shift);close(s.d,p.d0);close(s.delta,2*Math.PI);close(s.power,1);
 for(let i=0;i<p.n;i++)close(s2.planes[i].z-s.planes[i].z,s.d);
 const alpha=off.delta/2;
 close(off.power,(Math.sin(p.n*alpha)/(p.n*Math.sin(alpha)))**2);
 assert.ok(off.power<.5);
 assert.match(rassGraphic(p,1,0),/data-rass-plane="4"/);
 assert.throws(()=>rassState(p,0,0),RangeError);
});
