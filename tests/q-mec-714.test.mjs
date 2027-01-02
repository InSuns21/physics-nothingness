import test from 'node:test';
import assert from 'node:assert/strict';
import {billiardParams,billiardState,billiardWest} from '../src/physics/slope-billiards.mjs';
const input={h:.4,g:10,k:23*.4/64,pRatio:2,d:.6},p=billiardParams(input);
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,a+' != '+b);
test('MEC-714 first collision and turning heights',()=>{const {h,g,k}=input,z=h/4,w=Math.sqrt(3.5*g*h),e=1-Math.sqrt(8*g*(k-z))/w,A=-(1+3*e)*w/2,B=-(1-e)*w/2;near(e,.5);near(A+3*B,-2*w);near(B-A,2*e*w);near(z+B*B/(2*g),k);near(A*A-2*g*(h-z),127*g*h/32);});
test('MEC-714 second collision momentum and energy, approach and return',()=>{near(-3*p.b+2*p.a,p.p);near(2*p.c,5*p.q);near(3*p.b*p.b+2*(p.a*p.a+p.c*p.c),5*(p.p*p.p+p.q*p.q));assert.ok(p.a*p.a>2*p.g*p.h&&p.P>0);near(p.q*p.q,3*p.b*p.b/5);assert.throws(()=>billiardParams({...input,pRatio:1.6}));});
test('MEC-714 wall, slope, time shift, final gap and quadrature convergence',()=>{near(billiardState(p,0).xB,p.hit);near(billiardState(p,p.d/p.p).xB,p.wall);near(billiardState(p,p.delay).xB,p.hit);near(billiardWest(p,p.flat),0);near(billiardWest(p,p.flat+p.slope),-p.W);for(const t of [p.arrival,p.T]){const s=billiardState(p,t);near(s.xB-s.xC,p.gap);near(s.xB,billiardWest(p,t-p.delay));}near(p.gap,1.2*Math.sqrt(3.5/11.5));near(p.slope,billiardParams(input,4096).slope,1e-6);});
