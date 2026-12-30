import {test} from 'node:test';
import assert from 'node:assert/strict';
import {photonRecoil,recoilGraphic,recoilOutput,photonRecoilAnimation} from '../src/physics/photon-recoil.mjs';
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol, a+' != '+b);
test('photon momentum, recoil energy, mass difference and limiting cases',()=>{
  const a=photonRecoil(2000,2),b=photonRecoil(4000,2.0005);
  near(a.ratio,.001);near(a.K,.001);near(a.Q,2.001);near(a.error,100*.001/2.001);
  near(b.K,.00050025003125);near(b.Q,2.00100025003125);assert.equal(a.Q.toFixed(5),b.Q.toFixed(5));
  near(a.exactK,.00099999975,1e-12);
  for(const e of [0,.5,1,2,4]){const x=photonRecoil(2000,e),y=photonRecoil(4000,e);near(x.K,2*y.K);near(x.K,x.rest*x.ratio*x.ratio/2);near(x.Q-x.energy,x.K);near(x.exactK*(2*x.rest+x.exactK),e*e);assert.ok(x.exactK<=x.K);}
  near(photonRecoil(2000,4).K,4*a.K);near(photonRecoil(2000,0).error,0);
  for(const [m,e] of [[0,2],[2000,-1],[2000,21],[NaN,0]])assert.throws(()=>photonRecoil(m,e));
  assert.match(recoilGraphic(a),/data-recoil-point/);assert.match(recoilOutput(a),/K = 1.000 keV/);assert.match(photonRecoilAnimation({params:{rest:2000,energy:2,maxEnergy:4},caption:'図',learningGoal:'比較'}),/data-recoil-rest/);
});
