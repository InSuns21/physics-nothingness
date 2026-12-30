import {test} from 'node:test';
import assert from 'node:assert/strict';
import {photonArrivalState,photonArrivalGraphic,photonArrivalAnimation} from '../src/physics/photon-arrival.mjs';
const p={L:0.9,c:0.3,x:0.12};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('two photons, signs, timing calibration and uncertainty',()=>{
  const s=photonArrivalState(p,0.12,1.1);
  near(s.left,1.9);near(s.right,1.1);near(s.delta,0.8);near(s.leftPos,-0.21);near(s.rightPos,0.45);
  assert.equal(s.leftArrived,false);assert.equal(s.rightArrived,true);
  near(8.9-s.left,7);near(8.1-s.right,7);
  near(p.c*(1-0.2)/2,0.12);near(p.c*0.2/2,0.03);
  const end=photonArrivalState(p,-0.12,2);near(end.delta,-0.8);assert.ok(end.leftArrived&&end.rightArrived);
  near(photonArrivalState(p,0,0).delta,0);near(photonArrivalState(p,0.45,0).delta,3);
  assert.throws(()=>photonArrivalState(p,0.46,0));assert.throws(()=>photonArrivalState(p,0,-1));
  assert.match(photonArrivalGraphic(p,s),/到着/);assert.match(photonArrivalAnimation({params:p,learningGoal:'位置',caption:'図'}),/data-position/);
});
