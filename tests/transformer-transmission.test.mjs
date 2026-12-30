import {test} from 'node:test';
import assert from 'node:assert/strict';
import {transmissionParams,transmissionState,transmissionGraphic} from '../src/physics/transformer-transmission.mjs';
const p=transmissionParams({R:12,r:4,E:24,Istar:2,maxK:4,duration:7});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('fixed supply and fixed load are different comparisons',()=>{
 const a=transmissionState(p,1),b=transmissionState(p,2),c=transmissionState(p,1,'load'),d=transmissionState(p,2,'load'),e=transmissionState(p,3,'load');
 near(a.load,27);near(b.load,6912/169);near(c.E,32);near(d.E,26);near(c.loss,16);near(d.loss,4);near(c.load,48);near(d.load,48);near(c.eta,.75);near(d.eta,12/13);near(e.eta,27/28);near(e.E,224/9);assert.ok(d.eta<.95&&e.eta>.95);
 // Infer both resistances from measured supply voltages at known current.
 const r=(c.E-d.E)/2/(1-1/4),R=c.E/2-r;near(r,4);near(R,12);
});
test('voltage drops, power balance and equal-load sweep',()=>{
 for(const mode of ['voltage','load'])for(let i=0;i<=300;i++){const k=1+i/100,s=transmissionState(p,k,mode);near(s.send-s.receive,p.r*s.J);near(s.J*k,s.I);near(s.input,s.load+s.loss);near(s.eta,1/(1+p.r/(k*k*p.R)));if(mode==='load'){near(s.load,48);near(s.loss,16/k**2);}}
 const z=transmissionState({...p,r:0},4,'load');near(z.loss,0);near(z.eta,1);assert.throws(()=>transmissionState(p,0));assert.throws(()=>transmissionState(p,2,'wrong'));assert.match(transmissionGraphic(p,transmissionState(p,2,'load')),/負荷 48.00/);
});
