const positive=v=>Number.isFinite(v)&&v>0;
export function seriesParams(p){
  for(const k of ['m1','m2','k1','k2','J','D'])if(!positive(p[k]))throw new RangeError(k);
  if(!Number.isFinite(p.V0)||p.V0<0)throw new RangeError('V0');
  const M=p.m1+p.m2,K=1/(1/p.k1+1/p.k2),V=p.V0+p.J/M,w=p.J/p.m2,omega=Math.sqrt(K*(1/p.m1+1/p.m2)),T=2*Math.PI/omega,A=w/omega;
  if(p.D<=A)throw new RangeError('contact');
  return {...p,M,K,V,w,omega,T,A,mu:p.m1*p.m2/M};
}
export function seriesState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.T+1e-10)throw new RangeError('time');
  const x=p.A*Math.sin(p.omega*t),w=p.w*Math.cos(p.omega*t),x1=p.K*x/p.k1,x2=p.K*x/p.k2;
  const v1=p.V-p.m2/p.M*w,v2=p.V+p.m1/p.M*w,q1=p.V*t-p.m2/p.M*x,q2=p.D+p.V*t+p.m1/p.M*x;
  return {t,x,x1,x2,w,v1,v2,q1,q2,X:(p.m1*q1+p.m2*q2)/p.M,F1:p.k1*x1,F2:p.k2*x2,P:p.m1*v1+p.m2*v2,U:(p.k1*x1*x1+p.k2*x2*x2)/2,Eint:p.mu*w*w/2+p.K*x*x/2,E:p.m1*v1*v1/2+p.m2*v2*v2/2+(p.k1*x1*x1+p.k2*x2*x2)/2};
}
const fmt=x=>(Math.abs(x)<.0005?0:x).toFixed(3);
function spring(a,b){let d='M'+fmt(a)+' 92';for(let i=1;i<=12;i++)d+='L'+fmt(a+(b-a)*i/13)+' '+(92+(i%2?5:-5));return '<path d="'+d+'L'+fmt(b)+' 92" fill="none" stroke="#435462" stroke-width="1.8"/>';}
function cart(x,i){return '<g data-series-cart transform="translate('+fmt(x)+' 0)"><rect x="-13" y="78" width="26" height="22" rx="2" fill="#e4edf3" stroke="#435462"/><circle cx="-7" cy="105" r="5" fill="#cbd5e1" stroke="#435462"/><circle cx="7" cy="105" r="5" fill="#cbd5e1" stroke="#435462"/><text x="0" y="72" text-anchor="middle" font-size="13">m'+i+'</text></g>';}
export function seriesGraphic(p,t,frame='ground'){
  if(!['ground','cm'].includes(frame))throw new RangeError('frame');
  const s=seriesState(p,t),scale=Math.min(75,310/(p.D+p.V*p.T+p.A)),offset=frame==='cm'?p.V*t:0,X=q=>60+scale*(q-offset),left=X(s.q1)+13,right=X(s.q2)-13;
  const L=p.D*scale-26,joint=left+L/2+scale*s.x1;
  const center=X(s.X);
  return '<svg viewBox="0 0 440 155" role="img" aria-label="二台車、直列ばね、重心の解析解"><path d="M15 110H425" stroke="#435462" stroke-width="2"/><path d="M'+fmt(center)+' 32V114" stroke="#a4521c" stroke-dasharray="4 4"/><text x="'+fmt(center)+'" y="24" text-anchor="middle" fill="#a4521c" font-size="12">重心</text>'+spring(left,joint)+spring(joint,right)+'<circle cx="'+fmt(joint)+'" cy="92" r="3" fill="#435462"/>'+cart(X(s.q1),1)+cart(X(s.q2),2)+'<text x="20" y="143" font-size="12">'+(frame==='cm'?'重心に追随する座標':'地上の固定座標')+'</text><path d="M350 135H420l-6-4m6 4-6 4" stroke="#435462" fill="none"/></svg>';
}
export function seriesOutput(s){return 't = '+fmt(s.t)+' s / 全伸び '+fmt(s.x)+' m / ばね1 '+fmt(s.x1)+' m / ばね2 '+fmt(s.x2)+' m / ばねの弾性エネルギー '+fmt(s.U)+' J / 内部エネルギー '+fmt(s.Eint)+' J';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function seriesAnimation(a){const p=seriesParams(a.params);return '<section class="animation" data-animation-kind="series-impulse" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="直列ばねの相対振動"><h4>並進と相対振動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-series-graphic>'+seriesGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>座標系 <select data-trial><option value="ground">地上</option><option value="cm">重心に追随</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-peak type="button">最大伸び</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="'+p.T+'" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(seriesOutput(seriesState(p,0)))+'</output></section>';}
