import test from 'node:test';
import assert from 'node:assert/strict';
import {plateParams,plateState,plateGraphic,plateOutput} from '../src/physics/plate-release.mjs';
const p=plateParams({A:.2,omega:10,g:10,m:.1}),close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('SHM-105 exact contact, release and apex',()=>{close(p.td,Math.PI/15);close(p.yd,.1);close(p.vd,Math.sqrt(3));close(plateState(p,0).N,3);const s=plateState(p,1);close(s.y,.25);close(s.v,0);assert.ok(s.gap>0);for(let i=0;i<=100;i++){const z=plateState(p,i/100);assert.ok(z.gap>=-1e-12&&z.N>=0);if(!z.contact){close(z.N,0);close(z.v*z.v+2*p.g*z.y,p.vd*p.vd+2*p.g*p.yd);}}assert.match(plateGraphic(p,1),/data-plate-ball/);assert.match(plateOutput(p,1),/0.250 m/);assert.throws(()=>plateParams({...p,A:.1}),RangeError);});
test('SHM-105 independent finite differences',()=>{for(const u of [.1,.3,.7,.9]){const d=1e-4,s=plateState(p,u),a=plateState(p,u-d),b=plateState(p,u+d);const acc=(a.y+b.y-2*s.y)/(d*p.end)**2;assert.ok(Math.abs(p.m*acc-(s.N-p.m*p.g))<1e-6);}});
