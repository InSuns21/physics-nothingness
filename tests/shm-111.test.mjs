import test from 'node:test';
import assert from 'node:assert/strict';
import {params,forces,symmetric,slowLimit,trajectory,state} from '../src/physics/shm-111.mjs';
const p={m:1,g:10,muS:.6,muD:.4,k1:20,k2:10,V:.01,k0:20,total:100,duration:12};
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('SHM-111 exact symmetric motion and limiting transfer force',()=>{
  const s=symmetric(p);near(s.a,.1);near(s.plus,.3);near(s.minus,.1);near(s.T,20.712479806937);near(s.Q,1.65699838455);
  near(slowLimit(p,20).forceB,5);near(slowLimit(p,60).forceB,6);near(slowLimit(p,100).forceB,19/3);
  assert.deepEqual(forces(p,[.3,.01,.3,.01]),[-6,-3]);
  assert.throws(()=>params({...p,muD:.7}),RangeError);
  for(const k0 of [0,100]){
    const tr=trajectory(p,{k0,symmetricMode:true});
    for(const q of tr.samples){near(q.xA,q.xB);near(q.vA,q.vB);assert.equal(q.modeA,q.modeB);}
    const a=tr.events.filter(e=>e.box==='A');near(a[0].t,30);near(a[1].t-a[0].t,s.tau);near(a[1].xA,s.minus);near(a[2].t-a[0].t,s.T);
  }
});
test('SHM-111 finite-speed stick and slip, weak and strong coupling, refinement',()=>{
  for(const k0 of [0,20,100]){
    const tr=trajectory(p,{k0}),fine=trajectory(p,{k0,step:.005});
    const a=tr.events[0],ra=tr.events.find(e=>e.box==='A'&&e.to===0),b=tr.events.find(e=>e.box==='B'&&e.from===0);
    assert.equal(a.box,'A');near(a.t,30);assert.equal(b.t<ra.t,k0===100);
    assert.equal(tr.events.length,fine.events.length);
    for(let i=0;i<tr.events.length;i++){const x=tr.events[i],y=fine.events[i];assert.equal(x.box,y.box);assert.equal(x.to,y.to);near(x.t,y.t,1e-3);}
    for(const q of tr.samples){
      for(const [mode,v,f] of [[q.modeA,q.vA,q.fA],[q.modeB,q.vB,q.fB]]){
        if(mode===0){near(v,p.V);assert.ok(Math.abs(f)<=6+1e-6);}
        else assert.ok(mode*(v-p.V)>=-1e-7);
      }
    }
    near(state(tr,0).t,0);near(state(tr,1).t,100);
  }
});
