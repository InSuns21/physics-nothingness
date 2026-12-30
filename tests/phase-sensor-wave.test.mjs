import {test} from 'node:test';
import assert from 'node:assert/strict';
import {phaseParams,phaseState,phaseResidue,waveY,phaseGraphic} from '../src/physics/phase-sensor-wave.mjs';
const p={f:100,A:.0005,d1:.3,d2:.2,speeds:[20,60],maxTick:200,duration:6};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,String(a)+' != '+b);
test('two candidates share P but not Q',()=>{for(const v of p.speeds)near(phaseResidue(100,.3,v),1);near(phaseResidue(100,.2,20),0);near(phaseResidue(100,.2,60),2/3);const vs=Array.from({length:12},(_,n)=>30/(n+.5)).filter(v=>v>=20&&v<=100);assert.deepEqual(vs,[60,20]);});
test('travel delay and sensor waveform agree at all ticks',()=>{for(const v of p.speeds)for(let tick=0;tick<=200;tick++){const s=phaseState(p,tick,v);for(const [i,x] of [0,.3,.2].entries())near(s.ys[i],waveY(p,0,s.t-x/v,v)/p.A);near(s.lambda*v**-1,1/p.f);}near(waveY(p,.3,.0075,60),p.A);assert.match(phaseGraphic(p,phaseState(p,0,20)),/時間波形/);assert.throws(()=>phaseState(p,201,20));assert.throws(()=>phaseParams({...p,f:0}));});
