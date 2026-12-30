const TAU=2*Math.PI;
const EPS=1e-10;
export function circularParams(p){if(!p||![p.a,p.L,p.lambda,p.T].every(v=>Number.isFinite(v)&&v>0)||2*p.a/p.lambda>100)throw Error('circular wave params');return p;}
export function distanceState(p,x,y=p.L,phase=0,t=0){
  const rA=Math.hypot(x+p.a,y),rB=Math.hypot(x-p.a,y);
  const d=rA-rB,delta=phase*Math.PI/180+TAU*d/p.lambda;
  return {rA,rB,d,delta,etaA:Math.cos(TAU*(t/p.T-rA/p.lambda)),etaB:Math.cos(TAU*(t/p.T-rB/p.lambda)+phase*Math.PI/180)};
}
export function inverseDifference(a,y,d){
  if(!(a>0)||!(Math.abs(d)<2*a))return null;
  return d/2*Math.sqrt(1+y*y/(a*a-d*d/4));
}
export function reverseDifferences(p,phase){
  const q=.5-phase/360,b=2*p.a/p.lambda;
  const out=[];
  for(let n=Math.floor(-b-q);n<=Math.ceil(b-q);n++){
    const d=(n+q)*p.lambda;
    if(Math.abs(d)<2*p.a-EPS)out.push(d);
  }
  return out;
}
const X=x=>250+226*x,Y=y=>171-226*y;
const num=n=>n.toFixed(2);
export function circularGraphic(p,phase,x,t){
  const P=distanceState(p,x,p.L,phase,t),ds=reverseDifferences(p,phase);
  const map=(x,y)=>num(X(x))+' '+num(Y(y));
  let s='<svg viewBox="0 0 500 230" role="img" aria-label="二つの円形波の山と逆位相の軌跡、観測直線との交点、点Pへの距離"><defs><clipPath id="circular-wave-view"><rect x="24" y="16" width="452" height="196"/></clipPath></defs><rect x="24" y="16" width="452" height="196" fill="#eef5f9"/><g clip-path="url(#circular-wave-view)">';
  for(const [cx,phi,color] of [[-p.a,0,'#195f99'],[p.a,phase/360,'#a05a1b']]){
    for(let n=-4;n<=8;n++){
      const radius=p.lambda*(n+t/p.T+phi);
      if(radius>0&&radius<2)s+='<circle cx="'+X(cx)+'" cy="'+Y(0)+'" r="'+num(radius*226)+'" fill="none" stroke="'+color+'" stroke-width="1.2" opacity=".65"/>';
    }
  }
  for(const d of ds){
    let path='';
    for(let j=0;j<=80;j++){
      const y=-.18+j*.87/80,z=inverseDifference(p.a,y,d);
      path+=(j?'L':'M')+map(z,y);
    }
    s+='<path d="'+path+'" stroke="#344652" stroke-width="1.7" stroke-dasharray="5 4" fill="none"/>';
  }
  s+='<path d="M24 '+Y(p.L)+'H476" stroke="#657785" stroke-width="1.5"/>';
  for(const d of ds){const xp=inverseDifference(p.a,p.L,d);s+='<circle cx="'+num(X(xp))+'" cy="'+num(Y(p.L))+'" r="4" fill="#344652"/>';}
  s+='<path d="M'+map(-p.a,0)+'L'+map(x,p.L)+'L'+map(p.a,0)+'" stroke="#556b79" stroke-width="2" fill="none"/><circle cx="'+num(X(x))+'" cy="'+num(Y(p.L))+'" r="6" stroke="white" stroke-width="2" fill="#19736e"/>';
  return s+'</g><circle cx="'+X(-p.a)+'" cy="'+Y(0)+'" r="5" fill="#195f99"/><circle cx="'+X(p.a)+'" cy="'+Y(0)+'" r="5" fill="#a05a1b"/><g font-size="14" fill="#344652"><text x="'+(X(-p.a)-11)+'" y="'+(Y(0)+20)+'">A</text><text x="'+(X(p.a)+4)+'" y="'+(Y(0)+20)+'">B</text><text x="31" y="'+(Y(p.L)-8)+'">y=L</text><text x="'+num(X(x))+'" y="'+num(Y(p.L)+21)+'" text-anchor="middle" paint-order="stroke" stroke="white" stroke-width="3">P</text></g></svg>';
}
export function circularOutput(p,phase,x,t){
  const v=distanceState(p,x,p.L,phase,t),d=reverseDifferences(p,phase);
  return '逆位相点 '+d.length+'個 / x = '+x.toFixed(3)+' m / rA = '+v.rA.toFixed(3)+' m / rB = '+v.rB.toFixed(3)+' m / d = '+v.d.toFixed(3)+' m / 位相差 '+(((v.delta*180/Math.PI)%360+360)%360).toFixed(1)+'° / t = '+t.toFixed(2)+' s';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function circularWaveAnimation(a){
 const p=a.params;
 return '<section class="animation animation-focus" data-animation-kind="circular-wave-interference" data-animation="'+esc(JSON.stringify(p))+'" aria-label="円形波の干渉"><h4>円形波と逆位相の筋</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-circular-graphic>'+circularGraphic(p,0,.30,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label>Bの位相 <select data-circular-phase><option value="0">0°</option><option value="90">90°</option></select></label><label class="slider-label">観測位置 x (m) <input data-circular-x type="range" min="-0.9" max="0.9" step="0.01" value="0.30"></label><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.T+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(circularOutput(p,0,.30,0))+'</output><p class="figure-note">'+esc(a.caption)+'</p></section>';
}
