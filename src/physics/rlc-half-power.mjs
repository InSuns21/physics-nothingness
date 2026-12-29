// All inputs are SI; x=t/T is the fraction of a steady-state period.
export function rlcParams(p){
 if(!['V','L','C','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Array.isArray(p.resistances)||!p.resistances.length||!p.resistances.every(r=>Number.isFinite(r)&&r>0)||!Array.isArray(p.frequencies)||!p.frequencies.length||!p.frequencies.every(w=>Number.isFinite(w)&&w>0))throw new RangeError('params');
 return {...p,w0:1/Math.sqrt(p.L*p.C)};
}
export function rlcPower(p,R,w){
 if(!Number.isFinite(R)||R<=0||!Number.isFinite(w)||w<0)throw new RangeError('power');
 return w===0?0:R*p.V**2/(R**2+(w*p.L-1/(w*p.C))**2);
}
export function rlcBand(p,R){
 const d=R/p.L,s=Math.hypot(d,2*p.w0),high=(s+d)/2;
 return {low:p.w0**2/high,high,width:d};
}
export function rlcState(p,R,w,x){
 if(!p.resistances.includes(R)||!p.frequencies.includes(w)||!Number.isFinite(x)||x<0||x>1)throw new RangeError('state');
 const X=w*p.L-1/(w*p.C),Z=Math.hypot(R,X),I=p.V/Z,phi=Math.atan2(X,R),t=x*2*Math.PI/w;
 return {x,t,I,phi,P:rlcPower(p,R,w),v:Math.SQRT2*p.V*Math.sin(2*Math.PI*x),i:Math.SQRT2*I*Math.sin(2*Math.PI*x-phi)};
}
export function rlcOutput(s){
 return 't = '+(s.t*1000).toFixed(1)+' ms / I = '+s.I.toFixed(3)+' A（実効値） / 平均電力 = '+s.P.toFixed(2)+' W / 位相差（電圧−電流） = '+(s.phi*180/Math.PI).toFixed(1)+'°';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rlcGraphic(p,R,w,x){
 const s=rlcState(p,R,w,x),maxW=Math.max(4*p.w0,...p.frequencies,...p.resistances.map(r=>rlcBand(p,r).high*1.25)),maxP=p.V**2/Math.min(...p.resistances),maxI=p.V/Math.min(...p.resistances);
 const X=w=>64+296*w/maxW,Y=P=>157-106*P/maxP,tx=t=>64+296*t,vy=v=>252-55*v/(Math.SQRT2*p.V),iy=i=>252-55*i/(Math.SQRT2*maxI);
 const curve=(n,fn)=>Array.from({length:n+1},(_,j)=>(j?'L':'M')+fn(j/n).map(v=>v.toFixed(2)).join(' ')).join('');
 const band=rlcBand(p,R),half=p.V**2/(2*R);
 const textStyle='font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"';
 return '<svg viewBox="0 0 400 365" role="img" aria-label="角周波数と平均電力のグラフ、および定常状態の電源電圧と電流の波形"><g '+textStyle+'><path d="M64 40V157H360M64 195V310M64 252H360" fill="none" stroke="#435462" stroke-width="1.5"/><text x="64" y="24">平均電力 (W)</text><text x="57" y="56" text-anchor="end">'+maxP.toFixed(1)+'</text><text x="57" y="161" text-anchor="end">0</text><text x="64" y="174" text-anchor="middle">0</text><text x="360" y="174" text-anchor="end">ω (rad/s)</text><text x="'+X(p.w0)+'" y="174" text-anchor="middle">'+p.w0.toFixed(0)+'</text><path d="M64 '+Y(half)+'H360M'+X(band.low)+' '+Y(half)+'V157M'+X(band.high)+' '+Y(half)+'V157" fill="none" stroke="#8797a6" stroke-dasharray="4 3"/><path d="'+curve(200,t=>[X(maxW*t),Y(rlcPower(p,R,maxW*t))])+'" fill="none" stroke="#195f99" stroke-width="2.5"/><circle data-rlc-power cx="'+X(w)+'" cy="'+Y(s.P)+'" r="5" fill="#195f99" stroke="white"/><text x="64" y="188" fill="#195f99">青：電源電圧</text><text x="360" y="188" text-anchor="end" fill="#a64b21">橙：電流</text><text x="57" y="201" text-anchor="end">＋</text><text x="57" y="256" text-anchor="end">0</text><text x="57" y="307" text-anchor="end">−</text><path d="'+curve(100,t=>[tx(t),vy(rlcState(p,R,w,t).v)])+'" fill="none" stroke="#195f99" stroke-width="2.2"/><path d="'+curve(100,t=>[tx(t),iy(rlcState(p,R,w,t).i)])+'" fill="none" stroke="#a64b21" stroke-width="2.2"/><path d="M'+tx(x)+' 195V310" stroke="#8797a6" stroke-dasharray="4 3"/><circle cx="'+tx(x)+'" cy="'+vy(s.v)+'" r="4" fill="#195f99" stroke="white"/><circle cx="'+tx(x)+'" cy="'+iy(s.i)+'" r="4" fill="#a64b21" stroke="white"/><text x="64" y="325">0</text><text x="360" y="325" text-anchor="end">'+(2000*Math.PI/w).toFixed(1)+' ms</text><text x="200" y="347" text-anchor="middle">電圧 ±'+(Math.SQRT2*p.V).toFixed(2)+' V / 電流 ±'+(Math.SQRT2*maxI).toFixed(3)+' A</text></g></svg>';
}
export function rlcAnimation(a){
 const p=rlcParams(a.params),R=p.resistances[0],w=p.frequencies[0];
 const opts=(arr,unit)=>arr.map(v=>'<option value="'+v+'">'+v+' '+unit+'</option>').join('');
 return '<section class="animation" data-animation-kind="rlc-half-power" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="直列RLCの定常波形と半電力点"><h4>平均電力と位相</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-rlc-graphic>'+rlcGraphic(p,R,w,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>抵抗 <select data-resistance>'+opts(p.resistances,'Ω')+'</select></label><label>角周波数 <select data-frequency>'+opts(p.frequencies,'rad/s')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">周期内の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rlcOutput(rlcState(p,R,w,0)))+'</output></section>';
}
