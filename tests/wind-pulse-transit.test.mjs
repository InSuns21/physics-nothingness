import {test} from 'node:test';
import assert from 'node:assert/strict';
import {windParams,windTransit,windState,windRecover,windGraphic} from '../src/physics/wind-pulse-transit.mjs';
const p=windParams({L:3.4,c:340,wx:6,wy:8});
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
test('WAV-013 forward arrival and inverse wind',()=>{
 const ds=['xp','xm','yp','ym'],expected=[345.90586932267,333.90586932267,347.94705470117,331.94705470117];
 const times=ds.map((d,i)=>{const v=windTransit(p,d);near(v.speed,expected[i]);const s=windState(p,d,1);near(Math.hypot(p.L-s.centerX,s.centerY),s.r);near(s.ray,p.L);return v.time;});
 const r=windRecover(p,...times);near(r.wx,6);near(r.wy,8);near(r.cx,340);near(r.cy,340);
 near(340-windTransit(p,'xp').q,64/(340+windTransit(p,'xp').q));near(340-windTransit(p,'xp').q,.09413067733);
});
test('WAV-013 zero and signed wind, wave centers and limits',()=>{
 const still=windParams({...p,wx:0,wy:0});for(const d of ['xp','xm','yp','ym'])near(windTransit(still,d).speed,340);
 const reversed=windParams({...p,wx:-6,wy:-8});near(windTransit(reversed,'xp').speed,windTransit(p,'xm').speed);
 const s=windState(p,'xp',.5);near(s.centerX,6*s.t);near(s.centerY,8*s.t);near(s.ray,p.L/2);near(s.r,340*s.t);
 assert.match(windGraphic(p,'yp',.5),/data-wind-front/);assert.throws(()=>windParams({...p,wx:400}),RangeError);assert.throws(()=>windState(p,'xp',1.1),RangeError);
});
