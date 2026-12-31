export function resonanceParams(p){
 if(!['f','c0','duration','maxTemp'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.t0)||p.t0<=-273||p.maxTemp<p.t0||!Number.isFinite(p.e0)||p.e0<0||p.e0>=p.c0/(4*p.f))throw new RangeError('resonance parameters');
 return {...p,C:p.c0*p.c0/(273+p.t0)};
}
export function resonanceState(p,t,e){
 if(!Number.isFinite(t)||t<=-273||!Number.isFinite(e)||e<0)throw new RangeError('temperature or end correction');
 const T=t+273,c=Math.sqrt(p.C*T),lambda=c/p.f,d=lambda/2,L1=lambda/4-e,L2=3*lambda/4-e;
 if(L1<=0)throw new RangeError('first resonance must be positive');
 return {t,T,e,c,lambda,d,L1,L2,d2:d*d};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function resonanceOutput(s){return '温度 = '+s.t.toFixed(1)+' ℃ / 音速 = '+s.c.toFixed(2)+' m/s / L₁ = '+s.L1.toFixed(4)+' m / L₂ = '+s.L2.toFixed(4)+' m / 間隔 = '+s.d.toFixed(4)+' m / d² = '+s.d2.toFixed(6)+' m²';}
export function resonanceGraphic(p,s){
 const span=3*Math.sqrt(p.C*(273+p.maxTemp))/(4*p.f),k=255/span,X=x=>42+k*x,fmt=x=>x.toFixed(2);
 const row=(L,n,y)=>{
  const end=X(L),open=X(-s.e),eff=L+s.e;
  const curve=sign=>Array.from({length:101},(_,i)=>{const x=-s.e+eff*i/100,z=sign*17*Math.cos((2*n-1)*Math.PI*i/200);return(i?'L':'M')+fmt(X(x))+' '+fmt(y+z)}).join(' ');
  return '<path d="M42 '+(y-19)+'H'+fmt(end)+'V'+(y+19)+'H42" fill="#edf5f8" stroke="#344658"/><path d="M'+fmt(open)+' '+(y-24)+'V'+(y+24)+'" stroke="#697986" stroke-dasharray="3 2"/><path d="'+curve(1)+' '+curve(-1)+'" fill="none" stroke="#236b99" stroke-width="1.8"/><path data-resonance-piston="'+n+'" d="M'+fmt(end)+' '+(y-19)+'V'+(y+19)+'" stroke="#344658" stroke-width="4"/><text x="42" y="'+(y-29)+'">第'+n+'共鳴</text>';
 };
 const x1=X(s.L1),x2=X(s.L2);
 return '<svg viewBox="0 0 340 226" role="img" aria-label="固定振動数の第1第2共鳴位置と共鳴間隔を比較"><g font-size="13" fill="#263746">'+row(s.L1,1,58)+row(s.L2,2,139)+'<path data-resonance-gap d="M'+fmt(x1)+' 177V187H'+fmt(x2)+'V177" stroke="#a64b21" stroke-width="2" fill="none"/><text x="'+fmt((x1+x2)/2)+'" y="203" text-anchor="middle">間隔 <tspan class="svg-math-label">d</tspan></text><text x="42" y="221">左：開口端　右：閉端　破線：有効端</text></g></svg>';
}
export function resonanceAnimation(a){
 const p=resonanceParams(a.params),s=resonanceState(p,p.t0,p.e0);
 return '<section class="animation" data-animation-kind="thermal-resonance" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="温度と共鳴間隔"><h4>同じ音源で管長を比較</h4><figure><div data-resonance-graphic>'+resonanceGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">温度 (℃) <input data-time type="range" min="0" max="'+p.maxTemp+'" step="0.1" value="'+p.t0+'"></label><label>補正 e (m) <select data-resonance-e><option value="0.01" selected>0.010</option><option value="0.015">0.015</option></select></label><button type="button" data-resonance-forty>40 ℃</button></div><output data-state aria-live="off">'+esc(resonanceOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
