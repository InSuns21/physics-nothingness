import {test} from 'node:test';
import assert from 'node:assert/strict';
import {wallParams,wallState,wallGraphic} from '../src/physics/orthogonal-wall.mjs';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-110.json',import.meta.url))).animation.params;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
test('MEC-110 wall impacts and reversed order, positions, energy',()=>{
 const a=wallState(p,1,8),b=wallState(p,2,8),c=wallState(p,3,8),d=wallState(p,.5,2),e=wallState(p,1,2),f=wallState(p,3,2);
 near(a.x,3);near(a.y,4);near(a.vx,-1.5);near(a.vy,4);near(b.x,1.5);near(b.y,8);near(c.x,0);near(c.y,5);near(c.loss,1.375);
 near(d.x,1.5);near(d.y,2);near(e.x,3);near(e.y,.5);near(f.x,0);near(f.y,-5.5);near(f.vx,c.vx);near(f.vy,c.vy);near(f.loss,c.loss);
 for(const y of p.bs){let previous=0;for(let i=0;i<=300;i++){const s=wallState(p,i/100,y);assert.ok(s.x<=p.a+1e-9&&s.y<=y+1e-9);assert.ok(s.loss>=previous-1e-9);previous=s.loss;near(s.loss+p.m*(s.vx*s.vx+s.vy*s.vy)/2,p.m*(p.u*p.u+p.v*p.v)/2);assert.ok(wallGraphic(p,s).includes('role="img"'));}}
 assert.throws(()=>wallParams({...p,bs:[4,2]}));assert.throws(()=>wallState(p,-.01));assert.throws(()=>wallParams({...p,ex:1.1}));
});
