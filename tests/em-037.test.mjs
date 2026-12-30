import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {differentialParams,differentialState,differentialAnimation} from '../src/physics/em-037.mjs';
const a=JSON.parse(readFileSync(new URL('../content/problems/em/EM-037.json',import.meta.url),'utf8')).animation,p=differentialParams(a.params);
function near(x,y,tol=1e-10){assert.ok(Math.abs(x-y)<tol,x+' != '+y);}
test('EM-037 numerical values, endpoints and sign',()=>{
 let s=differentialState(p,0);near(s.EL,-.002);near(s.ER,-.004);near(s.D,.002);
 s=differentialState(p,-.2);near(s.EL,0);near(s.ER,-.002);
 s=differentialState(p,.2);near(s.EL,-.004);near(s.ER,-.006);
 near(differentialState(p,0,'quadratic',-1).D,-.002);
 near(-.003/(2*p.ell*p.w*p.d*p.v),-.75);
 assert.throws(()=>differentialParams({...a.params,d:.01}),RangeError);
 assert.throws(()=>differentialState(p,.3),RangeError);
});
test('EM-037 finite difference of independent flux primitive, all positions and directions',()=>{
 for(const mode of ['quadratic','linear','uniform'])for(const dir of [-1,0,1])for(let j=0;j<=40;j++){
  const X=-.2+.4*j/40,s=differentialState(p,X,mode,dir),P=x=>p.B0*x+s.a*x*x/2+s.b*x*x*x/3;
  const phi=x=>p.ell*(P(x+p.w/2)-P(x-p.w/2));
  const h=1e-5;
  near(s.EL,-(phi(s.left+s.v*h)-phi(s.left-s.v*h))/(2*h));
  near(s.ER,-(phi(s.right+s.v*h)-phi(s.right-s.v*h))/(2*h));
  near(s.EL-s.ER,s.D);
  if(mode!=='quadratic'||dir===0)near(s.D,0);
  if(mode==='uniform'||dir===0){near(s.EL,0);near(s.ER,0);}
 }
 assert.match(differentialAnimation(a),/data-animation-kind="em-037"/);
});
