import test from 'node:test';
import assert from 'node:assert/strict';
import {refraction,reflection,crestSegments,waterGraphic,waterOutput} from '../src/physics/water-wave-fronts.mjs';
const p={f:2,c1:.3,c2:.2,c:.3,d:.12,p:.18};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('wave speeds and boundary phase',()=>{
  const a=refraction(.3,.2,2,30);near(a.l1,.15);near(a.l2,.1);near(a.s2,1/3);near(a.D,.3);near(a.s1/a.l1,a.s2/a.l2);
  for(const t of [0,.13,.49,1.2]){
    const l=crestSegments(Math.sqrt(1-a.s1*a.s1),a.s1,a.l1,2,t,-.36,0,-.18,.18);
    const r=crestSegments(Math.sqrt(1-a.s2*a.s2),a.s2,a.l2,2,t,0,.36,-.18,.18);
    const atWall=ss=>ss.flatMap(s=>s.points.filter(q=>Math.abs(q[0])<1e-9).map(q=>[s.n,q[1]])).sort((a,b)=>a[0]-b[0]);
    const u=atWall(l),v=atWall(r);assert.equal(u.length,v.length);for(let i=0;i<u.length;i++){assert.equal(u[i][0],v[i][0]);near(u[i][1],v[i][1]);}
  }
  const critical=Math.asin(2/3)*180/Math.PI;
  assert.equal(refraction(.2,.3,2,critical-.01).kind,'transmit');
  assert.equal(refraction(.2,.3,2,critical).kind,'critical');
  assert.equal(refraction(.2,.3,2,critical+.01).kind,'none');
  assert.equal(refraction(.2,.3,2,60).angle2,null);assert.equal(refraction(.3,.2,2,0).D,null);
});
test('reflection first arrival and mirror path',()=>{
  const a=reflection(p,.39),b=reflection(p,.4),c=reflection(p,1);
  assert.equal(a.reflected,false);assert.equal(b.reflected,true);near(c.first,.4);near(c.direct,.6);near(c.arrival,1);near(c.radius,.3);
  assert.match(waterOutput(p,'reverse',60,0),/進行屈折波なし/);
  assert.match(waterOutput(p,'reflect',30,.39),/反射前/);
  assert.match(waterOutput(p,'reflect',30,.4),/反射波あり/);
  for(const mode of ['forward','reverse','reflect'])for(const angle of [0,30,40,60])for(const t of [0,.4,1.2])assert.doesNotMatch(waterGraphic(p,mode,angle,t),/NaN|Infinity/);
});
