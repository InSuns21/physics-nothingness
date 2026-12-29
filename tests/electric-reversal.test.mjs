import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reversalParams,reversalTrial,reversalState,reversalGraphic} from '../src/physics/electric-reversal.mjs';
const problem=JSON.parse(readFileSync(new URL('../content/problems.json',import.meta.url))).find(p=>p.id==='EM-003');
const p=reversalParams(problem.animation.params),near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('reversal: inverse measurement, turning position, return and work',()=>{
  near(2*.04/20e-6,p.initialSpeed);near(p.initialSpeed/(200*20e-6),p.ratio);near(p.initialSpeed/(200*10e-6+100*20e-6),p.ratio);
  for(const [mode,turn,x,end,v] of [['A',20,.04,40,-4000],['B',30,.05,30+Math.sqrt(2*.05/1e8)*1e6,-Math.sqrt(1e7)]]){
    const tr=reversalTrial(p,mode);near(tr.turn*1e6,turn);near(tr.turnX,x);near(tr.end*1e6,end);near(reversalState(p,mode,turn).v,0);near(reversalState(p,mode,end).x,0);near(reversalState(p,mode,end).v,v);
    near((v*v-p.initialSpeed**2)/2,mode==='A'?0:-p.ratio*(p.field1-p.field2)*tr.xs,1e-6);
  }
});
test('reversal: continuity at switch, derivative and domain',()=>{
  const a=reversalState(p,'B',10-1e-6),b=reversalState(p,'B',10);near(a.x,b.x,1e-8);near(a.v,b.v,1e-3);assert.equal(a.field,200);assert.equal(b.field,100);
  for(const mode of ['A','B']){const T=reversalTrial(p,mode).end*1e6;for(let i=1;i<100;i++){const t=i*T/100,s=reversalState(p,mode,t),h=.00001;near((reversalState(p,mode,t+h).x-reversalState(p,mode,t-h).x)/(2*h*1e-6),s.v,.01);assert.ok(s.x>=0&&s.x<p.length);}}
  assert.throws(()=>reversalParams({...p,length:.01}));assert.throws(()=>reversalState(p,'A',41));assert.match(reversalGraphic(p,'B',30),/data-reversal-velocity/);
});
