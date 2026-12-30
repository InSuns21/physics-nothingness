import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {staircaseParams,staircaseLanding,staircaseState,staircaseGraphic,staircaseOutput,staircaseAnimation} from '../src/physics/staircase-projectile.mjs';
const item=JSON.parse(readFileSync(new URL('../content/problems/mec/MEC-111.json',import.meta.url),'utf8')),p=staircaseParams(item.animation.params);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('first contact from independent scanning of tread heights',()=>{
 for(let i=1;i<=500;i++){const u=i/100;let n=1;while(u*Math.sqrt(2*n*p.h/p.g)>n*p.w+1e-10)n++;
 const q=staircaseLanding(p,u);assert.equal(q.n,n);assert.ok(q.x>(n-1)*p.w&&q.x<=n*p.w+1e-10);
 const k=2*u*u*p.h/(p.g*p.w*p.w),continuous=k*p.w;assert.ok(q.x>=continuous-1e-10&&q.x-continuous<p.w/2);}
});
test('numerical answer, edges and no penetration',()=>{
 const q=staircaseLanding(p,3);assert.equal(q.n,2);near(q.t,.2*Math.sqrt(2));near(q.x,.6*Math.sqrt(2));
 for(let n=1;n<=4;n++){const u=2.5*Math.sqrt(n);assert.equal(staircaseLanding(p,u).n,n);assert.ok(staircaseLanding(p,u).edge);assert.equal(staircaseLanding(p,u+.0001).n,n+1);}
 const edge=staircaseLanding(p,5);near(edge.x,2);near(edge.t,.4);
 for(const u of p.speeds)for(let i=0;i<1000;i++){const a=staircaseState(p,u,i/1000);const n=Math.floor(a.x/p.w)+1;assert.ok(a.y<n*p.h+1e-9);}
 assert.ok(staircaseGraphic(p,3,1).includes('data-stair-contact'));
 assert.ok(staircaseOutput(p,5,1).includes('第4段の右端に接触'));
 assert.ok(staircaseAnimation(item.animation).includes('data-stair-speed'));
});
