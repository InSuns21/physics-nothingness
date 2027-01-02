// Ideal rectangular field moving over independent contiguous closed loops. SI units.
export function slopeParams(p){
 for(const k of ['m','a','b','B','R','gSin','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p};
}
export function slopeState(raw,ratio,t){
 const p=slopeParams(raw);
 if(!Number.isFinite(ratio)||ratio<=0||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('state');
 const R=p.R*ratio,C=2*p.B**2*p.a**2/R,T=p.m/C,V=p.gSin*T;
 const v=-V*Math.expm1(-t/T),x=V*t-T*v,I=p.B*p.a*v/R,P=2*I**2*R;
 return {R,C,T,V,t,v,x,I,P,F:-C*v,phase:((x/p.b+.5)%1+1)%1};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function slopeGraphic(s){
 const width=76, left=180, base=left-s.phase*width;
 let coils='';
 for(let j=-3;j<=3;j++){
  const x=base+j*width,active=j===0||j===1;
  coils+='<rect x="'+x+'" y="42" width="'+width+'" height="54" fill="'+(active?'#e5edf4':'#fff')+'" stroke="#536575" stroke-width="1.5"/>';
 }
 // Fixed magnet viewport; track translates. Its left edge is offset phase from rear loop.
 const arrows=s.v>0?[0,1].map(j=>{const cx=base+(j+.5)*width,sign=j===0?1:-1,end=cx+sign*13,start=cx-sign*13;return '<path d="M'+start+' 42H'+end+'l'+(-sign*5)+' -4m'+(sign*5)+' 4l'+(-sign*5)+' 4" stroke="#a64b21" stroke-width="2.5" fill="none"/>';}).join(''):'';
 return '<svg viewBox="0 0 436 136" role="img" aria-label="磁石の下に独立コイルが連続し、磁石と重なる2回路が移り変わる。"><defs><clipPath id="em268-track-clip"><rect x="16" y="35" width="404" height="68"/></clipPath></defs><g clip-path="url(#em268-track-clip)"><path d="M16 35H420M16 103H420" stroke="#8795a0" stroke-width="4"/>'+coils+'<rect x="'+left+'" y="42" width="'+width+'" height="54" fill="#aac9df" fill-opacity=".8" stroke="#17678d" stroke-width="2"/>'+arrows+'</g><g font-size="14" fill="#263746" text-anchor="middle"><text x="218" y="24">磁石に追従する視点</text><text x="218" y="76">磁石</text><text x="218" y="126">斜面下向き →</text></g></svg>';
}
export function slopeGraph(p,s){
 const X=t=>48+310*t/p.duration,Y=v=>133-108*v/(p.gSin*p.m*p.R*2/(2*p.B**2*p.a**2));
 const d=Array.from({length:81},(_,i)=>{const t=p.duration*i/80;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(slopeState(p,s.R/p.R,t).v).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 380 176" role="img" aria-label="時刻と速度のグラフ。終端速度は水平破線。"><path d="M48 18V133H358" stroke="#536575" fill="none"/><path d="M48 '+Y(s.V)+'H358" stroke="#8795a0" stroke-dasharray="5 4"/><path d="'+d+'" stroke="#17678d" stroke-width="2.5" fill="none"/><circle cx="'+X(s.t)+'" cy="'+Y(s.v)+'" r="4" fill="#17678d"/><g fill="#263746" font-size="13"><text x="10" y="16">速度</text><text x="48" y="151">0</text><text x="358" y="151" text-anchor="end">'+p.duration+' s</text><text x="44" y="'+(Y(s.V)-5)+'" text-anchor="end">'+s.V.toFixed(2)+'</text><text x="203" y="170" text-anchor="middle">時刻</text></g></svg>';
}
export function slopeOutput(s){return '時刻 '+s.t.toFixed(3)+' s ／ 速度 '+s.v.toFixed(3)+' m/s ／ 終端速度 '+s.V.toFixed(2)+' m/s ／ 緩和時間 '+s.T.toFixed(2)+' s ／ 移動距離 '+s.x.toFixed(3)+' m ／ 発熱率 '+s.P.toFixed(4)+' W';}
export function slopeAnimation(a){
 const p=slopeParams(a.params),s=slopeState(p,1,0);
 return '<section class="animation animation-focus" data-animation-kind="em-268-slope" data-animation="'+esc(JSON.stringify(p))+'"><h4>磁石の滑走と速度</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-device>'+slopeGraphic(s)+'</div></figure><div class="controls"><label>抵抗 <select data-resistance><option value="1">R</option><option value="2">2R</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(slopeOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+slopeGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
