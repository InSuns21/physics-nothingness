// EM-006: clockwise quarter-sector loop, field in right half-plane, SI units.
const h=Math.PI/2, turn=4*h;
export function sectorParams(p){
  for(const k of ['r','B','omega','R'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  return {...p};
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function sectorState(p,t){
  const T=turn/p.omega;
  if(!Number.isFinite(t)||t<0||t>T+1e-10)throw new RangeError('time');
  t=Math.min(t,T);
  const theta=t===T?turn:p.omega*t;
  const a=theta===turn?0:theta;
  const beta=a<h?h:a<2*h?2*h-a:a<3*h?0:a-3*h;
  const sign=a<h?0:a<2*h?1:a<3*h?0:-1;
  const E0=p.B*p.r*p.r*p.omega/2, I0=E0/p.R;
  const emf=sign*E0,I=sign*I0;
  const torque=p.B*Math.abs(I)*p.r*p.r/2,P=torque*p.omega;
  const activeAngle=clamp(theta-h,0,h)+clamp(theta-3*h,0,h);
  const heat=p.R*I0*I0*activeAngle/p.omega;
  return {t,T,theta,beta,flux:p.B*p.r*p.r*beta/2,emf,I,I0,torque,P,heat,q:I0*activeAngle/p.omega};
}
const n=x=>x.toFixed(3);
const pt=(a,r=75)=>[195+r*Math.sin(a),107-r*Math.cos(a)].map(n).join(' ');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function sectorOutput(s){
  return 't = '+s.t.toFixed(3)+' s / θ = '+(s.theta*180/Math.PI).toFixed(1)+'° / Φ = '+(1000*s.flux).toFixed(2)+' mWb / I = '+s.I.toFixed(3)+' A / M = '+(1000*s.torque).toFixed(2)+' mN·m / P = '+(1000*s.P).toFixed(2)+' mW / 熱 = '+(1000*s.heat).toFixed(2)+' mJ';
}
export function sectorGraphic(p,t){
  const s=sectorState(p,t),a=s.theta%turn,body='M195 107L'+pt(a)+'A75 75 0 0 1 '+pt(a+h)+'Z';
  const resistor=pt(a+h,40).split(' ');
  return '<svg viewBox="0 0 400 220" role="img" aria-label="扇形閉回路と半平面磁場。青色部分が磁束の対象。"><defs><clipPath id="em006-field"><rect x="195" y="20" width="180" height="176"/></clipPath></defs>'
  +'<rect x="195" y="20" width="180" height="176" fill="#e8f3f8"/><path d="M195 20V196" stroke="#64748b" stroke-dasharray="4 3"/>'
  +'<text x="285" y="15" text-anchor="middle">磁場 B（奥向き）</text><text x="95" y="15" text-anchor="middle">磁場なし</text>'
  +[305,350].map(x=>[49,107,165].map(y=>'<text x="'+x+'" y="'+y+'" fill="#64748b" text-anchor="middle">×</text>').join('')).join('')
  +'<path d="'+body+'" fill="#93c5fd" fill-opacity=".65" clip-path="url(#em006-field)"/><path data-sector-body d="'+body+'" fill="none" stroke="#293941" stroke-width="2.5"/>'
  +'<rect x="'+(Number(resistor[0])-9)+'" y="'+(Number(resistor[1])-5)+'" width="18" height="10" fill="white" stroke="#293941" transform="rotate('+(a+h-Math.PI/2)*180/Math.PI+' '+resistor.join(' ')+')"/>'
  +'<circle cx="195" cy="107" r="4" fill="#293941"/><text x="179" y="122">O</text><text x="'+pt(a,87).split(' ')[0]+'" y="'+pt(a,87).split(' ')[1]+'" text-anchor="middle">A</text>'
  +'<text x="'+pt(a+h,87).split(' ')[0]+'" y="'+pt(a+h,87).split(' ')[1]+'" text-anchor="middle">C</text>'
  +'<text x="15" y="210">回転：時計回り</text><text x="385" y="210" text-anchor="end">電流：'+(s.I>0?'時計回り':s.I<0?'反時計回り':'なし')+'</text></svg>';
}
export function sectorGraph(p,t){
  const s=sectorState(p,t),x=i=>65+70*i,xx=x(s.theta/h);
  const y0=100,yI=165;
  return '<svg viewBox="0 0 400 278" role="img" aria-label="磁束、電流、外力モーメントと仕事率の角度グラフ。同じ角度の状態点が同期する。">'
  +'<path d="M65 28V100H350M65 120V202H350M65 165H350M65 220V255H350" fill="none" stroke="#435462"/>'
  +[1,2,3,4].map(i=>'<path d="M'+x(i)+' 28V255" stroke="#bbc7cf" stroke-dasharray="3 4"/>').join('')
  +'<path d="M65 42H135L205 100H275L345 42" stroke="#195f99" stroke-width="2" fill="none"/>'
  +'<path d="M65 165H135M135 133H205M205 165H275M275 197H345" stroke="#9b4d19" stroke-width="2" fill="none"/>'
  +'<path d="M65 255H135M135 225H205M205 255H275M275 225H345" stroke="#195f99" stroke-width="2" fill="none"/>'
  +'<text x="65" y="19">Φ (mWb)</text><text x="58" y="46" text-anchor="end">'+(1000*p.B*p.r*p.r*h/2).toFixed(1)+'</text>'
  +'<text x="65" y="117">I (A)</text><text x="58" y="137" text-anchor="end">'+s.I0.toFixed(2)+'</text><text x="58" y="169" text-anchor="end">0</text><text x="58" y="201" text-anchor="end">−'+s.I0.toFixed(2)+'</text>'
  +'<text x="65" y="218">M・P（規格化）</text><text x="58" y="229" text-anchor="end">1</text><text x="58" y="259" text-anchor="end">0</text>'
  +'<path d="M'+xx+' 28V255" stroke="#64748b" stroke-dasharray="3 3"/>'
  +'<g fill="#9b4d19"><circle cx="'+xx+'" cy="'+(y0-58*s.beta/h)+'" r="3.5"/><circle cx="'+xx+'" cy="'+(yI-32*s.I/s.I0)+'" r="3.5"/><circle cx="'+xx+'" cy="'+(s.torque>0?225:255)+'" r="3.5"/></g>'
  +['0','π/2','π','3π/2','2π'].map((v,i)=>'<text x="'+x(i)+'" y="274" text-anchor="middle">'+v+'</text>').join('')+'<text x="390" y="274" text-anchor="end">θ</text></svg>';
}
export function sectorAnimation(a){
  const p=sectorParams(a.params),s=sectorState(p,0);
  return '<section class="animation" data-animation-kind="sector-flux" data-animation="'+esc(JSON.stringify(p))+'" aria-label="扇形回路の電磁誘導"><h4>扇形の回転と電流</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-sector-graphic>'+sectorGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s)<input data-time type="range" min="0" max="'+s.T+'" step="any" value="0"></label></div><output data-state aria-live="off">'+sectorOutput(s)+'</output><figure><div data-sector-graph>'+sectorGraph(p,0)+'</div><figcaption>磁束・電流・外力モーメントと仕事率（最後の2量は最大値で規格化）の対応。</figcaption></figure></section>';
}
