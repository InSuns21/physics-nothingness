import test from 'node:test';
import assert from 'node:assert/strict';
const close=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e, a+' != '+b);
test('WAV-018 pipe modes and relay cancellation',()=>{
  const V=330,L=1.10,u=22,f=560,q=3/5,w=110/19;
  close(f*V/(V+u),7*V/(4*L)); close(f*V/(V-u),2*V/L);
  const direct=f*V/(V-u*q);
  const relay=v=>f*(V-v)/(V-u)*V/(V+v*q);
  close(direct-relay(u),1750/39);
  close(direct,relay(w));
  assert.ok(w>0&&w<u);
});
test('WAV-018 retarded times independently reproduce both instantaneous frequencies',()=>{
  const V=330,u=22,w=110/19,f=560,a=30,h=40,dt=1e-5;
  // At relay emission time s=0 the two positions are -a and +a.
  // Solve rightward propagation V(s-s1)=a+ws-(-a+us1).
  const t1=s=>((V-w)*s-2*a)/(V-u);
  const arrival=(s,x,v)=>s+Math.hypot(x+v*s,h)/V;
  const direct=f*dt/(arrival(dt,-a,u)-arrival(0,-a,u));
  const relay=f*(t1(dt)-t1(0))/(arrival(dt,a,w)-arrival(0,a,w));
  close(arrival(0,-a,u),arrival(0,a,w));
  close(direct,1750/3,0.002);close(relay,1750/3,0.002);
});
