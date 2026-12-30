// MEC-103: contact arc computed from energy; flight is an exact projectile.
export function hemisphereParams(p,n=1024){
 if(!p||!['R','g','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.beta)||p.beta<=0||p.beta>=1||!Number.isInteger(n)||n<16||n>16384)throw new RangeError('hemisphere params');
 const {R,g,beta}=p,u=Math.sqrt(beta*g*R),c=(2+beta)/3,s=Math.sqrt(1-c*c),theta=Math.acos(c),vd=Math.sqrt(g*R*c);
 const dt=a=>R/Math.sqrt(u*u+4*g*R*Math.sin(a/2)**2),times=[0],step=theta/n;
 for(let i=0;i<n;i++){
  const a=i*step,b=(i+1)*step;
  times.push(times[i]+step*(dt(a)+4*dt((a+b)/2)+dt(b))/6);
 }
 const td=times[n],T=2*R*c/(vd*s+Math.sqrt((vd*s)**2+2*g*R*c)),end=td+T,xHit=R*s+vd*c*T;
 return {...p,u,c,s,theta,vd,td,T,end,xHit,times,n,step};
}
export function hemisphereState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.end+1e-10)throw new RangeError('hemisphere time');
 if(t<p.td){
  let lo=0,hi=p.n;
  while(hi-lo>1){const mid=(hi+lo)>>1;if(p.times[mid]<=t)lo=mid;else hi=mid;}
  const a=p.step*(lo+(t-p.times[lo])/(p.times[hi]-p.times[lo])),c=Math.cos(a),s=Math.sin(a);
  const v=Math.sqrt(p.u*p.u+4*p.g*p.R*Math.sin(a/2)**2);
  return {t,x:p.R*s,y:p.R*c,vx:v*c,vy:-v*s,v,normal:Math.max(0,3*c-2-p.beta),phase:'接触中'};
 }
 const d=Math.min(p.T,Math.max(0,t-p.td)),x=p.R*p.s+p.vd*p.c*d,y=Math.max(0,p.R*p.c-p.vd*p.s*d-p.g*d*d/2),vx=p.vd*p.c,vy=-p.vd*p.s-p.g*d;
 return {t,x,y,vx,vy,v:Math.hypot(vx,vy),normal:0,phase:d>=p.T-1e-10?'着地':'飛行中'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>x.toFixed(2);
export function hemisphereOutput(p,q){
 const s=hemisphereState(p,p.end*q);
 return 't = '+f(s.t)+' s / '+s.phase+' / 速さ '+f(s.v)+' m/s / N/(mg) = '+f(s.normal)+' / x = '+f(s.x)+' m / y = '+f(s.y)+' m';
}
export function hemisphereDevice(p,q){
 const s=hemisphereState(p,p.end*q),scale=Math.min(130/p.R,310/(p.xHit+1.12*p.R)),X=x=>25+(x+1.12*p.R)*scale,Y=y=>169-y*scale,R=p.R*scale,Ox=X(0),floor=Y(0),D=hemisphereState(p,p.td);
 const curve=Array.from({length:51},(_,i)=>{const a=hemisphereState(p,p.td+p.T*i/50);return (i?'L':'M')+f(X(a.x))+' '+f(Y(a.y));}).join(' ');
 return '<svg viewBox="0 0 390 205" role="img" aria-label="半球上の接触運動と離脱後の飛行"><path d="M'+f(X(-p.R))+' '+floor+'A'+f(R)+' '+f(R)+' 0 0 1 '+f(X(p.R))+' '+floor+'Z" fill="#e4edf3" stroke="#344454" stroke-width="2"/><path d="M14 '+floor+'H370" stroke="#344454" stroke-width="2"/><path d="'+curve+'" stroke="#195f99" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="'+f(X(D.x))+'" cy="'+f(Y(D.y))+'" r="4" fill="white" stroke="#a64b21" stroke-width="2"/><circle cx="'+f(X(p.xHit))+'" cy="'+floor+'" r="3" fill="#a64b21"/><circle data-hemisphere-ball cx="'+f(X(s.x))+'" cy="'+f(Y(s.y))+'" r="4.5" fill="#195f99"/><g fill="#263746" font-size="12"><text x="'+f(Ox)+'" y="186" text-anchor="middle">O</text><text x="'+f(X(p.xHit))+'" y="186" text-anchor="middle">着地点</text><text x="12" y="17">青：小球と飛行経路　茶：離脱点・着地点</text></g></svg>';
}
export function hemisphereGraph(p,q,state=hemisphereState){
 const t=q*p.end,s=state(p,t),X=t=>54+294*t/p.end,Y=n=>112-80*n;
 const curve=Array.from({length:81},(_,i)=>{const t=p.td*i/80,z=state(p,t);return (i?'L':'M')+f(X(t))+' '+f(Y(z.normal));}).join(' ')+'L'+f(X(p.end))+' '+Y(0);
 return '<svg viewBox="0 0 390 155" role="img" aria-label="垂直抗力の時間変化と離脱時刻"><path d="M54 22V112H361" stroke="#344454" fill="none"/><path d="'+curve+'" stroke="#195f99" stroke-width="2.2" fill="none"/><path d="M'+f(X(p.td))+' 22V112" stroke="#a64b21" stroke-dasharray="4 3"/><path d="M'+f(X(t))+' 22V112" stroke="#64748b" stroke-dasharray="3 3"/><circle cx="'+f(X(t))+'" cy="'+f(Y(s.normal))+'" r="4" fill="#195f99"/><g fill="#263746" font-size="12"><text x="10" y="16">N/(mg)</text><text x="47" y="36" text-anchor="end">1</text><text x="47" y="115" text-anchor="end">0</text><text x="54" y="129" text-anchor="middle">0</text><text x="'+f(X(p.td))+'" y="129" text-anchor="middle">離脱</text><text x="348" y="129" text-anchor="end">'+f(p.end)+' s</text><text x="364" y="112">t</text></g></svg>';
}
// Translating, nonrotating hemisphere. q=m/(M+m); q=0 is the fixed limit.
export function hemisphereMovingParams(p,n=1024){
 if(!p||!['R','g','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.beta)||p.beta<=0||p.beta>=1||!Number.isFinite(p.q)||p.q<0||p.q>=1||!Number.isInteger(n)||n<16||n>16384)throw new RangeError('moving hemisphere params');
 const {R,g,beta,q}=p,u=Math.sqrt(beta*g*R);
 const w=a=>{const c=Math.cos(a),s=Math.sin(a);return Math.sqrt(((1-q)*u*u+4*g*R*Math.sin(a/2)**2)/((1-q)+q*s*s));};
 let lo=0,hi=1;
 for(let i=0;i<60;i++){const c=(lo+hi)/2;if(3*c-q*c*c*c<2+(1-q)*beta)lo=c;else hi=c;}
 const c=(lo+hi)/2,s=Math.sqrt(1-c*c),theta=Math.acos(c),wd=Math.sqrt(g*R*c),step=theta/n,times=[0],dt=a=>R/w(a);
 for(let i=0;i<n;i++){const a=i*step,b=(i+1)*step;times.push(times[i]+step*(dt(a)+4*dt((a+b)/2)+dt(b))/6);}
 const td=times[n],Ud=q*(u-wd*c),Xd=q*(u*td-R*s),T=2*R*c/(wd*s+Math.sqrt((wd*s)**2+2*g*R*c)),end=td+T,Xend=Xd+Ud*T,xHit=Xend+R*s+wd*c*T;
 return {...p,u,c,s,theta,wd,step,times,n,td,Ud,Xd,T,end,Xend,xHit};
}
export function hemisphereMovingState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.end+1e-10)throw new RangeError('moving hemisphere time');
 const {R,g,q,u}=p;
 if(t<p.td){
  let lo=0,hi=p.n;while(hi-lo>1){const mid=(hi+lo)>>1;if(p.times[mid]<=t)lo=mid;else hi=mid;}
  const a=p.step*(lo+(t-p.times[lo])/(p.times[hi]-p.times[lo])),c=Math.cos(a),s=Math.sin(a),w=Math.sqrt(((1-q)*u*u+4*g*R*Math.sin(a/2)**2)/((1-q)+q*s*s));
  const U=q*(u-w*c),X=q*(u*t-R*s),vx=U+w*c,vy=-w*s,normal=Math.max(0,(c-w*w/(g*R))/(1+q/(1-q)*s*s));
  return {t,X,U,x:X+R*s,y:R*c,vx,vy,v:Math.hypot(vx,vy),w,normal,phase:'接触中'};
 }
 const d=Math.min(p.T,Math.max(0,t-p.td)),X=p.Xd+p.Ud*d,x=X+R*p.s+p.wd*p.c*d,y=Math.max(0,R*p.c-p.wd*p.s*d-g*d*d/2),vx=p.Ud+p.wd*p.c,vy=-p.wd*p.s-g*d;
 return {t,X,U:p.Ud,x,y,vx,vy,v:Math.hypot(vx,vy),w:Math.hypot(vx-p.Ud,vy),normal:0,phase:d>=p.T-1e-10?'着地':'飛行中'};
}
export function hemisphereMovingOutput(p,q){
 const s=hemisphereMovingState(p,p.end*q);
 return 't = '+f(s.t)+' s / '+s.phase+' / 台の速度 U = '+f(s.U)+' m/s / 小球 vx = '+f(s.vx)+' m/s / 相対速さ '+f(s.w)+' m/s / N/(mg) = '+f(s.normal)+' / x = '+f(s.x)+' m / y = '+f(s.y)+' m';
}
export function hemisphereMovingDevice(p,q){
 const z=hemisphereMovingState(p,p.end*q),left=Math.min(-p.q*p.R,p.Xend,0)-1.15*p.R,right=Math.max(p.q*p.u*p.td+p.R,p.Xend+p.R,p.xHit)+.15*p.R,scale=Math.min(125/p.R,345/(right-left)),X=x=>22+(x-left)*scale,Y=y=>169-y*scale,R=p.R*scale,floor=Y(0),D=hemisphereMovingState(p,p.td);
 const curve=Array.from({length:51},(_,i)=>{const s=hemisphereMovingState(p,p.td+p.T*i/50);return (i?'L':'M')+f(X(s.x))+' '+f(Y(s.y));}).join(' ');
 return '<svg viewBox="0 0 390 205" role="img" aria-label="水平移動する半球と小球の離脱"><path d="M'+f(X(z.X-p.R))+' '+floor+'A'+f(R)+' '+f(R)+' 0 0 1 '+f(X(z.X+p.R))+' '+floor+'Z" fill="#e4edf3" stroke="#344454" stroke-width="2" data-hemisphere-table/><path d="M14 '+floor+'H376" stroke="#344454" stroke-width="2"/><path d="'+curve+'" stroke="#195f99" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="'+f(X(D.x))+'" cy="'+f(Y(D.y))+'" r="4" fill="white" stroke="#a64b21" stroke-width="2"/><circle cx="'+f(X(p.xHit))+'" cy="'+floor+'" r="3" fill="#a64b21"/><circle data-hemisphere-ball cx="'+f(X(z.x))+'" cy="'+f(Y(z.y))+'" r="4.5" fill="#195f99"/><circle cx="'+f(X(z.X))+'" cy="'+floor+'" r="3" fill="#263746"/><path d="M'+f(X(0))+' '+(floor+6)+'v7" stroke="#64748b"/><g fill="#263746" font-size="12"><text x="12" y="17">青：小球　茶：離脱点・着地点</text><text x="'+f(X(z.X))+'" y="162" text-anchor="middle">O</text><text x="'+f(X(0))+'" y="193" text-anchor="middle">初期中心</text></g></svg>';
}
export function hemisphereComparison(fixed,moving){
 return '離脱高さ（同じ初速）：固定 '+f(fixed.R*fixed.c)+' m / 可動 '+f(moving.R*moving.c)+' m';
}

export function hemisphereAnimation(a){
 const p=hemisphereParams(a.params),moving=hemisphereMovingParams({...a.params,q:.5});
 return '<section class="animation" aria-label="固定半球と可動半球の離脱" data-animation-kind="hemisphere-release" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>固定半球と可動半球の離脱</h4><p>'+esc(a.learningGoal)+'</p><div data-hemisphere-device>'+hemisphereDevice(p,0)+'</div><div class="controls"><label>半球 <select data-hemisphere-mode><option value="fixed">固定</option><option value="moving">可動</option></select></label><label>質量比 M/m <select data-hemisphere-ratio><option value="1" selected>1</option><option value="3">3</option><option value="9">9</option></select></label><label>初速の二乗比 β <select data-hemisphere-beta><option value="0.05">0.05</option><option value="0.078125">5/64</option><option value="0.25" selected>0.25</option><option value="0.60">0.60</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><button type="button" data-hemisphere-release>離脱点</button><label class="slider-label">経過時間の割合 <input data-time type="range" min="0" max="1" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(hemisphereOutput(p,0))+'</output><p data-hemisphere-compare>'+esc(hemisphereComparison(p,moving))+'</p><div data-hemisphere-graph>'+hemisphereGraph(p,0)+'</div><p class="caption">'+esc(a.caption)+'</p></section>';
}
