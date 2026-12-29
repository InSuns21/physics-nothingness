import {loadProblems} from '../src/content.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pistonParams,pistonState,pistonGraphic} from '../src/physics/two-gas-piston.mjs';
const p=pistonParams(loadProblems().find(v=>v.id==='THM-002').animation.params);
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('two-gas piston endpoints and stop force',()=>{
  const s0=pistonState(p,0),s=pistonState(p,.5),f=pistonState(p,1);
  near(s0.pL,100000);near(s0.pR,100000);near(s0.Q,0);near(s.VL,.008);near(s.VR,.004);near(s.pL,200000);near(s.pR,150000);near(s.TL,800);near(s.N,0);
  near(s.HR,600*Math.log(1.5));near(s.Us,50);near(s.W,600*Math.log(1.5)+50);near(s.dU,1500);near(s.Q,1550+600*Math.log(1.5));
  near(f.pL,225000);near(f.N,500);near(f.Q-s.Q,300);near(f.W,s.W);near(f.HR,s.HR);near(f.Us,s.Us);
  near(f.Q,1850+600*Math.log(1.5));
  assert.throws(()=>pistonParams({...p,a:.3}),RangeError);assert.throws(()=>pistonParams({...p,Tfinal:600}),RangeError);assert.throws(()=>pistonState(p,1.01),RangeError);
});
test('independent midpoint quadrature, force and energy balance',()=>{
  let w=0,hr=0;const n=20000,dx=p.a/n;
  for(let i=0;i<n;i++){const x=(i+.5)*dx,pR=p.p0*p.V0/(p.V0-p.A*x);hr+=pR*p.A*dx;w+=(pR*p.A+p.k*x)*dx;}
  near(w,pistonState(p,.5).W,1e-6);near(hr,pistonState(p,.5).HR,1e-6);
  let last=0;for(let i=0;i<=100;i++){let s=pistonState(p,i/100);near(s.VL+s.VR,2*p.V0);near(s.pR*s.VR,p.p0*p.V0);near(s.pL*s.VL,p.nR*s.TL);near(p.A*(s.pL-s.pR),p.k*s.x+s.N);near(s.Q-s.HR,s.dU+s.Us);assert.ok(s.Q>=last-1e-7);last=s.Q;assert.ok(!pistonGraphic(p,i/100).includes('NaN'));}
});

test('THM-002 supplied heat and standard energy balance agree at answer precision',()=>{
  const contact=pistonState(p,.5),final=pistonState(p,1);
  assert.equal(Number(contact.HR.toFixed(1)),243.3);
  assert.equal(Math.round(243.3+contact.Us),Math.round(contact.W));
  assert.equal((243.3+contact.Us+contact.dU).toPrecision(3),contact.Q.toPrecision(3));
  assert.equal((243.3+final.Us+final.dU).toPrecision(3),final.Q.toPrecision(3));
});
