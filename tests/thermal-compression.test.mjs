import {loadProblems} from '../src/content.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {thermalParams,thermalState,thermalGeometry,thermalSvg} from '../src/physics/thermal-compression.mjs';
const problem=loadProblems().find(p=>p.id==='THM-001');
const p=problem.animation.params;
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
test('THM-001 inverse model, exact endpoints and work',()=>{
  const b=(200*4-100*6)/(200-100),A=100*(6-b);
  near(p.b,b);near(p.A,A);near(thermalState(p,0).pressure,100);
  const mid=thermalState(p,2/3),end=thermalState(p,1);
  near(mid.V,4);near(mid.pressure,200);near(end.pressure,400);
  near(mid.work,400*Math.log(2));near(end.work-mid.work,mid.work);
  near(end.work,800*Math.log(2));near(end.idealWork,600*Math.log(2));
  near(end.work-end.idealWork,200*Math.log(2));
  assert.equal(Math.round(end.work),555);
  assert.equal(Math.round(800*0.69315),555);
});
test('compression work derivative and independent quadrature',()=>{
  const n=10000,h=(p.start-p.end)/n;let integral=0;
  for(let i=0;i<n;i++){const v=p.end+(i+0.5)*h;integral+=p.A/(v-p.b)*h;}
  near(integral,thermalState(p,1).work,1e-5);
  for(let i=1;i<100;i++){const t=i/100,s=thermalState(p,t),dt=1e-6;near((thermalState(p,t+dt).work-thermalState(p,t-dt).work)/(2*dt),(p.start-p.end)*s.pressure,1e-5);assert.ok(s.pressure>s.idealPressure);}
  near(thermalState({...p,b:0},1).work,thermalState({...p,b:0},1).idealWork);
  assert.throws(()=>thermalParams({...p,end:2}),RangeError);assert.throws(()=>thermalState(p,1.1),RangeError);
});
test('thermal SVG geometry maintains chamber contact and state point',()=>{
  let last=Infinity;
  for(let i=0;i<=100;i++){const g=thermalGeometry(p,i/100);near(g.left+g.gasWidth,g.pistonX);near(g.rodStart,g.pistonX+12);assert.ok(g.pistonX<=last&&g.pistonX>=38&&g.rodStart<350);last=g.pistonX;near(g.x,g.gx(thermalState(p,i/100).V));near(g.y,g.gy(thermalState(p,i/100).pressure));assert.ok(!g.area.includes('NaN'));}
  assert.ok(thermalSvg(p).includes('data-thermal-point'));
});

test('THM-001 given work and scaled areas agree at answer precision',()=>{
  const half=thermalState(p,2/3).work,end=thermalState(p,1);
  assert.equal(Number(half.toFixed(1)),277.3);
  assert.equal(Math.round(2*277.3),Math.round(end.work));
  assert.equal(Math.round(1.5*277.3),Math.round(end.idealWork));
  assert.equal(Math.round(.5*277.3),Math.round(end.work-end.idealWork));
});
