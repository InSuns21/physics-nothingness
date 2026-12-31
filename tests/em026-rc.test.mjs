import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const p=JSON.parse(readFileSync(new URL('../content/problems/em/EM-026.json',import.meta.url),'utf8'));
const near=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<eps,a+' != '+b);
test('EM-026 additional RC trial: instantaneous KVL, charge derivative and energy over a cycle',()=>{
 const A=.02,B=1,w=1000,C=1e-4,R=10,E=w*A*B,X=1/(w*C);
 const Im=E/Math.hypot(R,X),phi=Math.atan2(X,R);
 const i=t=>Im*Math.sin(w*t+phi),q=t=>-Im/w*Math.cos(w*t+phi),e=t=>E*Math.sin(w*t);
 near(Im,Math.sqrt(2));near(phi,Math.PI/4);near(Im*X,10*Math.sqrt(2));
 const period=2*Math.PI/w,dt=period/10000;let heat=0,work=0;
 for(let j=0;j<10000;j++){const t=(j+.5)*dt;near(e(t),R*i(t)+q(t)/C);near((q(t+dt/20)-q(t-dt/20))/(dt/10),i(t),1e-8);heat+=R*i(t)**2*dt;work+=e(t)*i(t)*dt;}
 near(heat/period,10);near(work,heat);near(q(period),q(0));
 for(const r of [1,5,10,20,100])assert.ok(E**2*r/(2*(r*r+X*X))<=10+1e-10);
});
test('EM-026 existing four questions preserved, independent RC branch and figures included',()=>{
 assert.equal(p.questions.length,7);assert.equal(p.solution.length,7);assert.equal(p.animation.kind,'field-cycle-impulse');
 assert.match(p.questions[4].html,/追加試行の固定長方形枠/);
 assert.match(p.solution[5].html,/電圧の位相ベクトル/);assert.match(p.solution[6].html,/それぞれの振幅で規格化/);
 assert.ok(p.formulaIds.includes('EM-REACTANCE-01'));
});
