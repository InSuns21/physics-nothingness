// A prescribed smooth radial pull. The string's tension is computed from the
// radial equation, not the centripetal-only formula during the pull.
export function radialParams(raw){
  const {mass,radius,speed,ratio,holdBefore,pullDuration,holdAfter}=raw;
  if(![mass,radius,speed,holdBefore,pullDuration,holdAfter].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(ratio)||ratio<.5||ratio>=1)throw new RangeError('radial pull parameters');
  const dr=radius*(1-ratio),h=radius*speed,total=holdBefore+pullDuration+holdAfter;
  // |smoothstep''| <= 15; the inward force must remain positive.
  if(speed*speed/radius<=15*dr/pullDuration**2)throw new RangeError('string may go slack');
  return {mass,radius,speed,ratio,holdBefore,pullDuration,holdAfter,dr,h,total};
}
function shape(u){return u*u*u*(10+u*(-15+6*u));}
function radial(p,u){return p.radius-p.dr*shape(u);}
function angularAdvance(p,u){
  // Composite Simpson quadrature for integral of h/r(t)^2, smooth on [0,1].
  const n=128,du=u/n,omega=z=>p.h/radial(p,z)**2;
  let sum=omega(0)+omega(u);
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*omega(i*du);
  return sum*du*p.pullDuration/3;
}
export function radialState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.total+1e-9)throw new RangeError('radial pull time');
  t=Math.min(t,p.total);
  const u=Math.max(0,Math.min(1,(t-p.holdBefore)/p.pullDuration));
  const s=radial(p,u);
  const ds=-p.dr*30*u*u*(1-u)**2/p.pullDuration;
  const dds=-p.dr*60*u*(1-u)*(1-2*u)/p.pullDuration**2;
  const w=p.h/s,F=p.mass*(w*w/s-dds),v=Math.hypot(ds,w);
  const W=p.mass*(v*v-p.speed*p.speed)/2;
  const theta=Math.min(t,p.holdBefore)*p.speed/p.radius+angularAdvance(p,u)+Math.max(0,t-p.holdBefore-p.pullDuration)*p.h/(p.radius*p.ratio)**2;
  const phase=t<=p.holdBefore?'状態 A':t>=p.holdBefore+p.pullDuration?'状態 B':'引いている途中';
  return {t,s,ds,dds,w,F,v,W,theta,power:-F*ds,phase};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function radialGraphic(p,s){
  const cx=170,cy=100,scale=75/p.radius,x=cx+scale*s.s*Math.cos(s.theta),y=cy-scale*s.s*Math.sin(s.theta);
  return '<svg viewBox="0 0 340 208" role="img" aria-label="台を上から見た小球の位置と中心につながる糸。破線は最初と最後の円軌道。"><rect x="16" y="8" width="308" height="184" rx="6" fill="#f0f4f6" stroke="#71899b"/><circle cx="'+cx+'" cy="'+cy+'" r="75" fill="none" stroke="#71899b" stroke-dasharray="5 4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+75*p.ratio+'" fill="none" stroke="#71899b" stroke-dasharray="3 4"/><line data-radial-string x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#344658" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#344658"/><circle data-radial-ball cx="'+x+'" cy="'+y+'" r="6" fill="#236b99" stroke="white"/><text x="32" y="27" fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px">上面</text><text x="170" y="200" text-anchor="middle" fill="#263746" font-size="13">中心 O と小球を結ぶ糸</text></svg>';
}
export function radialOutput(s){
  return s.phase+' / t = '+s.t.toFixed(2)+' s / r = '+s.s.toFixed(3)+' m / v = '+s.v.toFixed(2)+' m/s / F = '+s.F.toFixed(2)+' N / W = '+s.W.toFixed(3)+' J';
}
export function radialAnimation(a){
  const p=radialParams(a.params),s=radialState(p,0);
  return '<section class="animation" data-animation-kind="radial-pull" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="糸の長さと円運動の変化"><h4>糸を引いたときの運動</h4><figure><div data-radial-graphic>'+radialGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="'+p.total+'" step="0.001" value="0"></label><button data-radial-end type="button">状態 B</button></div><output data-state aria-live="off">'+esc(radialOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
