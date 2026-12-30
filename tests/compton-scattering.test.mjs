import {test} from 'node:test';
import assert from 'node:assert/strict';
import {comptonState,comptonGraphic,comptonAnimation} from '../src/physics/compton-scattering.mjs';
const p={lambda:4.8,Lambda:2.4,hc:1.24};
const near=(x,y,tol=1e-9)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' != '+y);
test('Compton scattering: inverse measurement, energy and momentum, limiting directions',()=>{
  near(2*(7.2-6),p.Lambda);near(7.2-p.Lambda,p.lambda);
  near(comptonState(p,60,1).w,6);near(comptonState(p,180,1).w,9.6);
  const s=comptonState(p,90,1);near(s.w,7.2);near(s.E0,.2583333333333);near(s.E,.1722222222222);near(s.K,.0861111111111);near(s.pe,Math.hypot(s.E0,s.E));near(-s.py/s.px,2/3);
  for(const angle of [0,1,30,60,90,120,179,180]){
    const x=comptonState(p,angle,1),theta=angle*Math.PI/180;
    near(x.E+x.K,x.E0);near(x.px+x.E*Math.cos(theta),x.E0);near(x.py+x.E*Math.sin(theta),0);
    near(x.total*x.total,x.rest*x.rest+x.pe*x.pe);
    assert.ok(Math.hypot(x.bx,x.by)<1);near(Math.hypot(x.photonX,x.photonY),1);
    near(x.electronX,x.bx);near(x.electronY,x.by);
  }
  const z=comptonState(p,0,1);near(z.pe,0);near(z.K,0);near(z.electronX,0);
  const t=comptonState(p,90,.25);near(t.photonX,-.5);near(t.electronX,0);assert.equal(t.before,true);
  const q=comptonState({...p,lambda:2*p.lambda},90,1);near(q.w-2*p.lambda,p.Lambda);near(q.K/q.E0,.2);near(q.K/s.K,.3);
  assert.throws(()=>comptonState(p,181,0));assert.throws(()=>comptonState(p,90,1.1));
  assert.match(comptonGraphic(s),/data-compton-electron/);assert.match(comptonAnimation({params:p,caption:'図',learningGoal:'角度'}),/data-angle/);
});
