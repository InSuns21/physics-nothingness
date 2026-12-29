// Initial acceleration only: trajectories are approximated by constant acceleration over 10 s.
export function gravityGradient(GM,r,d,a0){
  if(![GM,r,d].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(a0)||a0<0)throw new RangeError('gravity parameters');
  const gA=GM/r**2,gB=GM/(r+d)**2;
  return {gA,gB,aA:gA+a0,aB:gB+a0,difference:gA-gB};
}
export function gradientInverse(d,aA,aB,a0){
  if(!Number.isFinite(d)||d<=0||![aA,aB,a0].every(Number.isFinite)||!(aA>aB&&aB>a0&&a0>=0))throw new RangeError('inverse parameters');
  const r=d/(Math.sqrt((aA-a0)/(aB-a0))-1);
  return {r,GM:(aA-a0)*r*r};
}
export function gradientParams(p){
  const {GM,r,d,a0,duration}=p;
  const g=gravityGradient(GM,r,d,a0);
  if(!Number.isFinite(duration)||duration<=0||duration>10||g.aA*duration**2/2/r>1e-3)throw new RangeError('short-time approximation');
  return {...p,...g};
}
export function gradientState(p,t,a0=p.a0){
  if(!Number.isFinite(t)||t<0||t>p.duration||!(a0===0||a0===p.a0))throw new RangeError('state');
  const g=gravityGradient(p.GM,p.r,p.d,a0),sA=g.aA*t*t/2,sB=g.aB*t*t/2;
  return {t,a0,...g,sA,sB,delta:g.difference*t*t/2};
}
const fmt=x=>Number(x.toFixed(3));
export function gradientMotionGraphic(p,t,a0=p.a0){
  const s=gradientState(p,t,a0),maxS=p.aA*p.duration**2/2,k=54/maxS;
  const xA=200-k*s.sA,xB=342-k*s.sB,ya=92;
  const arrow=(x,a,c)=>{const x2=x-38*a/p.aA;return '<path d="M'+fmt(x)+' '+ya+'H'+fmt(x2)+'l6 -4m-6 4 6 4" stroke="'+c+'" stroke-width="2" fill="none"/>';};
  const setup='<svg viewBox="0 0 420 174" role="img" aria-label="引力源と二球の位置。矢印は加速度。変位は拡大表示。"><circle cx="44" cy="92" r="22" fill="#e4edf3" stroke="#293941"/><text x="44" y="55" text-anchor="middle">O</text><path d="M67 92H384" stroke="#9ba5ae" stroke-dasharray="4 4"/><circle cx="200" cy="92" r="8" fill="none" stroke="#9ba5ae" stroke-dasharray="2 2"/><circle cx="342" cy="92" r="8" fill="none" stroke="#9ba5ae" stroke-dasharray="2 2"/>'+arrow(xA,s.aA,'#195f99')+arrow(xB,s.aB,'#9b4d19')+'<circle data-gradient-ball="A" cx="'+fmt(xA)+'" cy="92" r="7" fill="#195f99"/><circle data-gradient-ball="B" cx="'+fmt(xB)+'" cy="92" r="7" fill="#9b4d19"/><text x="'+fmt(xA)+'" y="76" text-anchor="middle">A</text><text x="'+fmt(xB)+'" y="76" text-anchor="middle">B</text><path d="M'+fmt(xA)+' 107V132M'+fmt(xB)+' 107V132M'+fmt(xA)+' 125H'+fmt(xB)+'" class="line thin"/><text x="'+fmt((xA+xB)/2)+'" y="145" text-anchor="middle">増加 '+s.delta.toFixed(1)+' m</text><text x="210" y="22" text-anchor="middle">変位拡大・矢印は加速度</text><text x="210" y="166" text-anchor="middle">破線の丸は初期位置</text></svg>';
  return setup;
}
export function gradientGraph(p,t,a0=p.a0){
  const s=gradientState(p,t,a0);
  const yMax=p.difference*p.duration**2/2,x=q=>48+330*q/p.duration,y=q=>182-150*q/yMax;
  const path=Array.from({length:41},(_,i)=>{const t=i*p.duration/40;return (i?'L':'M')+fmt(x(t))+' '+fmt(y(p.difference*t*t/2));}).join(' ');
  const graph='<svg viewBox="0 0 420 222" role="img" aria-label="横軸時刻、縦軸球間距離増加量。共通加速度によらない放物線。"><path d="M48 23V182H386" class="line thin"/><text x="10" y="15">Δd (m)</text><text x="381" y="211" text-anchor="end">t (s)</text><text x="40" y="198" text-anchor="end">0</text><text x="213" y="198" text-anchor="middle">'+p.duration/2+'</text><text x="378" y="198" text-anchor="middle">'+p.duration+'</text><text x="42" y="36" text-anchor="end">'+fmt(yMax)+'</text><text x="42" y="111" text-anchor="end">'+fmt(yMax/2)+'</text><path d="M48 32H378M48 107H378M213 32V182" stroke="#9ba5ae" stroke-dasharray="3 4" fill="none"/><path d="'+path+'" fill="none" stroke="#195f99" stroke-width="2.5"/><circle data-gradient-point cx="'+fmt(x(t))+'" cy="'+fmt(y(s.delta))+'" r="5" fill="#293941" stroke="white"/><text x="84" y="49">共通加速度を変えても同じ曲線</text></svg>';
  return graph;
}
// Retain a combined static rendering for callers that need both panels.
export function gradientGraphic(p,t,a0=p.a0){return gradientMotionGraphic(p,t,a0)+gradientGraph(p,t,a0);}
export function gradientOutput(s){return 't = '+s.t.toFixed(1)+' s / 共通加速度 '+s.a0.toFixed(1)+' m/s² / Aの変位 '+s.sA.toFixed(1)+' m / Bの変位 '+s.sB.toFixed(1)+' m / 間隔の増加 '+s.delta.toFixed(1)+' m';}
export function gradientAnimation(a){
  const p=gradientParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return '<section class="animation" data-animation-kind="gravity-gradient" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="重力勾配と球間距離"><h4>球間距離の変化</h4><p>'+esc(a.learningGoal)+'</p><div class="animation-focus"><figure class="animation-motion" data-gradient-graphic>'+gradientMotionGraphic(p,0)+'</figure><div class="controls"><label>共通加速度 <select data-common-accel><option value="'+p.a0+'">'+p.a0+' m/s²</option><option value="0">0 m/s²</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(gradientOutput(gradientState(p,0)))+'</output></div><figure class="animation-graph"><div data-gradient-graph>'+gradientGraph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
