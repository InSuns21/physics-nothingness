import test from 'node:test';
import assert from 'node:assert/strict';
import {reverseParams,reverseState} from '../src/physics/capacitor-reverse.mjs';
const p={m:.02,b:2,C:.01,q0:.06,R:1,ratios:[.5,1,2],ratio:2,duration:6};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);
test('EM-038 limits, charge reversal, energy and conserved quantity',()=>{
 const a=reverseParams(p,2,1),b=reverseParams(p,2,2);
 close(a.C,.01);close(a.vf,2);close(a.qf,.04);close(b.vi,a.vf);close(b.qi,-a.qf);close(b.vf,-2/3);close(b.qf,-1/75);
 close(a.k*(a.qi-a.qf)**2/2,.06);close(b.k*(b.qi-b.qf)**2/2,.10666666666666667);
 for(const ratio of p.ratios)for(const stage of [1,2]){
 const c=reverseParams(p,ratio,stage),E0=c.m*c.vi*c.vi/2+c.qi*c.qi/(2*c.C);
 for(let j=0;j<=100;j++){const z=reverseState(c,j/100);close(c.m*z.v+c.b*z.q,c.P);close(z.K+z.U+z.H,E0);close(z.I,(z.q/c.C-c.b*z.v)/c.R);}
 }
 assert.ok(reverseParams(p,.5,2).vf>0);close(reverseParams(p,1,2).vf,0);assert.ok(b.vf<0);
 assert.throws(()=>reverseParams(p,0,1));assert.throws(()=>reverseState(a,1.1));
});
