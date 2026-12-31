import test from 'node:test';
import assert from 'node:assert/strict';
import {triangleParams,triangleState} from '../src/physics/three-star-triangle.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' != '+b);
test('equilateral configuration obeys barycenter and Newtonian acceleration at every sampled phase',()=>{
 for(const ratio of [1,4,60,1000]){
  const p=triangleParams({ratio,duration:8}),m=[ratio,1,1];
  for(const phase of [0,.125,.25,.63,1]){
   const q=triangleState(p,phase),sum=ratio+2;
   for(const k of ['x','y'])close(q.reduce((n,v,i)=>n+m[i]*v[k],0),0);
   for(let i=0;i<3;i++){
    let ax=0,ay=0;
    for(let j=0;j<3;j++)if(j!==i){
     const dx=q[j].x-q[i].x,dy=q[j].y-q[i].y,d=Math.hypot(dx,dy);
     close(d,1);ax+=m[j]*dx/d**3;ay+=m[j]*dy/d**3;
    }
    close(ax/sum,-q[i].x);close(ay/sum,-q[i].y);
   }
   close(Math.hypot(q[0].x,q[0].y),p.b);close(Math.hypot(q[1].x,q[1].y),p.r);
  }
 }
});
test('numerical inversion and planar shape stability',()=>{
 const S=1e33/(6.67e-11*1e12),m=S/62,M=60*m;
 assert.equal(S.toPrecision(3),'1.50e+31');assert.equal(m.toPrecision(3),'2.42e+29');assert.equal(M.toPrecision(3),'1.45e+31');
 const discriminant=x=>1-27*(2*x+1)/(x+2)**2;
 assert.ok(discriminant(60)>0);assert.ok(discriminant(4)<0);close(discriminant(25+18*Math.SQRT2),0);
});
