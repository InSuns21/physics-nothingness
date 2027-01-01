import test from 'node:test';
import assert from 'node:assert/strict';
import {neonParams,neonState} from '../src/physics/em-161.mjs';
const p=neonParams({E:6,r:10,R:20,L:.6,V0:60,Ic:.1,a:100,b:200});
test('neon current is continuous, monotone, and extinguishes within analytic bounds',()=>{
 assert.ok(Math.abs(neonState(p,0).I-.2)<1e-12);
 assert.ok(Math.abs(neonState(p,0).terminal+90)<1e-10);
 assert.ok(Math.abs(neonState(p,p.T1).I-.1)<1e-12);
 assert.ok(p.T1<p.T2);
 assert.ok(p.end>.06*(1/94+1/72)&&p.end<.06*(1/72+1/60));
 let prev=p.I0;for(let j=1;j<=100;j++){const s=neonState(p,p.end*j/100);assert.ok(s.I<=prev+1e-12);prev=s.I;}
 assert.equal(neonState(p,p.end).I,0);assert.equal(neonState(p,p.end).U,0);
});
test('independent midpoint quadrature conserves magnetic energy',()=>{
 const n=10000,dt=p.end/n;let W=0,H=0;
 for(let j=0;j<n;j++){const s=neonState(p,(j+.5)*dt);W+=s.U*s.I*dt;H+=p.R*s.I*s.I*dt;}
 assert.ok(Math.abs(W+H-.012)<1e-8);
 assert.ok(W>=.01125);
});
