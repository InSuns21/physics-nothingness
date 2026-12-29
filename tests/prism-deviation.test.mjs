import test from 'node:test';
import assert from 'node:assert/strict';
import {prismParams,prismState,prismGeometry,prismGraphic,prismGraph,prismOutput} from '../src/physics/prism-deviation.mjs';
const n=Math.SQRT2,p={n,start:20},near=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('minimum, reversibility, critical endpoints and table',()=>{
  const c=prismParams(p);near(c.lo,15);near(c.hi,45);assert.equal(c.min,16);assert.equal(c.max,44);
  const m=prismState(n,30);near(m.i,45);near(m.e,45);near(m.delta,30);
  assert.equal(prismState(n,15).grazing,true);assert.equal(prismState(n,45).grazing,true);assert.throws(()=>prismState(n,14.99));assert.throws(()=>prismState(n,45.01));
  for(let r=16;r<=44;r++){const a=prismState(n,r),b=prismState(n,60-r);near(a.i,b.e);near(a.e,b.i);near(a.delta,b.delta);if(r!==30)assert.ok(a.delta>30);}
  near(prismState(n,20).i,28.926649299759944);near(prismState(n,20).e,65.3728783091615);near(prismState(n,20).delta,34.29952760892145);
  near(2*Math.sin(46*Math.PI/180)-n,.024466038304207016);
});
test('ray intersections and angles match triangular faces across slider',()=>{
  const {min,max}=prismParams(p);
  const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  for(let r=min;r<=max;r++){
    const g=prismGeometry(n,r);
    near(g.P[1]-g.A[1],-Math.sqrt(3)*(g.P[0]-g.A[0]));
    near(g.Q[1]-g.A[1],Math.sqrt(3)*(g.Q[0]-g.A[0]));
    assert.ok(g.Q[1]>g.A[1]&&g.Q[1]<g.C[1]);
    near(30-angle(g.start,g.P),g.i);near(30-angle(g.P,g.Q),r);near(angle(g.P,g.Q)+30,g.s);near(angle(g.Q,g.end)+30,g.e);
    for(const [x,y] of [g.start,g.end,g.P,g.Q])assert.ok(x>0&&x<460&&y>0&&y<252);
    assert.match(prismGraphic(n,r),/data-prism-ray/);assert.match(prismGraph(p,r),/data-prism-point/);
    assert.ok(!/NaN|Infinity/.test(prismGraphic(n,r)+prismGraph(p,r)));
  }
  assert.match(prismOutput(p,30),/δ = 30.00°/);
});
