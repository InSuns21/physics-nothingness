import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filmParams,filmState,inferFilm,filmGraphic,filmOutput} from '../src/physics/two-film-spring.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
const p=filmParams({ell:.2,k:.6,m:.006,gammaL:.03,gammaR:.045,halfWidth:.08,duration:8});
test('film tension inverse and oscillation',()=>{
 const a=inferFilm(.2,.6,.03,.01);near(a.gammaR,.045);near(a.gammaL,.03);
 near(p.eq,.01);near(p.omega,10);
 const q=filmState(p,p.period/4),h=filmState(p,p.period/2);
 near(q.x,.01);near(q.v,.1);near(q.force,0);near(h.x,.02);near(h.v,0);near(h.spring,.00012);near(h.surface,-.00012);
 assert.match(filmOutput(p,h),/変位 2\.00 cm/);assert.match(filmGraphic(p,h),/左膜/);
});
test('energy, geometry, equal and exchanged films',()=>{
 for(let i=0;i<=100;i++){const s=filmState(p,p.period*i/100);near(s.kinetic+s.spring+s.surface,0);near(s.left+s.right,.16);assert.ok(s.left>0&&s.right>0);}
 const z=filmParams({...p,gammaR:.03});near(filmState(z,z.period/3).x,0);
 const n=filmParams({...p,gammaL:p.gammaR,gammaR:p.gammaL});near(filmState(n,n.period/2).x,-.02);
 assert.throws(()=>filmParams({...p,halfWidth:.01}),RangeError);
 assert.throws(()=>inferFilm(.2,.6,.01,.02),RangeError);
});
