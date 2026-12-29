import {loadProblems} from '../src/content.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {photoParams,photoState,photoDensity,photoGraphic} from '../src/physics/photoelectron-filter.mjs';
const p=photoParams(loadProblems().find(q=>q.id==='ATM-001').animation.params),near=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t,a+' != '+b);
test('photoelectrons: thresholds, inverse current and detection',()=>{
  assert.equal(p.EA,3);assert.equal(p.EB,2);
  const a0=photoState(p,0),a1=photoState(p,1);
  near(a0.total,10);near(a1.total,7);near(a1.A,4);near(a1.B,3);
  const satB=(7-2/3*10)/(3/4-2/3);near(satB,4);near(10-satB,6);
  const a25=photoState(p,2.5);near(a25.total,1);near(a25.B,0);near(a25.fraction,.1);near(a25.total*1e-6/1.6e-19,6.25e12,.01);
  near(photoState(p,2).total,2);near(photoState(p,3).total,0);near(photoState(p,3.5).total,0);
});
test('photoelectrons: density integrals, continuity and monotonicity',()=>{
  let last=Infinity;
  for(let i=0;i<=350;i++){const V=i/100,s=photoState(p,V);assert.ok(s.total<=last+1e-10);last=s.total;
    for(const k of ['A','B']){const width=Math.max(0,p['E'+k]-V),n=100;let area=0;for(let j=0;j<n;j++)area+=photoDensity(p,k,V+(j+.5)*width/n)*width/n;near(area,s[k],1e-8);}
  }
  assert.throws(()=>photoState(p,-1));assert.throws(()=>photoParams({...p,photon:1}));assert.match(photoGraphic(p,2.5),/data-photo-point/);
});
