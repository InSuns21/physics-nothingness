// Model after the second collision, until half of the free-flight interval.
export function rotorParams({g,l,m,e,U1,U2},n=2048){
 if(![g,l,m,e,U1,U2].every(Number.isFinite)||g<=0||l<=0||m<=0||e<=0||e>=1||U1<=0||U2<=0||!Number.isInteger(n)||n<32)throw RangeError('rotor pendulum parameters');
 const v1=(1+e)*U1,v2=(1+e)*U2+e*v1,gl=g*l;
 if(v1*v1>=2*gl||v2*v2<=2*gl||v2*v2>=5*gl)throw RangeError('return or slack impossible');
 const theta=Math.acos((2*gl-v2*v2)/(3*gl)),speed=Math.sqrt(-gl*Math.cos(theta));
 const dt=x=>l/Math.sqrt(v2*v2-2*gl*(1-Math.cos(x)));
 const times=[0];for(let i=1;i<=n;i++)times.push(times[i-1]+theta*(dt(theta*(i-1)/n)+dt(theta*i/n))/(2*n));
 const tSlack=times[n],flight=2*speed*Math.sin(theta)/g,T=tSlack+flight;
 const W=m*U2*(v1+v2),dK=m*(v2*v2-v1*v1)/2,D=m*(1-e*e)*(U2+v1)**2/2;
 return {g,l,m,e,U1,U2,v1,v2,theta,speed,n,times,tSlack,T,W,dK,D};
}
export function rotorState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.T+1e-8)throw RangeError('time');
 t=Math.min(t,p.T);
 if(t>=p.tSlack){const q=t-p.tSlack,a=p.theta,v=p.speed;return {x:p.l*Math.sin(a)+v*Math.cos(a)*q,y:-p.l*Math.cos(a)+v*Math.sin(a)*q-p.g*q*q/2,tension:0,slack:q>0};}
 let lo=0,hi=p.n;while(hi-lo>1){const mid=(lo+hi)>>1;if(p.times[mid]<=t)lo=mid;else hi=mid;}
 const a=p.theta*(lo+(t-p.times[lo])/(p.times[hi]-p.times[lo]))/p.n;
 return {x:p.l*Math.sin(a),y:-p.l*Math.cos(a),tension:p.m*(p.v2*p.v2/p.l-2*p.g+3*p.g*Math.cos(a)),slack:false};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotorGraphic(p,t){
 const s=rotorState(p,t),px=145,py=117,k=92/p.l,X=x=>px+k*x,Y=y=>py-k*y,f=x=>x.toFixed(2),x=f(X(s.x)),y=f(Y(s.y));
 const path=Array.from({length:61},(_,i)=>{const a=rotorState(p,t*i/60);return (i?'L':'M')+f(X(a.x))+' '+f(Y(a.y))}).join(' ');
 const string=s.slack?'M'+px+' '+py+' Q'+f((px+X(s.x))/2-13)+' '+f((py+Y(s.y))/2+17)+' '+x+' '+y:'M'+px+' '+py+'L'+x+' '+y;
 return '<svg viewBox="0 0 350 250" role="img" aria-label="二度目の衝突後の振り子。糸の張力が消えるまでは円弧、その後は放物線。"><circle cx="'+px+'" cy="'+py+'" r="92" fill="none" stroke="#94a3b8" stroke-dasharray="4 5"/><path d="'+path+'" fill="none" stroke="#258064" stroke-width="2"/><path d="'+string+'" fill="none" stroke="#334155" stroke-width="2" '+(s.slack?'stroke-dasharray="4 3"':'')+'/><circle cx="'+px+'" cy="'+py+'" r="4" fill="#334155"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="#258064"/><g font-size="12" fill="#1e293b"><text x="20" y="18">2回目の打撃後</text><text x="20" y="236">緑：小球の軌跡　破線：円軌道</text><text x="250" y="47">'+(s.slack?'糸がたるむ':'糸は張る')+'</text></g></svg>';
}
export function rotorOutput(p,t){const s=rotorState(p,t);return (s.slack?'放物運動':t>=p.tSlack?'弛みの境界':'円運動')+' / 時刻 '+t.toFixed(3)+' s / 張力 '+Math.max(0,s.tension).toFixed(2)+' N';}
export function rotorAnimation(a){const p=rotorParams(a.params);return '<section class="animation" data-animation-kind="rotor-pendulum" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="振り子の運動"><h4>糸がたるむまでとその後</h4><figure><div data-rotor-graphic>'+rotorGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label class="slider-label">時刻 (s) <input type="range" data-rotor-time min="0" max="'+p.T+'" step="any" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-rotor-slack>弛み境界</button><button type="button" data-rotor-end>放物運動</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(rotorOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';}
