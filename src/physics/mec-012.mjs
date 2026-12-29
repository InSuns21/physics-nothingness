// Turntable model up to the first static-friction limit; no sliding trajectory.
export function turntableParams(p){
  for(const k of ['g','rA','rB','muA','muB','alpha'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const cA=p.muA*p.g/p.rA,cB=p.muB*p.g/p.rB,c=Math.min(cA,cB);
  if(p.alpha>=c)throw new RangeError('initial tangential acceleration exceeds or meets the limit');
  const uLimit=Math.sqrt(c*c-p.alpha*p.alpha),omegaLimit=Math.sqrt(uLimit),duration=omegaLimit/p.alpha;
  if(!Number.isFinite(duration)||duration<=0)throw new RangeError('duration');
  return {...p,cA,cB,c,uLimit,omegaLimit,duration};
}
export function frictionAt(r,mu,g,omega,alpha){
  const radial=r*omega*omega,tangential=r*alpha,acceleration=Math.hypot(radial,tangential),limit=mu*g;
  return {radial,tangential,acceleration,limit,fraction:acceleration/limit};
}
export function turntableState(p,fraction){
  if(!Number.isFinite(fraction)||fraction<0||fraction>1)throw new RangeError('fraction');
  const t=p.duration*fraction,omega=p.alpha*t,u=omega*omega,theta=omega*t/2;
  return {t,omega,u,theta,A:frictionAt(p.rA,p.muA,p.g,omega,p.alpha),B:frictionAt(p.rB,p.muB,p.g,omega,p.alpha),atLimit:fraction===1};
}
const fmt=x=>Number(x.toFixed(3));
function arrow(x,y,dx,dy,color){
  const L=Math.hypot(dx,dy);if(L<0.01)return '';
  const ex=x+dx,ey=y+dy,ux=dx/L,uy=dy/L,h=Math.min(7,L/3),w=h/2;
  return '<path d="M'+fmt(x)+' '+fmt(y)+'L'+fmt(ex)+' '+fmt(ey)+'M'+fmt(ex-h*ux+w*uy)+' '+fmt(ey-h*uy-w*ux)+'L'+fmt(ex)+' '+fmt(ey)+'L'+fmt(ex-h*ux-w*uy)+' '+fmt(ey-h*uy+w*ux)+'" stroke="'+color+'" stroke-width="2" stroke-linejoin="round" fill="none"/>';
}
export function turntableGraphic(p,fraction){
  const s=turntableState(p,fraction),scale=82/Math.max(p.rA,p.rB),cx=126,cy=105;
  const point=(r,state,color,name)=>{
    const ca=Math.cos(s.theta),sa=Math.sin(s.theta),x=cx+scale*r*ca,y=cy-scale*r*sa;
    const k=38/Math.max(p.muA*p.g,p.muB*p.g),dx=k*(-state.radial*ca-state.tangential*sa),dy=k*(state.radial*sa-state.tangential*ca);
    return '<circle data-turntable-body="'+name+'" cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="6" fill="'+color+'"/>'+arrow(x,y,dx,dy,color)+'<text x="'+fmt(x+11)+'" y="'+fmt(y+15)+'">'+name+'</text>';
  };
  const top='<svg viewBox="0 0 420 216" role="img" aria-label="回転台上の二物体と単位質量あたりの摩擦力ベクトル"><circle cx="'+cx+'" cy="'+cy+'" r="97" fill="#e4edf3" stroke="#293941" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="'+fmt(scale*p.rA)+'" fill="none" stroke="#9ba5ae" stroke-dasharray="3 4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+fmt(scale*p.rB)+'" fill="none" stroke="#9ba5ae" stroke-dasharray="3 4"/><circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#293941"/><text x="115" y="122">O</text>'+point(p.rA,s.A,'#195f99','A')+point(p.rB,s.B,'#9b4d19','B')+'<text x="245" y="35">上面図</text><text x="245" y="60">摩擦力 / 質量</text><text x="245" y="88" fill="#195f99">A：'+s.A.acceleration.toFixed(2)+'</text><text x="245" y="114" fill="#9b4d19">B：'+s.B.acceleration.toFixed(2)+'</text><text x="245" y="138">単位 m/s²</text><text x="245" y="176">'+(s.atLimit?'滑り出す直前':'台とともに回転')+'</text></svg>';
  const max=Math.max(p.cA,p.cB)*1.08,k=180/max,X=v=>52+k*v,Y=v=>210-k*v;
  const curve=v=>'M'+fmt(X(v))+' '+Y(0)+'A'+fmt(k*v)+' '+fmt(k*v)+' 0 0 0 '+X(0)+' '+fmt(Y(v));
  const arc=(v,color,dash)=>'<path d="'+curve(v)+'" fill="none" stroke="'+color+'" stroke-width="2" '+(dash?'stroke-dasharray="6 4"':'')+'/>';
  const area='<path d="'+curve(p.c)+'L'+X(0)+' '+Y(0)+'Z" fill="#d8e9d3"/>';
  const graph='<svg viewBox="0 0 420 250" role="img" aria-label="横軸角速度の二乗、縦軸角速度変化率。2つの静止摩擦限界の円弧、共通領域、現在の状態点">'+area+arc(p.cA,'#195f99',true)+arc(p.cB,'#9b4d19',false)+'<path d="M52 17V210H246" class="line thin"/><text x="8" y="13">α (s⁻²)</text><text x="248" y="238">ω² (s⁻²)</text><text x="42" y="228">0</text>'+[p.cA,p.cB].sort((a,b)=>a-b).filter((v,i,a)=>i===0||v!==a[i-1]).map(v=>'<text x="'+fmt(X(v))+'" y="228" text-anchor="middle">'+fmt(v)+'</text><text x="44" y="'+fmt(Y(v)+4)+'" text-anchor="end">'+fmt(v)+'</text>').join('')+'<path d="M52 '+fmt(Y(p.alpha))+'H'+fmt(X(p.uLimit))+'" stroke="#64748b" stroke-dasharray="2 3"/><circle data-turntable-point cx="'+fmt(X(s.u))+'" cy="'+fmt(Y(p.alpha))+'" r="4.5" fill="#293941" stroke="white"/><text x="260" y="44" fill="#195f99">A の限界</text><path d="M260 53H294" stroke="#195f99" stroke-dasharray="6 4" stroke-width="2"/><text x="260" y="87" fill="#9b4d19">B の限界</text><path d="M260 96H294" stroke="#9b4d19" stroke-width="2"/><rect x="260" y="119" width="18" height="12" fill="#d8e9d3" stroke="#51753a"/><text x="260" y="148">共通の静止領域</text><text x="260" y="181">● 現在の状態</text></svg>';
  return top+graph;
}
export function turntableOutput(s){
  return 't = '+s.t.toFixed(3)+' s / ω = '+s.omega.toFixed(2)+' rad/s / A：限界の '+(100*s.A.fraction).toFixed(1)+'% / B：限界の '+(100*s.B.fraction).toFixed(1)+'% / '+(s.atLimit?'滑り出す直前':'静止摩擦の範囲内');
}
export function turntableAnimation(a){
  const p=turntableParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return '<section class="animation" data-animation-kind="turntable-friction" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="回転台と静止摩擦の限界"><h4>回転台と摩擦限界</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-turntable-graphic>'+turntableGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">限界までの経過割合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(turntableOutput(turntableState(p,0)))+'</output></section>';
}
