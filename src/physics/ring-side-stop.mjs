// MEC-181: first ascent in a movable circular hole, with optional unilateral stop.
export function ringParams(p){
 const {M,m,R,g,mu,Ms}=p;
 if(![M,m,R,g,mu,Ms].every(x=>Number.isFinite(x)&&x>0)||mu*Ms<1.5*m-1e-12)throw new RangeError('ring parameters: stationary stopper required');
 return {...p,k:m/(M+m),u0:Math.sqrt(2*g*R)};
}
export function ringSpeed(p,phase,phi){
 const c=Math.cos(phi),{k,u0}=p;
 if(phase==='fixed')return u0*Math.sqrt(Math.max(0,c));
 return u0*Math.sqrt(Math.max(0,c-(phase==='released'?k:0))/(1-k*c*c));
}
export function ringSample(p,phase,phi,t,tb=0){
 const {M,m,R,g,k,u0}=p, w=ringSpeed(p,phase,phi),s=Math.sin(phi),c=Math.cos(phi);
 const C=phase==='released'?k*u0:0,V=phase==='fixed'?0:C-k*w*c;
 const X=phase==='fixed'?0:phase==='free'?-k*R*(s+1):C*(t-tb)-k*R*s;
 const N=phase==='fixed'?3*m*g*c:m*(g*c+w*w/R)/(1+(m/M)*s*s);
 const F=phase==='fixed'?Math.max(0,-N*s):0;
 const vx=V+w*c,vy=w*s;
 return {phase,phi,t,X,w,V,N,F,vx,vy,h:R*(1-c),momentum:M*V+m*vx,energy:.5*M*V*V+.5*m*(vx*vx+vy*vy)+m*g*R*(1-c)};
}
// Midpoint quadrature in a cosine-spaced angle parameter removes the endpoint
// square-root singularity in dt=R dphi/w. Endpoints use the analytical angle.
export function ringTrajectory(p,mode,n=1200){
 if(!['free','stop'].includes(mode)||!Number.isInteger(n)||n<20)throw new RangeError('trajectory');
 const states=[];let t=0,tb=0;
 function segment(phase,a,b){
  const angle=s=>a+(b-a)*(1-Math.cos(Math.PI*s))/2;
  if(states.length===0)states.push(ringSample(p,phase,a,t,tb));
  for(let i=1;i<=n;i++){
   const s=(i-.5)/n,mid=angle(s),dphi=(b-a)*Math.PI*Math.sin(Math.PI*s)/2;
   t+=p.R*dphi/(n*ringSpeed(p,phase,mid));
   const z=ringSample(p,phase,angle(i/n),t,tb);
   if(i===n&&phase!=='fixed'){z.w=0;z.V=phase==='free'?0:p.k*p.u0;z.vx=z.V;z.vy=0;z.momentum=(p.M+p.m)*z.V;z.energy=.5*(p.M+p.m)*z.V*z.V+p.m*p.g*z.h;}
   states.push(z);
  }
 }
 if(mode==='free'){
  // Split at the bottom to make the exact passage accessible.
  // The bottom is not a turning point; use a separate single segment.
  segment('free',-Math.PI/2,Math.PI/2);
 }else{
  segment('fixed',-Math.PI/2,0);tb=t;
  segment('released',0,Math.acos(p.k));
 }
 return states;
}
export function ringState(states,f){
 const t=states.at(-1).t*Math.max(0,Math.min(1,f));let lo=0,hi=states.length-1;
 while(hi-lo>1){const mid=(lo+hi)>>1;if(states[mid].t<=t)lo=mid;else hi=mid;}
 return t-states[lo].t<=states[hi].t-t?states[lo]:states[hi];
}
const fmt=x=>(Math.abs(x)<.0005?0:x).toFixed(3);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function ringOutput(z,end=false){
 const phase=end?'反転点':z.phase==='fixed'?'接触・静止':z.phase==='released'?'ストッパーから離れた':'自由';
 return phase+' ／ 時刻 '+fmt(z.t)+' s ／ Pの変位 '+fmt(z.X)+' m ／ 高さ '+fmt(z.h)+' m ／ 水平運動量 '+fmt(z.momentum)+' kg·m/s ／ 荷重 '+fmt(z.F)+' N';
}
export function ringDevice(p,z,mode){
 const rr=58,sc=rr/p.R,initial=220,cy=104,cx=initial+z.X*sc,edge=cx-79,ballX=cx+rr*Math.sin(z.phi),ballY=cy+rr*Math.cos(z.phi);
 const stop=mode==='stop'?'<rect x="76" y="129" width="65" height="54" fill="#f2e3cd" stroke="#344454" stroke-width="1.8"/><path d="M78 184l-6 7m20-7l-6 7m20-7l-6 7m20-7l-6 7m20-7l-6 7" stroke="#344454"/><text x="108" y="158" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic">S</text>':'';
 return '<svg viewBox="0 0 420 218" role="img" aria-label="円孔を持つ物体と小球の地面基準の位置。試行Bには左側ストッパーを表示。"><path d="M15 183H405" stroke="#344454" stroke-width="2"/><path d="M220 21V183" stroke="#75818b" stroke-dasharray="4 4"/>'+stop+'<rect data-ring-block x="'+fmt(edge)+'" y="25" width="158" height="158" fill="#dce7ee" stroke="#344454" stroke-width="1.8"/><circle cx="'+fmt(cx)+'" cy="'+cy+'" r="'+rr+'" fill="white" stroke="#344454" stroke-width="1.8"/><path d="M'+fmt(cx)+' '+cy+'V162" stroke="#75818b" stroke-dasharray="4 3"/><circle data-ring-ball cx="'+fmt(ballX)+'" cy="'+fmt(ballY)+'" r="4" fill="#195f99"/><g font-size="13" fill="#263746"><text x="'+fmt(cx+59)+'" y="43" font-family="Times New Roman,serif" font-style="italic">P</text><text x="220" y="16" text-anchor="middle">初期中心</text><text x="220" y="207" text-anchor="middle">なめらかな床（Pの下）</text></g></svg>';
}
export function ringAnimation(a){
 const p=ringParams(a.params),z=ringTrajectory(p,'free')[0];
 return '<section class="animation" aria-label="円孔と片側ストッパー" data-animation-kind="ring-side-stop" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>ストッパーの有無を比較する</h4><p>'+esc(a.learningGoal)+'</p><div data-ring-device>'+ringDevice(p,z,'free')+'</div><div class="controls"><label>試行 <select data-ring-mode><option value="free">A：自由</option><option value="stop">B：片側ストッパー</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">経過時間<input type="range" data-time min="0" max="1" step="any" value="0"></label></div><p data-state aria-live="off">'+esc(ringOutput(z))+'</p><p>'+esc(a.caption)+'</p></section>';
}
