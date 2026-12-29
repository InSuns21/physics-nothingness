const positive=(v)=>Number.isFinite(v)&&v>0;
export function springDropParams(p,mode='series'){
  for(const k of ['m','g','k1','k2','limit1','limit2'])if(!positive(p[k]))throw new RangeError(k);
  if(!['series','parallel'].includes(mode))throw new RangeError('mode');
  const {m,g,k1,k2,limit1,limit2}=p,series=mode==='series';
  const K=series?1/(1/k1+1/k2):k1+k2,limit=series?Math.min(limit1,limit2)/K:Math.min(limit1/k1,limit2/k2);
  const h=K*limit**2/(2*m*g)-limit;
  if(h<0)throw new RangeError('no nonnegative allowed height');
  const contact=Math.sqrt(2*h/g),v0=g*contact,omega=Math.sqrt(K/m),eq=m*g/K;
  const total=contact+(Math.PI-Math.atan2(v0,eq*omega))/omega;
  return {...p,mode,K,limit,h,contact,v0,omega,eq,total};
}
export function springDropState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.total+1e-10)throw new RangeError('time');
  const u=Math.max(0,t-p.contact),x=t<p.contact?0:p.eq*(1-Math.cos(p.omega*u))+p.v0/p.omega*Math.sin(p.omega*u);
  const y=t<p.contact?p.g*t*t/2-p.h:x,v=t<p.contact?p.g*t:p.eq*p.omega*Math.sin(p.omega*u)+p.v0*Math.cos(p.omega*u);
  const x1=p.mode==='series'?p.K*x/p.k1:x,x2=p.mode==='series'?p.K*x/p.k2:x;
  return {t,x,y,v,x1,x2,F1:p.k1*x1,F2:p.k2*x2,F:p.K*x,E:p.m*v*v/2-p.m*p.g*y+(p.k1*x1*x1+p.k2*x2*x2)/2};
}
const n=x=>x.toFixed(3);
function spring(x,y1,y2){
  let d='M'+x+' '+n(y1)+'L'+x+' '+n(y1+4);
  for(let i=0;i<12;i++)d+='L'+(x+(i%2===0?-8:8))+' '+n(y1+4+(y2-y1-8)*(i+1)/13);
  return '<path d="'+d+'L'+x+' '+n(y2-4)+'L'+x+' '+n(y2)+'" stroke="#435462" stroke-width="2" fill="none"/>';
}
export function springDropGraphic(p,t){
  const s=springDropState(p,t),scale=200,base=230,series=p.mode==='series',natural=series?.6:.3,top=base-scale*natural,plate=top+scale*s.x,block=top+scale*s.y;
  const middle=base-scale*(.3-s.x2);
  let svg='<svg viewBox="0 0 400 270" role="img" aria-label="おもり・支持台・ばねの圧縮と接触"><path d="M20 242H380" stroke="#435462" stroke-width="2"/><rect x="100" y="230" width="200" height="12" fill="#cbd5e1" stroke="#435462"/><path d="M92 '+n(top)+'H308" stroke="#84909a" stroke-dasharray="4 4"/><text x="310" y="'+n(top-4)+'" font-size="12">自然長位置</text>';
  if(series)svg+=spring(200,plate+4,middle)+spring(200,middle+4,base)+'<rect x="174" y="'+n(middle)+'" width="52" height="4" fill="#cbd5e1" stroke="#435462"/><text x="225" y="'+n((plate+middle)/2)+'">k₁</text><text x="225" y="'+n((middle+base)/2)+'">k₂</text>';
  else svg+=spring(165,plate+4,base)+spring(235,plate+4,base)+'<text x="143" y="'+n((plate+base)/2)+'">k₁</text><text x="253" y="'+n((plate+base)/2)+'">k₂</text>';
  svg+='<rect x="140" y="'+n(plate)+'" width="120" height="4" fill="#cbd5e1" stroke="#435462"/><rect data-spring-mass x="180" y="'+n(block-26)+'" width="40" height="26" rx="3" fill="#ecd5b5" stroke="#435462"/><text x="200" y="'+n(block-9)+'" text-anchor="middle">m</text><text x="300" y="259" font-size="13">床・支持台</text></svg>';
  const X=x=>45+305*x/p.limit,Y=F=>150-115*F/(p.K*p.limit);
  return svg+'<svg viewBox="0 0 400 200" role="img" aria-label="合力と圧縮量グラフ、現在の状態"><path d="M45 22V150H365" stroke="#435462" fill="none"/><path d="M45 150L350 35" stroke="#235b82" stroke-width="2.5"/><path d="M350 35V150M45 35H350" stroke="#84909a" stroke-dasharray="4 4" fill="none"/><circle data-spring-force cx="'+n(X(s.x))+'" cy="'+n(Y(s.F))+'" r="4.5" fill="#9b4d19"/><g font-size="13"><text x="10" y="18">F (N)</text><text x="36" y="154" text-anchor="end">0</text><text x="36" y="39" text-anchor="end">'+(p.K*p.limit).toFixed(0)+'</text><text x="350" y="168" text-anchor="middle">'+p.limit.toFixed(3)+'</text><text x="375" y="190" text-anchor="end">x (m)</text><text x="345" y="25" text-anchor="end">許容上限</text></g></svg>';
}
export function springDropOutput(s){return '経過時間 '+s.t.toFixed(3)+' s / 圧縮 '+s.x.toFixed(3)+' m / ばね1 '+s.F1.toFixed(2)+' N / ばね2 '+s.F2.toFixed(2)+' N / 合力 '+s.F.toFixed(2)+' N';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function springDropAnimation(a){const p=springDropParams(a.params);
return '<section class="animation" data-animation-kind="spring-drop" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばねの落下圧縮"><h4>落下から最大圧縮まで</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-spring-graphic>'+springDropGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>接続 <select data-trial><option value="series">直列</option><option value="parallel">並列</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-peak type="button">最大圧縮</button><label class="slider-label">経過時間（s） <input data-time type="range" min="0" max="'+p.total+'" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(springDropOutput(springDropState(p,0)))+'</output></section>';}
