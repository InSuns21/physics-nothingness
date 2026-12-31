import test from 'node:test';
import assert from 'node:assert/strict';
import {params,state,animation} from '../src/physics/capacitor-heat-209.mjs';
const p=params({C0:6,V:12,xRatio:1/3,yRatio:0.5,q:[12,-24,6],playSeconds:7});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('single charge and energy balance',()=>{const [a,b,c,d]=[0,1,2,3].map(i=>state(p,i));close(a.charges[0],b.charges[0]);close(b.energy-a.energy,b.W1);close(c.H1/c.H2,p.xRatio**2);close(p.V*(c.charges[0]-b.charges[0]),c.energy-b.energy+c.H1);close(c.H1,72);close(c.H2,648);close(d.energy,0);close(d.heat,720);});
test('triple charge and energy balance, variance and limits',()=>{for(const q of [[12,-24,6],[1,1,1],[1,-2,1],[0,0,0],[3,6,9]]){const z=params({...p,q}),[a,b,c,d]=[4,5,6,7].map(i=>state(z,i));close(b.energy-a.energy,b.W3);close(c.charges.reduce((a,b)=>a+b,0),q.reduce((a,b)=>a+b,0));close(b.energy-c.energy,c.H3);close(c.H3,((q[0]-q[1])**2+(q[1]-q[2])**2+(q[2]-q[0])**2)/(6*b.C));close(c.energy,d.H4);close(d.heat,b.energy);close(d.energy,0);}const s=state(p,6);close(s.H3,93);close(s.H4,1.5);close(s.W3,31.5);});
test('guard and initial static alternative',()=>{assert.throws(()=>params({...p,xRatio:1}));assert.throws(()=>state(p,8));assert.match(animation({params:p,learningGoal:'説明',caption:'段階'}),/data-time/);});
