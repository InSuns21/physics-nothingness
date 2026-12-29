import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {slidingParams,slidingState,slidingGeometry,slidingGraphic} from '../src/physics/sliding-load.mjs';
const data=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url)));
const p=slidingParams(data.find(x=>x.id==='MEC-009').animation.params);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('sliding: endpoint and inverse observation values',()=>{
  close(p.ts,1);close(p.V,2);close(p.m*(p.v0/p.V-1),p.M);close((p.v0-p.V)/(p.g*p.ts),p.mu);
  const s=slidingState(p,1);close(s.xm,4);close(s.xM,1);close(s.rel,3);close(s.heat,12);close(s.K,6);
  const end=slidingState(p,2);close(end.xm,6);close(end.xM,3);close(end.vr,0);close(end.heat,12);
  assert.throws(()=>slidingParams({...p,mu:0}));assert.throws(()=>slidingParams({...p,duration:.5}));assert.throws(()=>slidingState(p,-1));
});
test('sliding: momentum, energy, contact and continuity',()=>{
  for(let i=0;i<=200;i++){
    const t=i/100,s=slidingState(p,t),g=slidingGeometry(p,t);
    close(p.m*s.vm+p.M*s.vM,p.m*p.v0);close(s.K+s.heat,p.m*p.v0*p.v0/2);
    assert.ok(s.vr>=0&&s.heat>=0&&s.rel>=0);
    close(g.wheelY+g.wheelR,g.floorY);close(g.wheelY-g.wheelR,g.deckY+g.deckH);assert.ok(g.load>=g.left&&g.load+g.loadW<=g.left+g.width&&g.left+g.width<400);
  }
  const a=slidingState(p,1-1e-7),b=slidingState(p,1+1e-7);
  for(const k of ['vm','vM','xm','xM','heat'])assert.ok(Math.abs(a[k]-b[k])<1e-5,k);
  const graphic=slidingGraphic(p,1);
  assert.match(graphic,/data-slide-load/);assert.match(graphic,/>2\.0<\/text>/);assert.match(graphic,/stroke-dasharray="9 4"/);
});
