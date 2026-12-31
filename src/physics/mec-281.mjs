// First ascent after the long string catches the lower peg, or after the collision.
export function pinParams(p){
 for(const k of ['L','r','H','g','m','alpha'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(Math.abs(p.L-2*p.r)>1e-10*p.L||p.H>p.L)throw new RangeError('animation geometry');
 return {...p};
}
export function collision(p,e){
 if(!Number.isFinite(e)||e<0||e>1)throw new RangeError('restitution');
 const u=Math.sqrt(2*p.g*p.H);
 return {u,wA:u*(1-p.alpha*e)/(1+p.alpha),wC:u*(1+e)/(1+p.alpha),loss:p.alpha*p.m*u*u*(1-e*e)/(2*(1+p.alpha))};
}
export function pinTrajectory(p,e=null,n=600){
 const u=e===null?Math.sqrt(2*p.g*p.H):collision(p,e).wC;
 const mass=e===null?p.m:e===0?p.m*(1+p.alpha):p.m*p.alpha;
 const H=u*u/(2*p.g),ratio=H/p.r;
 const type=ratio<=1+1e-12?'turn':ratio<2.5-1e-12?'slack':'top';
 const zEnd=type==='turn'?Math.min(H,p.r):type==='slack'?(p.r+2*H)/3:2*p.r;
 const thetaEnd=Math.acos(Math.max(-1,Math.min(1,1-zEnd/p.r)));
 const speed2=theta=>Math.max(0,2*p.g*(H-p.r*(1-Math.cos(theta))));
 const thetaAt=s=>thetaEnd*s*(2-s);
 // Midpoint quadrature with a quadratic substitution removes the endpoint
 // square-root singularity at a turning point.
 let t=0;const samples=[{t:0,theta:0}];
 for(let i=0;i<n;i++){
  const s=(i+.5)/n,theta=thetaAt(s);
  t+=2*p.r*thetaEnd*(1-s)/Math.sqrt(speed2(theta))/n;
  samples.push({t,theta:thetaAt((i+1)/n)});
 }
 const v=Math.sqrt(speed2(thetaEnd)),xEnd=p.r*Math.sin(thetaEnd),vx=v*Math.cos(thetaEnd),vz=v*Math.sin(thetaEnd);
 const flight=type==='slack'?vz/p.g:0;
 return {u,H,mass,type,samples,thetaEnd,zEnd,xEnd,vx,vz,circleTime:t,duration:t+flight,e};
}
export function pinState(p,tr,t){
 t=Math.min(tr.duration,Math.max(0,t));
 if(tr.type==='slack'&&t>=tr.circleTime){
  const dt=t-tr.circleTime;
  return {t,x:tr.xEnd+tr.vx*dt,z:tr.zEnd+tr.vz*dt-p.g*dt*dt/2,vx:tr.vx,vz:tr.vz-p.g*dt,T:0,stage:'slack'};
 }
 const ss=tr.samples;let lo=0,hi=ss.length-1;
 while(hi-lo>1){const i=(lo+hi)>>1;if(ss[i].t<=t)lo=i;else hi=i;}
 const a=ss[lo],b=ss[hi],theta=t===tr.circleTime?tr.thetaEnd:a.theta+(b.theta-a.theta)*(t-a.t)/(b.t-a.t);
 const z=p.r*(1-Math.cos(theta)),x=p.r*Math.sin(theta),v=Math.sqrt(Math.max(0,2*p.g*(tr.H-z)));
 const T=Math.max(0,tr.mass*p.g*(1+2*tr.H/p.r-3*z/p.r));
 return {t,x,z,vx:v*Math.cos(theta),vz:v*Math.sin(theta),T,stage:t>=tr.circleTime?(tr.type==='top'?'top':'turn'):'circle'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>(Math.abs(x)<1e-10?0:x).toFixed(3);
const status={circle:'円弧に沿って上昇',slack:'糸がたるむ',top:'上側のピンに到達',turn:'折返し'};
export function pinOutput(tr,s){
 const stage=s.stage==='slack'&&s.t>=tr.duration?'たるんだまま最高点':status[s.stage];
 return stage+' ／ 時間 '+f(s.t)+' s ／ 高さ '+f(s.z)+' m ／ 速さ '+f(Math.hypot(s.vx,s.vz))+' m/s ／ 張力 '+f(s.T)+' N';
}
export function pinMotion(p,tr,s){
 const k=76/p.r,Bx=207,By=195,Oy=119,Py=43;
 const X=x=>Bx+k*x,Y=z=>By-k*z;
 const initialX=Bx-k*Math.sqrt(p.L*p.L-(p.L-p.H)**2),initialY=Y(p.H);
 const circlePath=Array.from({length:81},(_,i)=>{const th=tr.thetaEnd*i/80;return (i?'L':'M')+X(p.r*Math.sin(th)).toFixed(2)+' '+Y(p.r*(1-Math.cos(th))).toFixed(2)}).join('');
 const flightPath=tr.type==='slack'?Array.from({length:31},(_,i)=>{const dt=(tr.duration-tr.circleTime)*i/30;return (i?'L':'M')+X(tr.xEnd+tr.vx*dt).toFixed(2)+' '+Y(tr.zEnd+tr.vz*dt-p.g*dt*dt/2).toFixed(2)}).join(''):'';
 const x=X(s.x),y=Y(s.z),slack=s.stage==='slack';
 // When slack, draw a two-segment path of exactly length r, rather than a
 // straight string shorter than its physical length. The shape is schematic.
 let string='M'+Bx+' '+Py+'V'+Oy+'L'+x+' '+y;
 if(slack){
  const dx=x-Bx,dy=y-Oy,len=Math.hypot(dx,dy),h=Math.sqrt(Math.max(0,76*76-len*len))/2;
  if(len>1e-9){const mx=(Bx+x)/2-dy*h/len,my=(Oy+y)/2+dx*h/len;string='M'+Bx+' '+Py+'V'+Oy+'L'+mx+' '+my+'L'+x+' '+y;}
 }
 const who=tr.e===null?'球A':tr.e===0?'付着した二球':'球C';
 return '<svg viewBox="0 0 420 230" role="img" aria-label="上下二本のピンと最下点からの円弧、必要なときは放物線を示す。"><rect x="12" y="10" width="396" height="206" rx="4" fill="#f1f5f9"/><path d="M'+Bx+' '+Py+'V'+By+'H385" stroke="#94a3b8" fill="none" stroke-dasharray="4 4"/><path d="M'+initialX+' '+initialY+'A152 152 0 0 0 '+Bx+' '+By+'" stroke="#94a3b8" fill="none" stroke-dasharray="4 4"/><circle cx="'+initialX+'" cy="'+initialY+'" r="4" fill="none" stroke="#94a3b8"/><path d="'+circlePath+'" stroke="#24678b" fill="none" stroke-dasharray="4 3" stroke-width="2"/>'+(flightPath?'<path d="'+flightPath+'" stroke="#b45309" fill="none" stroke-dasharray="4 3" stroke-width="2"/>':'')+'<path data-string d="'+string+'" fill="none" stroke="#475569" stroke-width="2"/><g fill="#334155"><circle cx="'+Bx+'" cy="'+Py+'" r="4"/><circle cx="'+Bx+'" cy="'+Oy+'" r="4"/></g><circle data-bob cx="'+x+'" cy="'+y+'" r="6" fill="#e3ad68" stroke="#754f23" stroke-width="1.5"/><g font-size="13" fill="#334155"><text x="192" y="38">P</text><text x="190" y="115">O</text><text x="192" y="211">B</text><text x="'+Math.min(346,x+10)+'" y="'+Math.max(26,y-10)+'">'+who+'</text><text x="25" y="208">破線：球の軌道</text></g></svg>';
}
export function pinAnimation(a){
 const p=pinParams(a.params),tr=pinTrajectory(p),s=pinState(p,tr,0);
 return '<section class="animation animation-focus" data-animation-kind="mec-281" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>ピンへ届くか</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+pinMotion(p,tr,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>試行 <select data-mode><option value="single">単独の球A</option><option value="collision">衝突後</option></select></label></div><div class="controls"><label class="slider-label">質量比 <span class="svg-math-label">α</span> <input type="range" data-alpha min="0.1" max="1" step="0.05" value="'+p.alpha+'" disabled><span data-alpha-value>'+p.alpha.toFixed(2)+'</span></label></div><div class="controls"><label class="slider-label">反発係数 <input type="range" data-e min="0" max="1" step="0.01" value="0.50" disabled><span data-e-value>0.50</span></label></div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><div class="controls"><label class="slider-label">経過時間 <input type="range" data-time min="0" max="1000" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(pinOutput(tr,s))+'</output></section>';
}
