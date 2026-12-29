import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fromMeasurements,withPeriod,stateAt,crossingTimes,sample} from '../src/physics/shm.mjs';
import {G,graphPoint,spring,curve,markers,cartGeometry,cartSpring} from '../src/physics/shm-geometry.mjs';
const p=fromMeasurements({mass:.36,gate:.1,gateTime:.2,zeroTime:.3,secondPeriod:1.8});
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('inverse measurements and second experiment',()=>{
  near(p.T,1.2);near(p.A,.2);near(p.omega,5*Math.PI/3);near(p.k,Math.PI**2);near(p.E,.02*Math.PI**2);
  near(Math.abs(stateAt(p,.3).v),Math.PI/3);
  const p2=withPeriod(p,1.8);near(p2.mass,.81);near(p2.mass-p.mass,.45);near(p2.omega,10*Math.PI/9);
  near(Math.abs(stateAt(p2,.45).v),2*Math.PI/9);near(p2.E,p.E);
});
test('crossings, differential equation and energy conservation',()=>{
  const times=crossingTimes(p);
  near(times.gate[0],.2);near(times.gate[1],1);near(times.zero[0],.3);near(times.zero[1],.9);
  for(const trial of [p,withPeriod(p,1.8)]){
    for(const s of sample(trial,240)){
      near(s.E,p.E);near(trial.mass*s.a,-trial.k*s.x);
      const h=1e-6;near((stateAt(trial,s.t+h).x-stateAt(trial,s.t-h).x)/(2*h),s.v,1e-7);
    }
    for(const t of crossingTimes(trial).gate)near(stateAt(trial,t).x,trial.gate);
    for(const t of crossingTimes(trial).zero)near(stateAt(trial,t).x,0);
  }
});
test('geometry shares the analytic model',()=>{
  const [x,y]=graphPoint(p,0,p.A);near(x,G.left);near(y,G.top);
  const [xe,ye]=graphPoint(p,p.T,p.A);near(xe,G.right);near(ye,G.top);
  const marks=markers(p);near(marks[0][0],G.left+(G.right-G.left)/6);near(marks[0][1],G.mid-(G.mid-G.top)/2);
  assert.equal(marks.length,4);assert.ok(curve(p).startsWith('M66.000 185.000'));assert.ok(spring(35,375).endsWith('L375 84'));
  assert.throws(()=>withPeriod(p,0),RangeError);
});

test('cart support and spring attachment are exact throughout both trials',()=>{
  for(const trial of [p,withPeriod(p,1.8)])for(const s of sample(trial,720)){
    const center=G.origin+G.scale*s.x,c=cartGeometry(center);
    near(c.wheelY+c.wheelR,c.railY);near(c.wheelY-c.wheelR,c.bodyBottom);
    near(c.left,center-G.cartHalf);near(c.right,center+G.cartHalf);
    assert.ok(c.left>G.wall);assert.ok(c.springY>c.bodyTop&&c.springY<c.bodyBottom);
    for(const x of c.wheelXs)assert.ok(x-c.wheelR>=c.left&&x+c.wheelR<=c.right);
    const nums=cartSpring(center).split(/[ML ]+/).filter(Boolean).map(Number);near(nums[0],G.wall);near(nums[1],c.springY);near(nums.at(-2),c.left);near(nums.at(-1),c.springY);
  }
});
