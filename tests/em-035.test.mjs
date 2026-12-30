import test from 'node:test';
import assert from 'node:assert/strict';
import {coupledParams,coupledState,coupledAnimation} from '../src/physics/em-035.mjs';
import {readFileSync} from 'node:fs';
const a=JSON.parse(readFileSync(new URL('../content/problems/em/EM-035.json',import.meta.url),'utf8')).animation,p=coupledParams(a.params);
function near(x,y,tol=1e-12){assert.ok(Math.abs(x-y)<tol, x+' != '+y);}
test('EM-035 mode periods, inverse and stability',()=>{
  near(p.Tp/p.Tm,2);near((p.Tp*p.Tp+p.Tm*p.Tm)/(8*Math.PI*Math.PI*p.C),p.L);near((p.Tp*p.Tp-p.Tm*p.Tm)/(8*Math.PI*Math.PI*p.C),p.M);
  assert.throws(()=>coupledParams({...a.params,M:p.L}),RangeError);assert.throws(()=>coupledState(p,-.01),RangeError);
});
test('EM-035 full transfer and representative graph points',()=>{
  const qs=[[1,0],[-.5,.5],[0,-1],[-.5,.5],[1,0]];
  for(let k=0;k<=4;k++){let s=coupledState(p,k/4);near(s.q1/p.q0,qs[k][0]);near(s.q2/p.q0,qs[k][1]);}
  const half=coupledState(p,.5);near(half.i1,0);near(half.i2,0);near(half.U1,0);near(half.UB,0);near(half.U2,32e-6);
});
test('EM-035 all modes conserve total energy, independently recompute cross term and circuit equations',()=>{
  for(const mode of ['single','same','opposite']){
    const u0=coupledState(p,0,mode).U;
    for(let k=0;k<=100;k++){
      const s=coupledState(p,k/100,mode);
      near(s.U,u0);near(s.UB,p.L*(s.i1*s.i1+s.i2*s.i2)/2+p.M*s.i1*s.i2);
      if(mode==='same'){near(s.q1,s.q2);near(s.i1,s.i2);}
      if(mode==='opposite'){near(s.q1,-s.q2);near(s.i1,-s.i2);}
      if(k>0&&k<100){
        const h=1e-6,l=coupledState(p,k/100-h,mode),r=coupledState(p,k/100+h,mode);
        const di1=(r.i1-l.i1)/(2*h*p.Tp),di2=(r.i2-l.i2)/(2*h*p.Tp);
        near(p.L*di1+p.M*di2,-s.q1/p.C,1e-7);near(p.L*di2+p.M*di1,-s.q2/p.C,1e-7);
      }
    }
  }
  assert.match(coupledAnimation(a),/data-animation-kind="em-035"/);
});
