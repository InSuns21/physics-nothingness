// Analytic solution of two freely sliding conducting rods, no self-inductance.
export function rodParams(p){
  const {m1,m2,B,l,R,u1,u2,d,duration}=p;
  if(![m1,m2,B,l,R,d,duration].every(x=>Number.isFinite(x)&&x>0)||
    !Number.isFinite(u1)||!Number.isFinite(u2)||!(u2>u1&&u1>0))throw new RangeError('rod parameters');
  const M=m1+m2,mu=m1*m2/M,V=(m1*u1+m2*u2)/M,w0=u2-u1,k=(B*l)**2/R,tau=mu/k;
  if(![M,mu,V,w0,k,tau].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('rod derived parameters');
  return {...p,M,mu,V,w0,k,tau};
}
export function rodState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('time');
  const w=p.w0*Math.exp(-t/p.tau),dw=-Math.expm1(-t/p.tau),relTravel=p.w0*p.tau*dw;
  const v1=p.V-p.m2/p.M*w,v2=p.V+p.m1/p.M*w,x1=p.V*t-p.m2/p.M*relTravel,x2=p.d+p.V*t+p.m1/p.M*relTravel;
  return {t,w,v1,v2,x1,x2,I:p.B*p.l*w/p.R,F:p.k*w,q:p.mu*p.w0*dw/(p.B*p.l),
    heat:p.mu*p.w0**2*(-Math.expm1(-2*t/p.tau))/2,K:p.M*p.V**2/2+p.mu*w*w/2};
}
const fmt=x=>Number(x.toFixed(3));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rodMotion(p,t){
  const s=rodState(p,t),max=rodState(p,p.duration).x2,px=x=>fmt(35+318*x/max),a=px(s.x1),b=px(s.x2);
  const arrows='<g stroke="#195f99" stroke-width="2" fill="none"><path d="M'+(a+5)+' 62V105l-4 -7m4 7l4 -7M'+(b-5)+' 105V62l-4 7m4 -7l4 7M'+fmt((a+b)/2+8)+' 46h-16l5 -4m-5 4l5 4M'+fmt((a+b)/2-8)+' 122h16l-5 -4m5 4l-5 4"/></g>';
  const marks=Array.from({length:9},(_,i)=>'<path d="M'+(40+i*40)+' 22l6 6m0 -6l-6 6"/>').join('');
  return '<svg viewBox="0 0 420 160" role="img" aria-label="上面図。二本の棒は同じ向きに動き、間隔は増える。青い矢印は反時計回りの誘導電流。"><g stroke="#9aa7b1" fill="none">'+marks+'</g><text x="410" y="17" text-anchor="end">×：磁場（奥向き）</text><path d="M20 46H390M20 122H390" stroke="#60717b" stroke-width="3" fill="none"/><path d="M'+a+' 46H'+b+'V122H'+a+'Z" fill="#dceaf3" fill-opacity=".65" stroke="none"/><rect data-rod="A" x="'+(a-4)+'" y="42" width="8" height="84" fill="#195f99"/><rect data-rod="B" x="'+(b-4)+'" y="42" width="8" height="84" fill="#9b4d19"/>'+arrows+'<text x="'+a+'" y="142" text-anchor="middle">A</text><text x="'+b+'" y="142" text-anchor="middle">B</text><path d="M365 148H390l-6 -4m6 4l-6 4" stroke="#293941" fill="none"/><text x="400" y="153">x</text></svg>';
}
export function rodGraph(p,t){
  const s=rodState(p,t),x=t=>fmt(52+330*t/p.duration),y=v=>fmt(164-132*v/p.u2);
  const path=key=>Array.from({length:81},(_,i)=>{const q=i*p.duration/80;return (i?'L':'M')+x(q)+' '+y(rodState(p,q)[key]);}).join(' ');
  return '<svg viewBox="0 0 420 206" role="img" aria-label="横軸時刻、縦軸速度。Aの速度は増加、Bの速度は減少し、同じ速度に近づく。"><path d="M52 22V164H388" class="line thin"/><text x="12" y="16">v (m/s)</text><text x="393" y="199" text-anchor="end">t (s)</text><text x="45" y="180" text-anchor="end">0</text><text x="217" y="180" text-anchor="middle">'+fmt(p.duration/2)+'</text><text x="382" y="180" text-anchor="middle">'+p.duration+'</text><path d="M52 '+y(p.V)+'H382" stroke="#8997a1" stroke-dasharray="4 4"/><text x="45" y="'+(y(p.V)+5)+'" text-anchor="end">'+fmt(p.V)+'</text><text x="45" y="'+(y(p.u2)+5)+'" text-anchor="end">'+fmt(p.u2)+'</text><path d="'+path('v1')+'" fill="none" stroke="#195f99" stroke-width="2.5"/><path d="'+path('v2')+'" fill="none" stroke="#9b4d19" stroke-width="2.5" stroke-dasharray="6 3"/><circle data-rod-point="A" cx="'+x(t)+'" cy="'+y(s.v1)+'" r="4" fill="#195f99" stroke="white"/><circle data-rod-point="B" cx="'+x(t)+'" cy="'+y(s.v2)+'" r="4" fill="#9b4d19" stroke="white"/><text x="72" y="48">B（破線）</text><text x="72" y="153">A（実線）</text></svg>';
}
export function rodOutput(s){return 't = '+s.t.toFixed(2)+' s / A '+s.v1.toFixed(3)+' m/s / B '+s.v2.toFixed(3)+' m/s / I '+s.I.toFixed(3)+' A / H '+s.heat.toFixed(3)+' J / 間隔 '+(s.x2-s.x1).toFixed(3)+' m';}
export function rodAnimation(a){
  const p=rodParams(a.params);
  return '<section class="animation" data-animation-kind="two-rod-induction" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二本の棒の電磁誘導"><h4>二本の棒の速度差と電流</h4><p>'+esc(a.learningGoal)+'</p><div class="animation-focus"><figure class="animation-motion" data-rod-motion>'+rodMotion(p,0)+'</figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(rodOutput(rodState(p,0)))+'</output></div><figure class="animation-graph"><div data-rod-graph>'+rodGraph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
