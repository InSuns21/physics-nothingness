// SI units: points are [current A, voltage V]. Never extrapolate.
export function loadParams(p){
 if(!Number.isFinite(p.E)||p.E<=0||!Number.isFinite(p.r)||p.r<0||!Number.isFinite(p.minR)||!Number.isFinite(p.maxR)||!Number.isFinite(p.initialR)||p.minR<=0||p.maxR<=p.minR||p.initialR<p.minR||p.initialR>p.maxR||!Number.isFinite(p.duration)||p.duration<=0||!Array.isArray(p.points)||p.points.length<2||p.points.some((x,j)=>!Array.isArray(x)||x.length!==2||!x.every(Number.isFinite)||x.some(v=>v<0)||(j>0&&(x[0]<=p.points[j-1][0]||x[1]<=p.points[j-1][1]))))throw new RangeError('load parameters');
 return p;
}
export function loadState(p,R){
 if(!Number.isFinite(R)||R<p.minR||R>p.maxR)throw new RangeError('resistance');
 const s=p.r+R;
 for(let j=1;j<p.points.length;j++){
  const [i0,v0]=p.points[j-1],[i1,v1]=p.points[j];
  const a=(v1-v0)/(i1-i0),c=v0-a*i0;
  const I=(p.E-c)/(s+a);
  if(I>=i0-1e-12&&I<=i1+1e-12){
   const V=p.E-s*I;
   return {R,I,V,P:V*I,external:R*I*I,internal:p.r*I*I,source:p.E*I};
  }
 }
 throw new RangeError('no intersection in measured domain');
}
export function loadOutput(s){return 'R = '+s.R.toFixed(1)+' Ω / I = '+s.I.toFixed(3)+' A / V = '+s.V.toFixed(2)+' V / 素子の電力 = '+s.P.toFixed(3)+' W';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function loadGraphic(p,R){
 const s=loadState(p,R),maxV=Math.max(p.E,p.points.at(-1)[1]),maxI=Math.max(p.E/(p.r+p.minR),p.points.at(-1)[0]);
 const X=v=>55+300*v/maxV,Y=i=>225-180*i/maxI;
 const ticks=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n)).join('');
 return '<svg viewBox="0 0 390 270" role="img" aria-label="素子特性と負荷線の交点。横軸電圧、縦軸電流。"><g font-size="13" fill="#263746"><path d="M55 35V225H365" fill="none" stroke="#435462"/><text x="12" y="24">I (A)</text><text x="365" y="260" text-anchor="end">V (V)</text>'+ticks(5,t=>'<path d="M'+X(maxV*t)+' 225v4" stroke="#435462"/><text x="'+X(maxV*t)+'" y="243" text-anchor="middle">'+(maxV*t).toFixed(0)+'</text>')+ticks(6,t=>'<path d="M55 '+Y(maxI*t)+'H355" stroke="#b9c4cb" stroke-dasharray="3 4"/><text x="47" y="'+(Y(maxI*t)+4)+'" text-anchor="end">'+(maxI*t).toFixed(1)+'</text>')+'<polyline points="'+p.points.map(([i,v])=>X(v)+','+Y(i)).join(' ')+'" fill="none" stroke="#195f99" stroke-width="2.5"/><path data-load-line d="M55 '+Y(p.E/(p.r+R))+'L'+X(p.E)+' 225" stroke="#a64b21" stroke-width="2.5" fill="none"/><path d="M55 '+Y(s.I)+'H'+X(s.V)+'V225" stroke="#a64b21" stroke-dasharray="4 3" fill="none"/><circle data-load-point cx="'+X(s.V)+'" cy="'+Y(s.I)+'" r="5" fill="#a64b21" stroke="white"/><text x="60" y="16" fill="#195f99">青：素子X</text><text x="355" y="16" text-anchor="end" fill="#a64b21">橙：負荷線</text></g></svg>';
}
export function loadAnimation(a){
 const p=loadParams(a.params),R=p.initialR;
 return '<section class="animation" data-animation-kind="dc-load-line" data-animation="'+esc(JSON.stringify(p))+'" aria-label="外部抵抗と動作点"><h4>抵抗と動作点</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-load-graphic>'+loadGraphic(p,R)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">外部抵抗 (Ω) <input data-time type="range" min="'+p.minR+'" max="'+p.maxR+'" step="0.1" value="'+R+'"></label></div><output data-state aria-live="off">'+esc(loadOutput(loadState(p,R)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
