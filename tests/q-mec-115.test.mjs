import test from 'node:test';
import assert from 'node:assert/strict';
import {latitudeParams,latitudeState,latitudeGeometry,latitudeGraphic,latitudeOutput} from '../src/physics/latitude-plumb.mjs';
import {loadProblems} from '../src/content.mjs';
const p=latitudeParams(loadProblems().find(x=>x.id==='MEC-115').animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('MEC-115 measured angular velocity and limits',()=>{
 near(p.omega,2e-4);
 const e=latitudeState(p,0),n=latitudeState(p,90),s=latitudeState(p,45);
 near(e.gr,9.8);near(e.gt,0);near(e.cf,.2);
 near(n.gr,10);near(n.gt,0);near(n.cf,0);
 near(s.gr,9.9);near(s.gt,.1);near(s.tan,1/99);near(s.g,Math.sqrt(98.02));
 assert.match(latitudeOutput(s),/傾き 0\.58°/);
 for(const d of [0,15,45,75,90]){const z=latitudeState(latitudeParams({...p,k:0}),d);near(z.gr,10);near(z.gt,0);near(z.beta,0);}
 assert.throws(()=>latitudeParams({...p,k:p.g0}),RangeError);assert.throws(()=>latitudeState(p,-1),RangeError);assert.throws(()=>latitudeState(p,91),RangeError);
});
test('MEC-115 inertial Cartesian acceleration and diagram endpoints',()=>{
 for(let d=0;d<=90;d++){
  const s=latitudeState(p,d),q=latitudeGeometry(s);
  // Convert local inward/equatorward components to Cartesian horizontal/vertical.
  const gx=-s.gr*s.c+s.gt*s.s,gz=-s.gr*s.s-s.gt*s.c;
  near(gx,-p.g0*s.c+p.k*s.c);near(gz,-p.g0*s.s);
  // T/m = -g_app; adding gravity in the inertial frame gives centripetal acceleration.
  near(-gx-p.g0*s.c,-p.omega*p.omega*s.r);near(-gz-p.g0*s.s,0);
  near(Math.hypot(q.P[0]-q.O[0],q.P[1]-q.O[1]),q.R);
  near(Math.hypot(q.bob[0]-q.anchor[0],q.bob[1]-q.anchor[1]),q.L);
  near(Math.tan(q.displayAngle),15*s.tan);
  const svg=latitudeGraphic(p,d);assert.match(svg,/data-latitude-string/);assert.ok(!/NaN|Infinity/.test(svg));
 }
 assert.ok(!latitudeGraphic(p,90).includes('data-latitude-centrifugal'));
});
