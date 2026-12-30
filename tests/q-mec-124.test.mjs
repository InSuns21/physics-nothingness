import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rubberParams,rubberState,rubberDevice,rubberGraph,rubberAnimation} from '../src/physics/rubber-hysteresis.mjs';
import {readFileSync} from 'node:fs';
const problem=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-124.json',import.meta.url)));
const p=rubberParams(problem.animation.params),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('MEC-124 same elongation, distinct force; continuous turn and closed work',()=>{
 const a=rubberState(p,.5),b=rubberState(p,1),c=rubberState(p,1.5),d=rubberState(p,2);
 near(a.x,.1);near(c.x,a.x);near(a.force,8);near(c.force,4);
 near(b.force,16);near(b.input,1.6);near(b.recovered,0);near(c.recovered,1);near(d.x,0);near(d.force,0);near(d.input,1.6);near(d.recovered,1.2);near(d.net,.4);near(d.recovered/d.input,.75);
 near(20*d.net,8);near(20*d.net/200,.04);
 // Independent trapezoidal quadrature of signed F dx, with exact breakpoints.
 let work=0,old=rubberState(p,0);
 for(let i=1;i<=2000;i++){const s=rubberState(p,i/1000);work+=(s.x-old.x)*(s.force+old.force)/2;assert.ok(s.force>=0&&s.input>=0&&s.recovered>=0);near(work,s.net);old=s;}
 near(work,.4);
 for(const q of [0,.5,1,1.5,2]){const s=rubberState(p,q);assert.ok(rubberDevice(s).includes('role="img"'));assert.ok(rubberGraph(s).includes('data-rubber-point'));}
 assert.ok(rubberAnimation(problem.animation).includes('data-animation-kind="rubber-hysteresis"'));
 assert.throws(()=>rubberParams({...p,k:0}));assert.throws(()=>rubberParams({...p,L:Infinity}));assert.throws(()=>rubberState(p,2.01));
});
