import test from 'node:test';
import assert from 'node:assert/strict';
import {em047Params,em047State,em047Graphic,em047Graph} from '../src/physics/em-047.mjs';
const p=em047Params({a:.2,B:.5,v:.4,R1:.1,R2:.2});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+' != '+b);
test('EM-047 induction reverses but drag does not',()=>{
 const [a,b,c,d,e]=[.1,.3,.5,.7,.8].map(x=>em047State(p,x));
 near(a.I,-.4);near(b.I,.4);near(c.I,-.2);near(d.I,.2);near(a.F,.04);near(b.F,.04);near(c.F,.02);near(d.F,.02);near(a.flux,b.flux);near(e.heat,.024);
 for(const s of [a,b,c,d])near(s.F*p.v,s.I*s.I*(s.i===1?p.R1:p.R2));
 near(.2*10*.5*(1-.8),.2);
});
test('EM-047 integral, resistance inversion and drawing',()=>{
 let q=0;for(let k=0;k<800;k++){const s=em047State(p,(k+.5)*p.maxX/800);q+=s.F*p.maxX/800;assert.ok(s.overlap>=0&&s.overlap<=p.a);}
 near(q,.024);const avg=(p.F1+p.F2)/2,D=p.F1-p.F2;near(p.B*p.B*p.a*p.a*p.v/(avg+D/2),p.R1);
 for(const x of [0,.1,.2,.3,.4,.5,.6,.7,.8]){const s=em047State(p,x);assert.doesNotMatch(em047Graphic(p,s)+em047Graph(p,s),/NaN|Infinity/);}
});
