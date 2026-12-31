import test from 'node:test';
import assert from 'node:assert/strict';
import {critical,state} from '../src/physics/shm-114.mjs';
const p={m:.1,M:.2,k:10,g:10,h:1.5,duration:6};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('SHM-114 threshold, momentum, elastic and inelastic energy, contact',()=>{
 near(critical(p),1.2);
 for(const e of [0,1])for(const ratio of [.5,1,1.25,2]){
 const first=state(p,0,ratio,e),last=state(p,1,ratio,e),u=Math.sqrt(2*p.g*first.h);
 near(p.m*first.speedA+p.M*first.speedB,-p.m*u);
 near(first.speedA-first.speedB,e*u);
 const E=s=>.5*p.m*s.speedA**2+.5*p.M*s.speedB**2+p.g*(p.m*s.zA+p.M*s.zB)+.5*p.k*s.zB**2;
 near(E(first)+first.loss,.5*p.m*u*u+p.g*(p.m+p.M)*first.zB+.5*p.k*first.zB**2);
 for(let i=0;i<=100;i++){const s=state(p,i/100,ratio,e);near(E(s),E(first));assert.ok(s.zA>=s.zB-1e-10);assert.ok(s.N>=0);}
 if(e===0&&ratio>1){near(last.zB,0);near(last.N,0);near(last.speedA**2/(2*p.g),last.apex);}
 else if(e===0){near(last.speedA,0);assert.ok(last.zB<=1e-10);}
 else{near(last.speedB,0);}
 }
 near(state(p,1,1.25,0).apex,1/30);
 near(state(p,0,1.25,0).loss,1);
 near(-state(p,1,1.25,1).zB,.2+2*Math.sqrt(30)/(3*Math.sqrt(50)));
 assert.equal(state(p,1,1,0).stage,'限界・折返し');
});
