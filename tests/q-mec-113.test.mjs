import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {twoBallParams,twoBallState,twoBallGraphic,twoBallOutput,twoBallAnimation} from '../src/physics/two-ball-rebound.mjs';
const item=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-113.json',import.meta.url),'utf8')),p=twoBallParams(item.animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('inverse estimates agree with forward collision and reduced mass energy',()=>{
 near(p.ef,.75);near(p.eb,.25);near(p.V,3);near(p.a,1);near(p.b,3);near(p.loss,2.4);
 const U=(p.M*p.V-p.m*p.w)/(p.M+p.m),s=p.eb*(p.V+p.w);
 near(U-p.m/(p.M+p.m)*s,p.a);near(U+p.M/(p.M+p.m)*s,p.b);
 near(.5*p.M*p.m/(p.M+p.m)*(1-p.eb**2)*(p.V+p.w)**2,p.loss);
 near(p.M*p.V-p.m*p.w,p.M*p.a+p.m*p.b);
});
test('pre-impact order and nonpenetration after impact through B apex',()=>{
 for(let i=0;i<=800;i++){const q=twoBallState(p,p.end*i/800);assert.ok(q.yA>=-1e-9);assert.ok(q.yB>=q.yA-1e-9);}
 const floor=twoBallState(p,p.pre);near(floor.vA,3);near(floor.vB,-5);
 const impact=twoBallState(p,p.pre+p.hold);near(impact.vA,1);near(impact.vB,3);
 const a=twoBallState(p,p.pre+p.hold+p.a/p.g);near(a.yA,p.hA);near(a.vA,0);
 const b=twoBallState(p,p.end);near(b.yB,p.hB);near(b.vB,0);
 assert.ok(twoBallGraphic(p,p.end).includes('data-two-ball="B"'));
 assert.ok(twoBallOutput(p,p.end).includes('0.450 m'));
 assert.ok(twoBallAnimation(item.animation).includes('data-two-apex'));
});
