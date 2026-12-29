// x is time divided by period; all physical values SI.
export function rectifierParams(p){
  if(!(Number.isFinite(p.V0)&&p.V0>0&&Number.isFinite(p.T)&&p.T>0&&Number.isFinite(p.duration)&&p.duration>0&&Array.isArray(p.resistances)&&p.resistances.length>0&&p.resistances.every(r=>Number.isFinite(r)&&r>0)))throw new RangeError('params');
  return {...p};
}
export function rectifierState(p,mode,R,x){
  if(!['direct','half','full'].includes(mode)||!p.resistances.includes(R)||!Number.isFinite(x)||x<0||x>1)throw new RangeError('state');
  const th=2*Math.PI*x,s=Math.abs(Math.sin(th))<1e-12?0:Math.sin(th);
  const v=p.V0*s,i=p.V0/R*(mode==='direct'?s:mode==='half'?Math.max(0,s):Math.abs(s));
  const u=mode==='half'?Math.min(th,Math.PI):th;
  const heat=p.V0**2*p.T/(2*Math.PI*R)*(u/2-Math.sin(2*u)/4);
  const q=p.V0*p.T/(2*Math.PI*R)*(mode==='direct'?1-Math.cos(th):mode==='half'?1-Math.cos(u):th<=Math.PI?1-Math.cos(th):3+Math.cos(th));
  return {x,t:x*p.T,v,i,P:R*i*i,heat,q};
}
export function rectifierOutput(s){return 't = '+(s.t*1000).toFixed(1)+' ms / i = '+s.i.toFixed(3)+' A / 電力 = '+s.P.toFixed(2)+' W / 熱 = '+(s.heat*1000).toFixed(1)+' mJ / 電荷 = '+(s.q*1000).toFixed(2)+' mC';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rectifierGraphic(p,mode,R,x){
  const s=rectifierState(p,mode,R,x),I=p.V0/Math.min(...p.resistances),maxQ=p.V0**2*p.T/(2*Math.min(...p.resistances)),gx=t=>60+285*t,iy=i=>103-62*i/I,qy=q=>287-100*q/maxQ;
  const curve=(get,map)=>Array.from({length:101},(_,j)=>{const t=j/100;return (j?'L':'M')+gx(t)+' '+map(get(rectifierState(p,mode,R,t)));}).join('');
  const conducting=s.i===0?'電流なし':mode==='full'?(s.v>0?'D₁・D₄ が通電':'D₂・D₃ が通電'):mode==='half'?'ダイオード通電':s.i>0?'正方向':'負方向';
  return '<svg viewBox="0 0 400 330" role="img" aria-label="負荷電流と累積ジュール熱のグラフ。時刻に対応した点を示す。"><text x="60" y="17">電流 i (A)</text><path d="M60 30V174M60 103H345M60 177V287H345" stroke="#435462" fill="none"/><text x="52" y="45" text-anchor="end">'+I.toFixed(1)+'</text><text x="52" y="107" text-anchor="end">0</text><text x="52" y="169" text-anchor="end">−'+I.toFixed(1)+'</text><path d="'+curve(t=>t.i,iy)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><text x="200" y="185" text-anchor="middle">'+conducting+'</text><text x="60" y="205">熱 Q (mJ)</text><text x="52" y="191" text-anchor="end">'+(maxQ*1000).toFixed(0)+'</text><text x="52" y="291" text-anchor="end">0</text><path d="'+curve(t=>t.heat,qy)+'" stroke="#9b4d19" stroke-width="2.5" fill="none"/><path d="M'+gx(x)+' 30V174M'+gx(x)+' 190V287" stroke="#64748b" stroke-dasharray="4 3"/><circle data-rectifier-point cx="'+gx(x)+'" cy="'+iy(s.i)+'" r="4" fill="#195f99"/><circle cx="'+gx(x)+'" cy="'+qy(s.heat)+'" r="4" fill="#9b4d19"/><g text-anchor="middle"><text x="60" y="306">0</text><text x="202.5" y="306">'+(p.T*500).toFixed(0)+'</text><text x="345" y="306">'+(p.T*1000).toFixed(0)+'</text></g><text x="390" y="325" text-anchor="end">t (ms)</text></svg>';
}
export function rectifierAnimation(a){
  const p=rectifierParams(a.params),R=p.resistances[0];
  return '<section class="animation" data-animation-kind="rectifier-wave" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="整流回路の電流とジュール熱"><h4>電流波形と発熱</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-rectifier-graphic>'+rectifierGraphic(p,'direct',R,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>回路 <select data-trial><option value="direct">直結</option><option value="half">半波</option><option value="full">全波</option></select></label><label>抵抗 <select data-resistance>'+p.resistances.map(r=>'<option value="'+r+'">'+r+' Ω</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">周期内の進み具合<input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rectifierOutput(rectifierState(p,'direct',R,0)))+'</output></section>';
}
