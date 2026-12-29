export function polarizerState(I0,angle){
  if(!Number.isFinite(I0)||I0<=0||!Number.isFinite(angle))throw new RangeError('intensity or angle');
  const theta=((angle%180)+180)%180, c=Math.cos(theta*Math.PI/180), q=c*c;
  return {theta,IB:I0*q,IC:I0*q*q};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function polarizerOutput(I0,angle){
  const s=polarizerState(I0,angle);
  return '角度 = '+angle.toFixed(0)+'° / B後 = '+s.IB.toFixed(1)+' W/m² / C後 = '+s.IC.toFixed(1)+' W/m²';
}
export function polarizerGraphic(I0,angle){
  const s=polarizerState(I0,angle), X=a=>52+340*a/180, Y=i=>342-150*i/I0;
  const curve=Array.from({length:181},(_,a)=>(a?'L':'M')+X(a).toFixed(2)+' '+Y(polarizerState(I0,a).IC).toFixed(2)).join(' ');
  const axis=(x,a)=>{const t=a*Math.PI/180,dx=25*Math.sin(t),dy=25*Math.cos(t);return '<circle cx="'+x+'" cy="61" r="30" fill="#eef3f7" stroke="#435462"/><line x1="'+(x+dx)+'" y1="'+(61-dy)+'" x2="'+(x-dx)+'" y2="'+(61+dy)+'" stroke="#195f99" stroke-width="3"/>';};
  const bar=(x,i)=>'<rect x="'+(x-43)+'" y="112" width="86" height="14" fill="#f0f3f5" stroke="#435462"/><rect x="'+(x-43)+'" y="112" width="'+(86*i/I0).toFixed(3)+'" height="14" fill="#195f99"/><text x="'+x+'" y="148" text-anchor="middle">'+i.toFixed(1)+'</text>';
  return '<svg viewBox="0 0 440 390" role="img" aria-label="偏光板の透過軸と光強度、角度とC通過強度のグラフ"><g text-anchor="middle"><text x="84" y="22">A</text><text x="220" y="22">B</text><text x="356" y="22">C</text></g>'+axis(84,0)+axis(220,angle)+axis(356,0)+'<g stroke="#435462" fill="none"><path d="M120 61H178l-7-5m7 5-7 5M256 61H314l-7-5m7 5-7 5"/></g>'+bar(84,I0)+bar(220,s.IB)+bar(356,s.IC)+'<text x="220" y="170" text-anchor="middle">透過強度 (W/m²)</text><path d="M52 185V342H402" fill="none" stroke="#435462" stroke-width="2"/><text x="52" y="181">I_C (W/m²)</text><g text-anchor="end"><text x="46" y="197">'+I0+'</text><text x="46" y="272">'+I0/2+'</text><text x="46" y="347">0</text></g><g text-anchor="middle">'+[0,45,90,135,180].map(a=>'<path d="M'+X(a)+' 342v5" stroke="#435462"/><text x="'+X(a)+'" y="366">'+a+'</text>').join('')+'</g><text x="402" y="386" text-anchor="end">θ (°)</text><path d="'+curve+'" fill="none" stroke="#195f99" stroke-width="2.5"/><path d="M'+X(angle)+' 192V342" stroke="#a4521c" stroke-dasharray="4 4"/><circle data-polarizer-point cx="'+X(angle)+'" cy="'+Y(s.IC)+'" r="4" fill="#a4521c" stroke="white"/></svg>';
}
export function polarizerAnimation(a){
  const {I0,angle}=a.params;
  return '<section class="animation" data-animation-kind="polarizer-angle" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="偏光板の解説アニメーション"><h4>透過軸と光強度</h4><p>'+esc(a.learningGoal)+'</p><p>再生は角度の掃引を示し、実際の回転時間ではありません。</p><figure><div data-polarizer-graphic>'+polarizerGraphic(I0,angle)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">Bの角度 <input data-time type="range" min="0" max="180" step="1" value="'+angle+'"></label></div><output data-state aria-live="off">'+polarizerOutput(I0,angle)+'</output></section>';
}
