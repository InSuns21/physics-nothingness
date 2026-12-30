import test from 'node:test';import assert from 'node:assert/strict';
import {kundtParams,kundtState,kundtGraphic,kundtGraph,kundtAnimation} from '../src/physics/kundt-tube.mjs';
const raw={f:1000,gases:[{d:.17,L:1.02},{d:.13,L:1.04}],amplitudeRatio:.025,duration:6},p=kundtParams(raw);
const close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,a+' != '+b);
test('Kundt: inverse sound speed, closed boundary, displacement and pressure nodes',()=>{
 assert.deepEqual(p.gases.map(g=>g.c),[340,260]);assert.deepEqual(p.gases.map(g=>g.m),[6,8]);
 for(let i=0;i<2;i++){const g=p.gases[i];for(let q=0;q<=20;q++){const ph=q/20;for(let j=0;j<=g.m;j++)close(kundtState(p,i,ph,j*g.L/g.m).u,0);for(let j=0;j<g.m;j++)close(kundtState(p,i,ph,(j+.5)*g.d).pressure,0);}
 const h=g.d/8,dist=x=>kundtState(p,i,0,x+h).position-kundtState(p,i,0,x-h).position;
 close(dist(g.d),2*h-2*g.a*Math.sin(Math.PI*h/g.d));close(dist(g.d/2),2*h);assert.ok(dist(g.d)>0);
 for(let j=1;j<=100;j++)assert.ok(kundtState(p,i,.5,j*g.L/100).position>kundtState(p,i,.5,(j-1)*g.L/100).position);}
});
test('Kundt: time reversal, markup and input bounds',()=>{
 const x=.255;close(kundtState(p,0,0,x).u,-p.gases[0].a);close(kundtState(p,0,.5,x).u,p.gases[0].a);close(kundtState(p,0,.25,x).u,0);close(kundtState(p,0,1,x).time,.001);
 assert.throws(()=>kundtParams({...raw,gases:[{d:.17,L:1},{d:.13,L:1.04}]}),RangeError);assert.throws(()=>kundtState(p,0,2,0),RangeError);
 assert.match(kundtGraphic(p,0,0),/data-kundt-particle/);assert.match(kundtGraph(p,0,0),/data-kundt-pressure/);assert.match(kundtAnimation({params:raw,caption:'図',learningGoal:'確認'}),/data-kundt-gas/);
});
