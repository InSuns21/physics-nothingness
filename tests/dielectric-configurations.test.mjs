import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dielectricParams,dielectricState,dielectricGraphic,dielectricOutput} from '../src/physics/dielectric-configurations.mjs';
const p=dielectricParams({C0:100,V0:12,er:3,duration:8});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('inverse measurement and both charge constraints',()=>{
  const f=(1-10/12)/(1-1/3);near(f,.25);
  const i=dielectricState(p,f),c=dielectricState(p,f,'connected');
  for(const s of [i,c]){near(s.A.C,120);near(s.B.C,150);}
  near(i.A.V,10);near(i.B.V,8);near(i.A.Q,1.2);near(i.B.Q,1.2);near(i.A.U,6);near(i.B.U,4.8);
  near(c.A.V,12);near(c.B.V,12);near(c.A.Q,1.44);near(c.B.Q,1.8);near(c.A.U,8.64);near(c.B.U,10.8);
});
test('boundary, field reconstruction and energy identities over full interval',()=>{
  for(const er of [1,1.5,3,10])for(const mode of ['isolated','connected'])for(let k=0;k<=100;k++){
    const f=k/100,s=dielectricState({...p,er},f,mode);
    assert.ok(s.B.C+1e-9>=s.A.C);
    near(s.A.V,(1000*s.A.Q/p.C0)*((1-f)+f/er));
    near(s.B.Q,p.C0*s.B.V*((1-f)+er*f)/1000);
    for(const x of [s.A,s.B]){near(x.U,x.C*x.V*x.V/2000);near(x.U,500*x.Q*x.Q/x.C);}
    if(f===0||f===1||er===1){near(s.A.C,s.B.C);near(s.A.V,s.B.V);}
    if(mode==='isolated'){near(s.A.Q,1.2);near(s.B.Q,1.2);}else{near(s.A.V,12);near(s.B.V,12);}
  }
});
test('graphics and invalid input',()=>{
  const s=dielectricState(p,.25);
  assert.match(dielectricGraphic(s),/data-dielectric-a[^>]*height="16.5"/);
  assert.match(dielectricGraphic(s),/data-dielectric-b[^>]*width="35.5"/);
  assert.match(dielectricOutput(s),/V = 8.00 V/);
  assert.throws(()=>dielectricParams({...p,er:0}));
  assert.throws(()=>dielectricState(p,1.1));assert.throws(()=>dielectricState(p,0,'bad'));
});
