// MEC-170: arc length q from C, rightward positive. RK4 for exact curved geometry.
export function trackParams(p){
 const {R,ell,L,theta,g,M,m,h,a,phi}=p;
 if(![R,ell,L,theta,g,M,m,h,a,phi].every(Number.isFinite)||Math.min(R,ell,L,g,M,m,a,phi)<=0||theta>=Math.PI/2||theta<=2*phi||a>=g*Math.tan(theta))throw new RangeError('track parameters');
 const H=R*(1-Math.cos(theta))+L*Math.sin(theta),hB=R*(1-Math.cos(theta));
 if(h<=H)throw new RangeError('launch height');
 const qB=-R*theta,qE=ell+R*theta,qF=qE+L,qStart=qB-(h-hB)/Math.sin(theta),qA=qStart-0.16,Rmu=m/(M+m),alpha=Math.atan(a/g),amp=Math.min(phi/2,alpha/3,(theta-alpha)/3);
 return {...p,H,hB,qB,qE,qF,qStart,qA,mu:Rmu,alpha,amp};
}
export function trackGeometry(p,q){
 const {R,theta,ell,qB,qE,hB}=p,st=Math.sin(theta),ct=Math.cos(theta);
 if(q<qB)return {x:-R*st+(q-qB)*ct,y:hB-(q-qB)*st,beta:-theta,k:0};
 if(q<0){const beta=q/R;return {x:R*Math.sin(beta),y:R*(1-Math.cos(beta)),beta,k:1/R};}
 if(q<=ell)return {x:q,y:0,beta:0,k:0};
 if(q<qE){const beta=(q-ell)/R;return {x:ell+R*Math.sin(beta),y:R*(1-Math.cos(beta)),beta,k:1/R};}
 return {x:ell+R*st+(q-qE)*ct,y:hB+(q-qE)*st,beta:theta,k:0};
}
function derivative(p,mode,q,u){
 const {beta,k}=trackGeometry(p,q),s=Math.sin(beta),c=Math.cos(beta);
 if(mode==='free')return (-p.g*s-p.mu*u*u*k*s*c)/(1-p.mu*c*c);
 return -p.g*s-(mode==='forced'?p.a*c:0);
}
function step(p,mode,q,u,dt){
 const f=(x,v)=>derivative(p,mode,x,v);
 const a=f(q,u),b=f(q+dt*u/2,u+dt*a/2),c=f(q+dt*(u+dt*a/2)/2,u+dt*b/2),d=f(q+dt*(u+dt*b/2),u+dt*c);
 return [q+dt*(u+2*(u+dt*a/2)+2*(u+dt*b/2)+(u+dt*c))/6,u+dt*(a+2*b+2*c+d)/6];
}
export function trackTrajectory(p,mode,dt=0.001){
 if(!['fixed','free','forced'].includes(mode)||!Number.isFinite(dt)||dt<=0||dt>0.01)throw new RangeError('trajectory');
 let q=mode==='fixed'?-p.R*p.phi:mode==='free'?p.qStart:-p.R*(p.alpha+p.amp),u=0,t=0;
 const x0=trackGeometry(p,q).x,states=[];
 function record(){
  const z=trackGeometry(p,q),X=mode==='free'?-p.mu*(z.x-x0):mode==='forced'?p.a*t*t/2:0;
  states.push({...z,q,u,t,X,phase:'接触'});
 }
 record();
 const end=mode==='fixed'?2*Math.PI*Math.sqrt(p.R/p.g)+2*p.ell/(p.phi*Math.sqrt(p.g*p.R)):mode==='forced'?2*Math.PI*Math.sqrt(p.R/Math.hypot(p.a,p.g)):10;
 while(t<end-1e-12){
  const d=Math.min(dt,end-t),[qn,un]=step(p,mode,q,u,d);
  if(mode==='free'&&qn>=p.qF){
   t+=d*(p.qF-q)/(qn-q);q=p.qF;u=Math.sqrt(2*p.g*(p.h-p.H)/(1-p.mu*Math.cos(p.theta)**2));record();
   const launch=states.at(-1),vx=(1-p.mu)*u*Math.cos(p.theta),vy=u*Math.sin(p.theta),V=-p.mu*u*Math.cos(p.theta),flight=vy/p.g;
   for(let tau=dt;tau<flight;tau+=dt)states.push({...launch,t:t+tau,x:launch.x+(vx-V)*tau,y:p.H+vy*tau-p.g*tau*tau/2,X:launch.X+V*tau,phase:'飛行'});
   states.push({...launch,t:t+flight,x:launch.x+(vx-V)*flight,y:p.H+vy*flight-p.g*flight*flight/2,X:launch.X+V*flight,phase:'最高点'});
   return states;
  }
  q=qn;u=un;t+=d;record();
 }
 if(mode==='free')throw new Error('launch was not reached');
 return states;
}
export function trackState(states,f){
 const target=states.at(-1).t*Math.max(0,Math.min(1,f));let lo=0,hi=states.length-1;
 while(hi-lo>1){const mid=(hi+lo)>>1;if(states[mid].t<=target)lo=mid;else hi=mid;}
 return target-states[lo].t<states[hi].t-target?states[lo]:states[hi];
}
const fmt=x=>x.toFixed(3),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function trackOutput(z){return '時刻 '+fmt(z.t)+' s ／ 台の地上変位 '+fmt(z.X)+' m ／ '+z.phase+' ／ 小物体の高さ '+fmt(z.y)+' m';}
export function trackDevice(p,z){
 const A=trackGeometry(p,p.qA),B=trackGeometry(p,p.qB),E=trackGeometry(p,p.qE),F=trackGeometry(p,p.qF);
 const xmax=F.x+(p.h-p.H)*2,scale=345/(xmax-A.x),X=x=>28+(x-A.x)*scale,Y=y=>155-y*scale,base=178;
 const path='M'+fmt(X(A.x))+' '+fmt(Y(A.y))+'L'+fmt(X(B.x))+' '+fmt(Y(B.y))+'A'+fmt(p.R*scale)+' '+fmt(p.R*scale)+' 0 0 0 '+fmt(X(0))+' '+fmt(Y(0))+'H'+fmt(X(p.ell))+'A'+fmt(p.R*scale)+' '+fmt(p.R*scale)+' 0 0 0 '+fmt(X(E.x))+' '+fmt(Y(E.y))+'L'+fmt(X(F.x))+' '+fmt(Y(F.y))+'V'+base+'H'+fmt(X(A.x))+'Z';
 return '<svg viewBox="0 0 400 210" role="img" aria-label="台に対する小物体の位置。地上変位は数値表示。"><path d="'+path+'" fill="#dce7ee" stroke="#344454" stroke-width="2"/><path d="M12 '+base+'H388" stroke="#64748b" stroke-width="2"/><circle data-track-ball cx="'+fmt(X(z.x))+'" cy="'+fmt(Y(z.y))+'" r="4" fill="#195f99"/><g font-size="12"><text x="12" y="202">台から見た位置</text><text x="'+fmt(X(0)-5)+'" y="172">C</text><text x="'+fmt(X(p.ell)+3)+'" y="172">D</text><text x="'+fmt(X(F.x)+5)+'" y="'+fmt(Y(F.y))+'">F</text></g></svg>';
}
export function trackAnimation(a){
 const p=trackParams(a.params),z=trackTrajectory(p,'fixed')[0];
 return '<section class="animation" aria-label="五区間の可動台" data-animation-kind="five-section-track" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>台の拘束を変える</h4><p>'+esc(a.learningGoal)+'</p><div data-track-device>'+trackDevice(p,z)+'</div><div class="controls"><label>試行 <select data-track-mode><option value="fixed">固定・往復</option><option value="free">自由・射出</option><option value="forced">強制加速・微小振動</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">経過時間<input type="range" data-time min="0" max="1" step="any" value="0"></label></div><p data-state aria-live="off">'+esc(trackOutput(z))+'</p><p>'+esc(a.caption)+'</p></section>';
}
