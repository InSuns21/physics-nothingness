import {test} from 'node:test';
import assert from 'node:assert/strict';
import {springParams,springTrack,springState,springGraphic,springAnimation} from '../src/physics/spring-particle-analysis.mjs';
const p=springParams({L:.2,V:4,a:.75,b:1/3,r:2.5});
const near=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('EM-265: geometry and continuity',()=>{
 const first=springTrack(p,1);near(first.maxX,5);assert.ok(first.right);near(first.yc,-1.25);near(first.xc,2.5);
 near(springState(p,1,1+p.theta/first.omega).alpha.y,1.25);
 const edge=springTrack(p,2);near(edge.maxX,3);assert.ok(!edge.right);
 const triple=springTrack(p,3);near(triple.maxX,7/3);near(triple.wallY,1/6);assert.ok(!triple.right);
 const reverse=springTrack(p,-1);near(reverse.maxX,2);near(reverse.wallY,11/2);assert.ok(!reverse.right);
 for(const k of [1,2,3,-1]){
 const d=springTrack(p,k);
 for(const t of [1,d.tExit,d.tWall]){const x=springState(p,k,t-1e-9).alpha,y=springState(p,k,t).alpha;near(x.x,y.x,1e-7);near(x.y,y.y,1e-7);}
 near(Math.hypot(d.vx,d.vy),p.v);const end=springState(p,k,12);near(end.alpha.x,d.wallX);near(end.alpha.y,d.wallY);near(end.beta.x,4);near(end.beta.y,-4/3);assert.ok(end.alpha.hit&&end.beta.hit);
 for(let i=0;i<=100;i++){const t=d.tExit*i/100,s=springState(p,k,t);if(t>=1){near(Math.hypot(s.alpha.x-d.xc,s.alpha.y-d.yc),Math.abs(d.rho));assert.ok(s.alpha.x>=1-1e-9&&s.alpha.x<=3+1e-9);}}
 assert.ok(!/NaN|Infinity/.test(springGraphic(p,k,12)));}
 assert.match(springAnimation({params:p,caption:'図',learningGoal:'軌道'}),/data-animation-kind="spring-particle-analysis"/);
});
test('EM-265: mass and energy balance',()=>{const E=8e-12,mb=2*E/(p.V**2*(1+p.b**2)),ma=mb*p.b/p.a,charge=-ma*p.V*p.v/(.5*p.r*p.L);near(mb/1e-13,9);near(ma/1e-13,4);near(charge/1e-12,-8);near((ma*p.a-mb*p.b)/1e-13,0);const initial=(ma+mb)*p.V**2/2,final=ma*(p.V*p.v)**2/2+E;near((final-initial)/1e-12,2.6);});
