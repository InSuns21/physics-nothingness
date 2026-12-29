// Shared model: the builder, animation and tests use the same functions.
export function fromMeasurements({mass,gate,gateTime,zeroTime,secondPeriod}){
  if (![mass,gate,gateTime,zeroTime,secondPeriod].every(Number.isFinite) || mass<=0 || gate<=0 || gateTime<=0 || zeroTime<=gateTime || secondPeriod<=0) throw new RangeError('invalid measurement');
  const T=4*zeroTime, omega=2*Math.PI/T, A=gate/Math.cos(omega*gateTime), k=mass*omega**2;
  return {mass,gate,T,omega,A,k,E:k*A*A/2,secondPeriod};
}
export function withPeriod(p,T){
  if(!Number.isFinite(T)||T<=0) throw new RangeError('invalid period');
  const omega=2*Math.PI/T, mass=p.k/omega**2;
  return {...p,T,omega,mass};
}
export function stateAt(p,t){
  const x=p.A*Math.cos(p.omega*t),v=-p.A*p.omega*Math.sin(p.omega*t),K=p.mass*v*v/2,U=p.k*x*x/2;
  return {t,x,v,K,U,E:K+U,a:-(p.omega**2)*x};
}
export function sample(p,n=160){return Array.from({length:n+1},(_,i)=>stateAt(p,p.T*i/n));}
export function crossingTimes(p){
  const a=Math.acos(p.gate/p.A)/p.omega;
  return {gate:[a,p.T-a],zero:[p.T/4,3*p.T/4],turning:[0,p.T/2,p.T]};
}
