import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProblems} from '../src/content.mjs';
import {gravityGradient,gradientInverse,gradientParams,gradientState,gradientGraphic,gradientMotionGraphic,gradientGraph,gradientAnimation,tideParams,tideState,tideGraphic,tideGraph,tideAnimation} from '../src/physics/mec-013.mjs';
const p=gradientParams({GM:1.6e15,r:2e7,d:2e7,a0:1,duration:10});
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(b)),a+' != '+b);
test('gravity gradient: solve inverse and independently reconstruct observations',()=>{
  const inv=gradientInverse(p.d,5,2,1);
  close(inv.r,2e7);close(inv.GM,1.6e15);close(inv.GM/6.67e-11,2.39880059970015e25);
  close(gravityGradient(p.GM,p.r,2*p.d,1).difference,32/9);
  close(gravityGradient(p.GM,2*p.r,p.d,1).difference,5/9);
  const first=gradientInverse(p.d,6,3,2),other=gradientInverse(p.d,6,3,.6);
  close(first.r,p.r);close(other.r,4e7);close(other.GM,8.64e15);
  for(const [a0,x] of [[2,first],[.6,other]]){const g=gravityGradient(x.GM,x.r,p.d,a0);close(g.aA,6);close(g.aB,3);}
  assert.throws(()=>gradientInverse(p.d,6,3,3));
});
test('gravity gradient: common acceleration cancels for 101 states; displacement is short-time',()=>{
  for(let i=0;i<=100;i++){
    const t=i/10,a=gradientState(p,t,1),b=gradientState(p,t,0);
    close(a.delta,b.delta);close(a.delta,a.sA-a.sB);close(b.delta,b.sA-b.sB);close(a.delta,1.5*t*t);
    close(a.sA-b.sA,.5*t*t);close(a.sB-b.sB,.5*t*t);
  }
  const end=gradientState(p,10,1);close(end.sA,250);close(end.sB,100);close(end.delta,150);
  assert.ok(end.sA/p.r<1e-4);assert.throws(()=>gradientParams({...p,duration:100}));assert.throws(()=>gradientState(p,11));
  const svg=gradientGraphic(p,10,0);assert.match(svg,/data-gradient-ball="A"/);assert.match(svg,/data-gradient-point/);assert.doesNotMatch(svg,/NaN|Infinity/);
});

test('gravity gradient: motion and graph are separate, controls and state precede graph',()=>{
  const motion=gradientMotionGraphic(p,10,0),graph=gradientGraph(p,10,0);
  assert.match(motion,/data-gradient-ball="A"/);assert.doesNotMatch(motion,/data-gradient-point/);
  assert.match(graph,/data-gradient-point/);assert.doesNotMatch(graph,/data-gradient-ball/);
  assert.equal(gradientGraphic(p,10,0),motion+graph);
  const html=gradientAnimation({params:p,learningGoal:'比較',caption:'図'});
  const indices=['data-gradient-graphic>','data-time ','data-state ','data-gradient-graph>'].map(s=>html.indexOf(s));
  assert.ok(indices.every((x,i)=>x>=0&&(i===0||x>indices[i-1])));
  assert.equal((html.match(/<svg /g)||[]).length,2);
});

const tp=tideParams(loadProblems().find(x=>x.id==='MEC-013').animation.params);
test('tide: exact Earth-centered acceleration matches independent axial and perpendicular formulae',()=>{
 for(const body of ['moon','sun']){
   const D=body==='moon'?tp.a:tp.b,GM=tp.G*(body==='moon'?tp.ML:tp.MS),K=GM*tp.R/D**3;
   const near=tideState(tp,0,body),far=tideState(tp,180,body),side=tideState(tp,90,body);
   const eq=(a,b)=>assert.ok(Math.abs(a-b)<=1e-9*K,a+' != '+b);
   eq(near.radial,GM*((D-tp.R)**-2-D**-2));eq(far.radial,GM*(D**-2-(D+tp.R)**-2));
   eq(side.radial,-GM*tp.R/(D*D+tp.R*tp.R)**1.5);eq(near.approx,2*K);eq(far.approx,2*K);eq(side.approx,-K);
   assert.ok(near.radial>far.radial&&far.radial>0&&side.radial<0);
   for(let deg=0;deg<=360;deg+=3){
     const s=tideState(tp,deg,body),r=deg*Math.PI/180,x=tp.R*Math.cos(r),y=tp.R*Math.sin(r),dist=Math.hypot(D-x,y);
     const bx=GM*(D-x)/dist**3-GM/D**2,by=-GM*y/dist**3;
     eq(s.bx,bx);eq(s.by,by);eq(s.radial,bx*Math.cos(r)+by*Math.sin(r));
     eq(s.tangent,-bx*Math.sin(r)+by*Math.cos(r));
     assert.ok(Math.abs(s.radial-s.approx)/K<4*tp.R/D);
   }
 }
 assert.ok(tp.KS/tp.KL>.45&&tp.KS/tp.KL<.46);
 assert.ok((tp.MS/tp.ML)*(tp.a/tp.b)**2>175);
 assert.throws(()=>tideState(tp,-1,'moon'));assert.throws(()=>tideState(tp,0,'other'));
 assert.throws(()=>tideParams({...tp,a:tp.R}));
});
test('tide: SVG and angular controls have synchronized geometry and no nonfinite values',()=>{
 const g=tideGraphic(tp,90,'moon'),plot=tideGraph(tp,90,'moon');
 assert.match(g,/data-tide-point cx="160" cy="44"/);assert.match(plot,/data-tide-graph-point cx="130.5"/);
 assert.doesNotMatch(g+plot,/NaN|Infinity/);
 const html=tideAnimation({params:tp,learningGoal:'比較',caption:'図'});
 const indices=['data-gradient-graphic>','data-time ','data-state ','data-gradient-graph>'].map(s=>html.indexOf(s));
 assert.ok(indices.every((x,i)=>x>=0&&(i===0||x>indices[i-1])));
});
