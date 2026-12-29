// Piecewise analytic motion of a stepped float, starting at the step moving down.
export function steppedParams(p){
  if(!['rho','g','A1','A2','h','H','m','E0'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.A2<=p.A1||p.m>=p.rho*p.A1*p.h)throw new RangeError('stepped float parameters');
  const k1=p.rho*p.g*p.A1,k2=p.rho*p.g*p.A2,e1=p.m/(p.rho*p.A1),C=k1*p.h-p.m*p.g,e2=p.h-C/k2;
  const w1=Math.sqrt(k1/p.m),w2=Math.sqrt(k2/p.m),v0=Math.sqrt(2*p.E0/p.m);
  const R1=Math.hypot(p.h-e1,v0/w1),R2=Math.hypot(p.h-e2,v0/w2);
  const phi1=Math.atan2(v0/w1,p.h-e1),phi2=Math.atan2(v0/w2,p.h-e2);
  const tau2=2*phi2/w2,tau1=(2*Math.PI-2*phi1)/w1;
  const xmin=e1-R1,xmax=e2+R2;
  if(xmin<=0||xmax>=p.h+p.H)throw new RangeError('float end crosses surface');
  return {...p,k1,k2,e1,e2,C,w1,w2,v0,R1,R2,phi1,phi2,tau1,tau2,T:tau1+tau2,xmin,xmax};
}
export function steppedForce(p,x){
  return p.m*p.g-p.rho*p.g*(x<=p.h?p.A1*x:p.A1*p.h+p.A2*(x-p.h));
}
export function steppedPotential(p,x){
  const y=x-p.h;
  return x<=p.h?p.k1*(x-p.e1)**2/2:p.k1*(p.h-p.e1)**2/2+p.C*y+p.k2*y*y/2;
}
export function steppedState(p,u){
  if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('time fraction');
  const t=u*p.T,upper=t<=p.tau2;
  const phase=upper?p.w2*t-p.phi2:p.w1*(t-p.tau2)+p.phi1;
  const [e,A,w]=upper?[p.e2,p.R2,p.w2]:[p.e1,p.R1,p.w1];
  const x=e+A*Math.cos(phase),v=-A*w*Math.sin(phase),F=steppedForce(p,x),K=p.m*v*v/2,U=steppedPotential(p,x);
  return {t,x,v,F,K,U,E:K+U};
}
export function steppedOutput(s){return 't = '+s.t.toFixed(3)+' s / x = '+s.x.toFixed(3)+' m / v = '+s.v.toFixed(3)+' m/s / F = '+s.F.toFixed(3)+' N / 運動エネルギー = '+s.K.toFixed(4)+' J';}
export function steppedGraphic(p,s){
  const water=150,scale=77/p.h,bot=water+scale*s.x,step=bot-scale*p.h,top=step-scale*p.H;
  const tankTop=Math.min(17,water+scale*(p.xmin-p.h-p.H)-8),floor=Math.max(260,water+scale*p.xmax+12),height=floor+18;
  const w2=100,w1=w2*Math.sqrt(p.A1/p.A2),cx=177,l=cx-w2/2,r=cx+w2/2,a=cx-w1/2,b=cx+w1/2;
  return '<svg viewBox="0 '+Math.min(0,tankTop-8)+' 350 '+(height-Math.min(0,tankTop-8))+'" role="img" aria-label="水面と段差の位置が変化する浮体"><path d="M25 '+tankTop+'V'+floor+'H325V'+tankTop+'" fill="none" stroke="#344454" stroke-width="2"/><path d="M26 '+water+'H324V'+(floor-1)+'H26Z" fill="#e0eff8"/><path d="M26 '+water+'H324" stroke="#397eaa" stroke-width="2"/><path d="M'+l+' '+tankTop+'V'+(floor-1)+'M'+r+' '+tankTop+'V'+(floor-1)+'" stroke="#65798a" stroke-width="2.5"/><path data-float-body d="M'+l+' '+top+'H'+r+'V'+step+'H'+b+'V'+bot+'H'+a+'V'+step+'H'+l+'Z" fill="#f5e4ce" stroke="#344454" stroke-width="2"/><path d="M'+b+' '+bot+'H292M'+r+' '+step+'H263" stroke="#65798a" stroke-dasharray="4 3" fill="none"/><path d="M286 '+water+'V'+bot+'M280 '+water+'H292M280 '+bot+'H292" stroke="#344454" fill="none"/><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="34" y="'+(water-8)+'">水面</text><text x="263" y="'+(step-5)+'" text-anchor="end">段差</text><text x="296" y="'+((water+bot)/2+4)+'">x</text><text x="'+cx+'" y="'+((top+step)/2+5)+'" text-anchor="middle">浮体</text></g></svg>';
}
export function graphCoordinates(p,x,F){
  const maxX=p.h+Math.min(p.H,Math.max(p.xmax-p.h,p.h*.25)*1.5),hi=steppedForce(p,0),lo=steppedForce(p,maxX);
  return [48+275*x/maxX,20+130*(hi-F)/(hi-lo)];
}
export function steppedGraph(p,s){
  const maxX=p.h+Math.min(p.H,Math.max(p.xmax-p.h,p.h*.25)*1.5);
  const P=x=>graphCoordinates(p,x,steppedForce(p,x)),zero=graphCoordinates(p,0,0)[1],pt=P(s.x),path=[P(0),P(p.h),P(maxX)].map((a,i)=>(i?'L':'M')+a.join(' ')).join('');
  const ticks=[0,p.e1,p.h,maxX].map(x=>{const [a]=P(x);return '<path d="M'+a+' 150V156" stroke="#344454"/><text x="'+a+'" y="172" text-anchor="middle">'+x.toFixed(3).replace(/0$/,'')+'</text>';}).join('');
  return '<svg viewBox="0 0 355 196" role="img" aria-label="合力と深さの区分直線グラフ。青い点が現在の位置と合力を示す。"><path d="M48 15V150H330M48 '+zero+'H330" stroke="#344454" fill="none" stroke-width="1.2"/><path d="'+path+'" stroke="#195f99" fill="none" stroke-width="2.4"/><path d="M'+pt[0]+' '+pt[1]+'V150M48 '+pt[1]+'H'+pt[0]+'" stroke="#65798a" stroke-dasharray="4 3" fill="none"/><circle data-float-graph-point cx="'+pt[0]+'" cy="'+pt[1]+'" r="4" fill="#195f99" stroke="white"/><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="5" y="12">F (N)</text><text x="40" y="'+(zero+4)+'" text-anchor="end">0</text><text x="40" y="24" text-anchor="end">'+steppedForce(p,0).toFixed(1)+'</text><text x="40" y="154" text-anchor="end">'+steppedForce(p,maxX).toFixed(1)+'</text>'+ticks+'<text x="330" y="190" text-anchor="end">x (m)</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function steppedAnimation(a){
  const p=steppedParams(a.params),s=steppedState(p,0);
  return '<section class="animation animation-focus" data-animation-kind="stepped-float" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="段差を横切る浮体の振動"><h4>段差を横切る一周期</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-float-motion>'+steppedGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">周期内の時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(steppedOutput(s))+'</output><figure class="animation-graph"><div data-float-graph>'+steppedGraph(p,s)+'</div><figcaption>'+esc(a.caption)+' 一周期をゆっくり再生します。</figcaption></figure></section>';
}
